import { addDays, todayIso, type IsoDate } from '#lib/domain/shared/dates.ts';
import { insertSampleAssignment } from './assignments.ts';
import { transaction, type Database } from '#lib/server/shared/database.ts';
import { insertSampleTask } from './tasks.ts';

/**
 * Fictional demo records for the classroom demo. They are stored with is_sample = 1,
 * shown with a "Sample" label and can be removed again without touching real data.
 * Due dates are relative to the day the sample is loaded, so the demo always shows
 * overdue, today's and upcoming work.
 */
export const sampleCourses = [
  {
    name: 'Software Engineering',
    assignments: [
      {
        title: 'Requirements document',
        dueInDays: 5,
        effortMinutes: 360,
        tasks: [
          { title: 'Collect user stories', effortMinutes: 90 },
          { title: 'Write acceptance criteria', effortMinutes: 120 },
          { title: 'Review with the team', effortMinutes: null }
        ]
      },
      { title: 'Sprint retrospective notes', dueInDays: -2, effortMinutes: null, tasks: [] }
    ]
  },
  {
    name: 'Human-Computer Interaction',
    assignments: [
      {
        title: 'Usability test report',
        dueInDays: 12,
        effortMinutes: 480,
        tasks: [
          { title: 'Recruit three participants', effortMinutes: 60 },
          { title: 'Run the test sessions', effortMinutes: 180 }
        ]
      }
    ]
  },
  {
    name: 'Databases',
    assignments: [
      { title: 'Normalization quiz', dueInDays: 0, effortMinutes: 90, tasks: [] },
      {
        title: 'SQL exercise sheet 3',
        dueInDays: 1,
        effortMinutes: 120,
        tasks: [{ title: 'Solve exercises 1–4', effortMinutes: 60 }]
      }
    ]
  }
] as const;

export const sampleCourseNames = sampleCourses.map((course) => course.name);
const sampleAssignmentCount = sampleCourses.reduce((n, c) => n + c.assignments.length, 0);

export interface DataSummary {
  courses: number;
  sampleCourses: number;
  assignments: number;
  /** Assignments that "Remove sample data" would delete. */
  removableAssignments: number;
  /** Of those, assignments the student added to a sample course themselves. */
  ownAssignmentsInSampleCourses: number;
  /** Tasks of the removable assignments (they are removed with them). */
  removableTasks: number;
}

export function dataSummary(db: Database): DataSummary {
  const row = db
    .prepare(
      `SELECT
         (SELECT COUNT(*) FROM courses) AS courses,
         (SELECT COUNT(*) FROM courses WHERE is_sample = 1) AS sample_courses,
         (SELECT COUNT(*) FROM assignments) AS assignments,
         (SELECT COUNT(*) FROM assignments a JOIN courses c ON c.id = a.course_id
            WHERE a.is_sample = 1 OR c.is_sample = 1) AS removable,
         (SELECT COUNT(*) FROM assignments a JOIN courses c ON c.id = a.course_id
            WHERE a.is_sample = 0 AND c.is_sample = 1) AS own_in_sample,
         (SELECT COUNT(*) FROM tasks t JOIN assignments a ON a.id = t.assignment_id
            JOIN courses c ON c.id = a.course_id
            WHERE a.is_sample = 1 OR c.is_sample = 1) AS removable_tasks`
    )
    .get() as Record<string, number>;
  return {
    courses: row.courses,
    sampleCourses: row.sample_courses,
    assignments: row.assignments,
    removableAssignments: row.removable,
    ownAssignmentsInSampleCourses: row.own_in_sample,
    removableTasks: row.removable_tasks
  };
}

export function hasSampleData(db: Database): boolean {
  const summary = dataSummary(db);
  return summary.sampleCourses > 0 || summary.removableAssignments > 0;
}

export type LoadSampleResult =
  | { status: 'loaded'; courses: number; assignments: number }
  | { status: 'refused'; reason: 'existing-data' };

/**
 * Adds the sample records, but only to an empty database: sample data must never be
 * mixed into, or replace, information the student has entered.
 */
export function loadSampleData(db: Database, today: IsoDate = todayIso()): LoadSampleResult {
  return transaction(db, () => {
    const summary = dataSummary(db);
    if (summary.courses > 0 || summary.assignments > 0) {
      return { status: 'refused', reason: 'existing-data' };
    }
    const insertCourse = db.prepare('INSERT INTO courses (name, is_sample) VALUES (?, 1)');
    for (const course of sampleCourses) {
      const courseId = Number(insertCourse.run(course.name).lastInsertRowid);
      for (const assignment of course.assignments) {
        const assignmentId = insertSampleAssignment(db, {
          courseId,
          title: assignment.title,
          dueDate: addDays(today, assignment.dueInDays),
          effortMinutes: assignment.effortMinutes,
          notes: 'Fictional sample assignment.'
        });
        for (const task of assignment.tasks) insertSampleTask(db, assignmentId, task);
      }
    }
    return {
      status: 'loaded',
      courses: sampleCourses.length,
      assignments: sampleAssignmentCount
    };
  });
}

/**
 * Removes every sample course and sample assignment, including assignments the student
 * added to a sample course (they cannot exist without their course), and the tasks of those
 * assignments (removed by the database together with them). The confirmation page
 * states these numbers before anything is removed. Real courses are never touched.
 */
export function removeSampleData(db: Database): { courses: number; assignments: number } {
  return transaction(db, () => {
    const assignments = db
      .prepare(
        `DELETE FROM assignments
         WHERE is_sample = 1 OR course_id IN (SELECT id FROM courses WHERE is_sample = 1)`
      )
      .run();
    const courses = db.prepare('DELETE FROM courses WHERE is_sample = 1').run();
    return { courses: Number(courses.changes), assignments: Number(assignments.changes) };
  });
}
