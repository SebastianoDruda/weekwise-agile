import { expect, test, type Page } from '@playwright/test';
import {
  expectNoAccessibilityViolations,
  expectNoHorizontalScroll
} from './support/accessibility.ts';
import { addAssignment, addCourse, addTask, uniqueName } from './support/data.ts';
import { isoDateFromToday } from './support/dates.ts';

/** Each test uses its own week far in the future, so tests never share availability. */
function weekFor(testIndex: number, project: string): string {
  const offset = (project === 'mobile' ? 200 : 100) + testIndex * 2;
  const monday = new Date(Date.UTC(2027, 0, 4 + offset * 7));
  return monday.toISOString().slice(0, 10);
}

function dayField(page: Page, label: RegExp | string) {
  return page.getByRole('form', { name: 'Available study time' }).getByLabel(label);
}

test.describe('US-08 Set available study time', () => {
  test('hours can be entered per day; zero and not set stay different', async ({
    page
  }, testInfo) => {
    const week = weekFor(1, testInfo.project.name);
    await page.goto(`/planner?week=${week}`);
    await expect(page.getByRole('heading', { level: 2, name: /^Week of/ })).toBeVisible();

    await dayField(page, /^Monday/).fill('3');
    await dayField(page, /^Tuesday/).fill('0');
    await dayField(page, /^Wednesday/).fill('1,5');
    await page.getByRole('button', { name: 'Save available time' }).click();
    await expect(page.getByRole('status')).toContainText('Available study time saved.');

    await page.reload();
    await expect(dayField(page, /^Monday/)).toHaveValue('3');
    await expect(dayField(page, /^Tuesday/)).toHaveValue('0');
    await expect(dayField(page, /^Tuesday/)).toHaveAccessibleDescription('Saved: No study time');
    await expect(dayField(page, /^Wednesday/)).toHaveAccessibleDescription('Saved: 1 h 30 min');
    await expect(dayField(page, /^Thursday/)).toHaveAccessibleDescription('Saved: Not set');
    await expectNoAccessibilityViolations(page);
    await expectNoHorizontalScroll(page);

    // Clearing a day makes it "not set" again.
    await dayField(page, /^Monday/).fill('');
    await page.getByRole('button', { name: 'Save available time' }).click();
    await expect(dayField(page, /^Monday/)).toHaveAccessibleDescription('Saved: Not set');
  });

  test('negative and impossible hours are rejected and nothing is saved', async ({
    page
  }, testInfo) => {
    const week = weekFor(2, testInfo.project.name);
    await page.goto(`/planner?week=${week}`);
    await dayField(page, /^Monday/).fill('2');
    await dayField(page, /^Friday/).fill('-1');
    await dayField(page, /^Sunday/).fill('25');
    await page.getByRole('button', { name: 'Save available time' }).click();

    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('heading')).toHaveText('There are 2 problems');
    await expect(dayField(page, /^Friday/)).toHaveAccessibleDescription(/cannot be negative/);
    await expect(dayField(page, /^Monday/)).toHaveValue('2');
    await expect(page).toHaveTitle(/^Error: /);
    await expectNoAccessibilityViolations(page);

    await page.reload();
    await expect(dayField(page, /^Monday/)).toHaveAccessibleDescription('Saved: Not set');
  });

  test('weeks can be browsed and the current week is marked', async ({ page }) => {
    await page.goto('/planner');
    await expect(page.getByRole('heading', { level: 2, name: /This week/ })).toBeVisible();
    await expect(page.getByLabel(/\(today\)$/)).toHaveCount(1);
    await page.getByRole('link', { name: 'Next week' }).click();
    await expect(page).toHaveURL(/week=\d{4}-\d{2}-\d{2}/);
    await expect(page.getByLabel(/\(today\)$/)).toHaveCount(0);
    await page.getByRole('link', { name: 'This week' }).click();
    await expect(page.getByLabel(/\(today\)$/)).toHaveCount(1);
  });
});

