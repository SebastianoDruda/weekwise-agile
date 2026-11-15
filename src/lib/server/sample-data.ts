import { addDays, todayIso, type IsoDate } from '../domain/dates.ts';
import { insertSampleAssignment } from './assignments.ts';
import { transaction, type Database } from './database.ts';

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
      { title: 'Requirements document', dueInDays: 5, effortMinutes: 360 },
      { title: 'Sprint retrospective notes', dueInDays: -2, effortMinutes: null }
    ]
  },
  {
    name: 'Human-Computer Interaction',
    assignments: [{ title: 'Usability test report', dueInDays: 12, effortMinutes: 480 }]
  },
  {
    name: 'Databases',
    assignments: [
      { title: 'Normalization quiz', dueInDays: 0, effortMinutes: 90 },
      { title: 'SQL exercise sheet 3', dueInDays: 1, effortMinutes: 120 }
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
            WHERE a.is_sample = 0 AND c.is_sample = 1) AS own_in_sample`
    )
    .get() as Record<string, number>;
  return {
    courses: row.courses,
    sampleCourses: row.sample_courses,
    assignments: row.assignments,
    removableAssignments: row.removable,
    ownAssignmentsInSampleCourses: row.own_in_sample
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
        insertSampleAssignment(db, {
          courseId,
          title: assignment.title,
          dueDate: addDays(today, assignment.dueInDays),
          effortMinutes: assignment.effortMinutes,
          notes: 'Fictional sample assignment.'
        });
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
 * added to a sample course (they cannot exist without their course). The confirmation page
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