test.describe('US-09 Plan tasks for the week', () => {
  test('a task is planned on a day, moved, removed, and the plan survives a reload', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Databases', testInfo);
    const title = uniqueName('SQL sheet', testInfo);
    const task = uniqueName('Exercises 1–3', testInfo);
    await addCourse(page, course);
    const assignmentUrl = await addAssignment(page, {
      title,
      course,
      dueDate: isoDateFromToday(10)
    });
    await addTask(page, task, '3');

    const week = weekFor(3, testInfo.project.name);
    await page.goto(`/planner?week=${week}`);
    const planForm = page.getByRole('form', { name: 'Plan a task' });
    const taskSelect = planForm.getByLabel('Task');
    const taskValue = await taskSelect.locator('option', { hasText: task }).getAttribute('value');
    await taskSelect.selectOption(taskValue!);
    await planForm.getByLabel('Day').selectOption({ index: 2 }); // Tuesday
    await planForm.getByLabel('Hours').fill('1,5');
    await planForm.getByRole('button', { name: 'Plan task' }).click();
    await expect(page.getByRole('status')).toContainText('Task planned.');

    const tuesday = page.getByRole('list', { name: /^Planned on Tuesday/ });
    await expect(tuesday.getByRole('listitem')).toHaveCount(1);
    await expect(tuesday).toContainText(task);
    await expect(tuesday).toContainText(`${title} · ${course} · 1 h 30 min`);
    await expectNoAccessibilityViolations(page);
    await expectNoHorizontalScroll(page);

    await page.reload();
    await expect(tuesday).toContainText(task);

    // Move it to Thursday of the same week and make it longer.
    await tuesday.getByRole('link', { name: /^Change/ }).click();
    // The change form opens in a dialog on top of the Planner.
    const dialog = page.getByRole('dialog', { name: 'Change plan' });
    await expect(dialog.getByRole('heading', { level: 1, name: 'Change plan' })).toBeVisible();
    const thursday = new Date(`${week}T00:00:00Z`);
    thursday.setUTCDate(thursday.getUTCDate() + 3);
    await dialog.getByLabel('Day').fill(thursday.toISOString().slice(0, 10));
    await dialog.getByLabel('Hours').fill('2');
    await dialog.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByRole('status')).toContainText('Plan changed.');
    await expect(tuesday).toHaveCount(0);
    const thursdayList = page.getByRole('list', { name: /^Planned on Thursday/ });
    await expect(thursdayList).toContainText('2 h');

    // The assignment page shows where the task is planned.
    await page.goto(assignmentUrl);
    await expect(page.getByRole('list', { name: 'Tasks' })).toContainText('Planned: Thu');

    await page.goto(`/planner?week=${week}`);
    await thursdayList.getByRole('button', { name: /^Remove/ }).click();
    await expect(page.getByRole('status')).toContainText('The task itself was not changed.');
    await expect(thursdayList).toHaveCount(0);
  });

  test('planning without a task, day or hours lists every problem', async ({ page }, testInfo) => {
    const course = uniqueName('Ethics', testInfo);
    await addCourse(page, course);
    await addAssignment(page, {
      title: uniqueName('Essay', testInfo),
      course,
      dueDate: isoDateFromToday(9)
    });
    await addTask(page, uniqueName('Outline', testInfo));

    await page.goto(`/planner?week=${weekFor(4, testInfo.project.name)}`);
    await page.getByRole('button', { name: 'Plan task' }).click();
    const summary = page.locator('[data-error-summary]');
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('link')).toHaveText([
      'Choose a task.',
      'Choose a day.',
      'Enter how many hours you plan, for example 1.5.'
    ]);
    await page.getByLabel('Hours').fill('25');
    await page.getByRole('button', { name: 'Plan task' }).click();
    await expect(page.getByLabel('Hours')).toHaveAccessibleDescription(
      /A day has at most 24 hours/
    );
  });
});

test.describe('US-10 Spot overloaded days', () => {
  test('20 h planned against 12 h available shows 8 h over, and changes recalculate it', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Thesis seminar', testInfo);
    const task = uniqueName('Write chapter 2', testInfo);
    await addCourse(page, course);
    await addAssignment(page, {
      title: uniqueName('Chapter draft', testInfo),
      course,
      dueDate: isoDateFromToday(20)
    });
    await addTask(page, task);

    const week = weekFor(5, testInfo.project.name);
    await page.goto(`/planner?week=${week}`);
    await dayField(page, /^Tuesday/).fill('12');
    await page.getByRole('button', { name: 'Save available time' }).click();
    await expect(page.getByRole('status')).toContainText('Available study time saved.');

    const planForm = page.getByRole('form', { name: 'Plan a task' });
    const taskSelect = planForm.getByLabel('Task');
    const taskValue = await taskSelect.locator('option', { hasText: task }).getAttribute('value');
    await taskSelect.selectOption(taskValue!);
    await planForm.getByLabel('Day').selectOption({ index: 2 });
    await planForm.getByLabel('Hours').fill('20');
    await planForm.getByRole('button', { name: 'Plan task' }).click();
    await expect(page.getByRole('status')).toContainText('Task planned.');

    const tuesday = page
      .locator('.day')
      .filter({ has: page.getByRole('heading', { name: /^Tuesday/ }) });
    await expect(tuesday.getByTestId('day-load')).toContainText(
      '8 h over: 20 h planned, 12 h available.'
    );
    const summary = page.getByTestId('week-summary');
    await expect(summary).toContainText('1 day is over your available time');
    await expect(summary).toContainText('(Tuesday; 8 h in total)');
    await expectNoAccessibilityViolations(page);

    // Shortening the session removes the warning; nothing was blocked or changed automatically.
    await tuesday.getByRole('link', { name: /^Change/ }).click();
    const dialog = page.getByRole('dialog', { name: 'Change plan' });
    await expect(dialog.getByRole('heading', { level: 1, name: 'Change plan' })).toBeVisible();
    await dialog.getByLabel('Hours').fill('10');
    await dialog.getByRole('button', { name: 'Save changes' }).click();
    await expect(tuesday.getByTestId('day-load')).toContainText('Fits: 10 h planned, 2 h left.');
    await expect(summary).toContainText('Every day fits into your available time.');

    // Lowering the available time brings the warning back.
    await dayField(page, /^Tuesday/).fill('9');
    await page.getByRole('button', { name: 'Save available time' }).click();
    await expect(tuesday.getByTestId('day-load')).toContainText(
      '1 h over: 10 h planned, 9 h available.'
    );
  });

  test('a day without available time set is named, not treated as zero', async ({
    page
  }, testInfo) => {
    const course = uniqueName('Statistics', testInfo);
    const task = uniqueName('Practice test', testInfo);
    await addCourse(page, course);
    await addAssignment(page, {
      title: uniqueName('Exam prep', testInfo),
      course,
      dueDate: isoDateFromToday(12)
    });
    await addTask(page, task);

    await page.goto(`/planner?week=${weekFor(6, testInfo.project.name)}`);
    const planForm = page.getByRole('form', { name: 'Plan a task' });
    const taskSelect = planForm.getByLabel('Task');
    await taskSelect.selectOption(
      (await taskSelect.locator('option', { hasText: task }).getAttribute('value'))!
    );
    await planForm.getByLabel('Day').selectOption({ index: 5 }); // Friday
    await planForm.getByLabel('Hours').fill('2');
    await planForm.getByRole('button', { name: 'Plan task' }).click();

    const friday = page
      .locator('.day')
      .filter({ has: page.getByRole('heading', { name: /^Friday/ }) });
    await expect(friday.getByTestId('day-load')).toHaveText(
      '2 h planned; set your available time to check this day.'
    );
    await expect(page.getByTestId('week-summary')).toContainText('Not checked: Friday');
  });
});
