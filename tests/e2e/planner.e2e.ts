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

/** The card of a day in the week calendar (a link that opens the day). */
function dayCard(page: Page, weekday: string) {
  return page
    .getByRole('list', { name: 'Days of the week' })
    .getByRole('link', { name: new RegExp(`^${weekday}`) });
}

/** Opens a day of the calendar in its popup and returns the dialog. */
async function openDay(page: Page, weekday: string) {
  await dayCard(page, weekday).click();
  const dialog = page.getByRole('dialog', { name: new RegExp(`^${weekday}`) });
  await expect(dialog).toBeVisible();
  return dialog;
}

/** Closes a popup with Escape and waits until the address no longer opens it. */
async function closeDialog(page: Page, dialog: ReturnType<Page['getByRole']>) {
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(page).not.toHaveURL(/[?&](day|panel)=/);
}

/** Opens "Set hours for the week" and returns the dialog. */
async function openWeekHours(page: Page) {
  await page.getByRole('link', { name: 'Set hours for the week' }).click();
  const dialog = page.getByRole('dialog', { name: 'Available study time' });
  await expect(dialog).toBeVisible();
  return dialog;
}

/** Chooses a task (by the start of its title) in the "Plan a task" form of a day popup. */
async function planInDay(dialog: ReturnType<Page['getByRole']>, task: string, hours: string) {
  const form = dialog.getByRole('form', { name: 'Plan a task' });
  const select = form.getByLabel('Task');
  const value = await select.locator('option', { hasText: task }).getAttribute('value');
  await select.selectOption(value!);
  await form.getByLabel('Hours').fill(hours);
  await form.getByRole('button', { name: 'Plan task' }).click();
}

async function addTaskToPlan(
  page: Page,
  testInfo: Parameters<typeof uniqueName>[1],
  prefix: string
) {
  const course = uniqueName(`${prefix} course`, testInfo);
  const task = uniqueName(`${prefix} task`, testInfo);
  await addCourse(page, course);
  const title = uniqueName(`${prefix} assignment`, testInfo);
  const url = await addAssignment(page, { title, course, dueDate: isoDateFromToday(10) });
  await addTask(page, task);
  return { course, task, title, url };
}

test.describe('US-08 Set available study time', () => {
  test('hours can be entered per day; zero and not set stay different', async ({
    page
  }, testInfo) => {
    await page.goto(`/planner?week=${weekFor(1, testInfo.project.name)}`);
    await expect(page.getByRole('heading', { level: 2, name: /^Week of/ })).toBeVisible();

    let hours = await openWeekHours(page);
    await hours.getByLabel(/^Monday/).fill('3');
    await hours.getByLabel(/^Tuesday/).fill('0');
    await hours.getByLabel(/^Wednesday/).fill('1,5');
    await hours.getByRole('button', { name: 'Save available time' }).click();
    await expect(page.getByRole('status')).toContainText('Available study time saved.');
    await expect(dayCard(page, 'Monday')).toContainText('3 h available');
    await expect(dayCard(page, 'Tuesday')).toContainText('No study time');
    await expect(dayCard(page, 'Thursday')).toContainText('Not set');

    await page.reload();
    hours = await openWeekHours(page);
    await expect(hours.getByLabel(/^Monday/)).toHaveValue('3');
    await expect(hours.getByLabel(/^Tuesday/)).toHaveAccessibleDescription('Saved: No study time');
    await expect(hours.getByLabel(/^Wednesday/)).toHaveAccessibleDescription('Saved: 1 h 30 min');
    await expect(hours.getByLabel(/^Thursday/)).toHaveAccessibleDescription('Saved: Not set');
    await expectNoAccessibilityViolations(page);
    await closeDialog(page, hours);
    await expectNoHorizontalScroll(page);

    // One day at a time in its popup; clearing makes it "not set" again.
    const monday = await openDay(page, 'Monday');
    await monday.getByLabel('Hours available').fill('');
    await monday.getByRole('button', { name: 'Save hours' }).click();
    await expect(monday.getByLabel('Hours available')).toHaveAccessibleDescription(
      /Saved: Not set/
    );
    await expectNoAccessibilityViolations(page);
  });

  test('negative and impossible hours are rejected and nothing is saved', async ({
    page
  }, testInfo) => {
    await page.goto(`/planner?week=${weekFor(2, testInfo.project.name)}`);
    const hours = await openWeekHours(page);
    await hours.getByLabel(/^Monday/).fill('2');
    await hours.getByLabel(/^Friday/).fill('-1');
    await hours.getByLabel(/^Sunday/).fill('25');
    await hours.getByRole('button', { name: 'Save available time' }).click();

    const summary = hours.locator('[data-error-summary]');
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('heading')).toHaveText('There are 2 problems');
    await expect(hours.getByLabel(/^Friday/)).toHaveAccessibleDescription(/cannot be negative/);
    await expect(hours.getByLabel(/^Monday/)).toHaveValue('2');
    await expect(page).toHaveTitle(/^Error: /);
    await expectNoAccessibilityViolations(page);

    await page.goto(`/planner?week=${weekFor(2, testInfo.project.name)}`);
    await expect(dayCard(page, 'Monday')).toContainText('Not set');

    const friday = await openDay(page, 'Friday');
    await friday.getByLabel('Hours available').fill('-3');
    await friday.getByRole('button', { name: 'Save hours' }).click();
    await expect(friday.getByLabel('Hours available')).toHaveAccessibleDescription(
      /cannot be negative/
    );
  });

  test('weeks can be browsed and today is marked', async ({ page }) => {
    await page.goto('/planner');
    await expect(page.getByRole('heading', { level: 2, name: /This week/ })).toBeVisible();
    const calendar = page.getByRole('list', { name: 'Days of the week' });
    await expect(calendar.getByText('Today', { exact: true })).toHaveCount(1);
    await page.getByRole('link', { name: 'Next week' }).click();
    await expect(page).toHaveURL(/week=\d{4}-\d{2}-\d{2}/);
    await expect(calendar.getByText('Today', { exact: true })).toHaveCount(0);
    await page.getByRole('link', { name: 'This week' }).click();
    await expect(calendar.getByText('Today', { exact: true })).toHaveCount(1);
  });
});

test.describe('US-09 Plan tasks for the week', () => {
  test('a task is planned on a day, moved, removed, and the plan survives a reload', async ({
    page
  }, testInfo) => {
    const { course, task, title, url } = await addTaskToPlan(page, testInfo, 'Databases');
    const week = weekFor(3, testInfo.project.name);
    await page.goto(`/planner?week=${week}`);

    const tuesday = await openDay(page, 'Tuesday');
    await planInDay(tuesday, task, '1,5');
    await expect(tuesday.getByRole('status')).toContainText('Task planned.');
    const planned = tuesday.getByRole('list', { name: /^Planned on Tuesday/ });
    await expect(planned.getByRole('listitem')).toHaveCount(1);
    await expect(planned).toContainText(`${title} · ${course} · 1 h 30 min`);
    await expectNoAccessibilityViolations(page);
    await closeDialog(page, tuesday);
    await expect(dayCard(page, 'Tuesday')).toContainText(task);
    await expectNoHorizontalScroll(page);

    await page.reload();
    await expect(dayCard(page, 'Tuesday')).toContainText(task);

    // Move it to Thursday of the same week and make it longer.
    const again = await openDay(page, 'Tuesday');
    await again.getByRole('link', { name: /^Change/ }).click();
    const change = page.getByRole('dialog', { name: 'Change plan' });
    await expect(change.getByRole('heading', { level: 1, name: 'Change plan' })).toBeVisible();
    const thursday = new Date(`${week}T00:00:00Z`);
    thursday.setUTCDate(thursday.getUTCDate() + 3);
    await change.getByLabel('Day').fill(thursday.toISOString().slice(0, 10));
    await change.getByLabel('Hours').fill('2');
    await change.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByRole('status')).toContainText('Plan changed.');
    await expect(dayCard(page, 'Tuesday')).not.toContainText(task);
    await expect(dayCard(page, 'Thursday')).toContainText(task);
    await expect(dayCard(page, 'Thursday')).toContainText('2 h planned');

    // The assignment page shows where the task is planned.
    await page.goto(url);
    await expect(page.getByRole('list', { name: 'Tasks' })).toContainText('Planned: Thu');

    await page.goto(`/planner?week=${week}`);
    const thursdayDialog = await openDay(page, 'Thursday');
    await thursdayDialog.getByRole('button', { name: /^Remove/ }).click();
    await expect(thursdayDialog.getByRole('status')).toContainText(
      'The task itself was not changed.'
    );
    await expect(thursdayDialog.getByText('Nothing planned on this day yet.')).toBeVisible();

    // The removal can be undone straight from the confirmation, with the same day and hours.
    await thursdayDialog.getByRole('button', { name: `Undo removing ${task}` }).click();
    const restored = page.getByRole('dialog', { name: /^Thursday/ });
    await expect(restored.getByRole('status')).toContainText('Task planned.');
    await expect(restored.getByRole('list', { name: /^Planned on Thursday/ })).toContainText('2 h');
  });

  test('planning without a task or hours lists every problem', async ({ page }, testInfo) => {
    await addTaskToPlan(page, testInfo, 'Ethics');
    await page.goto(`/planner?week=${weekFor(4, testInfo.project.name)}`);
    const monday = await openDay(page, 'Monday');
    await monday.getByRole('button', { name: 'Plan task' }).click();
    const summary = monday.locator('[data-error-summary]');
    await expect(summary).toBeFocused();
    await expect(summary.getByRole('link')).toHaveText([
      'Choose a task.',
      'Enter how many hours you plan, for example 1.5.'
    ]);
    const planForm = monday.getByRole('form', { name: 'Plan a task' });
    await planForm.getByLabel('Hours', { exact: true }).fill('25');
    await planForm.getByRole('button', { name: 'Plan task' }).click();
    await expect(planForm.getByLabel('Hours', { exact: true })).toHaveAccessibleDescription(
      /A day has at most 24 hours/
    );
  });
});

test.describe('US-10 Spot overloaded days', () => {
  test('20 h planned against 12 h available shows 8 h over, and changes recalculate it', async ({
    page
  }, testInfo) => {
    const { task } = await addTaskToPlan(page, testInfo, 'Thesis');
    await page.goto(`/planner?week=${weekFor(5, testInfo.project.name)}`);

    const tuesday = await openDay(page, 'Tuesday');
    await tuesday.getByLabel('Hours available').fill('12');
    await tuesday.getByRole('button', { name: 'Save hours' }).click();
    await expect(tuesday.getByRole('status')).toContainText('Available study time saved.');
    await planInDay(tuesday, task, '20');
    await expect(tuesday.getByTestId('day-load')).toContainText(
      '8 h over: 20 h planned, 12 h available.'
    );
    await expectNoAccessibilityViolations(page);
    await closeDialog(page, tuesday);

    await expect(dayCard(page, 'Tuesday').getByTestId('day-status')).toContainText('8 h over');
    const summary = page.getByTestId('week-summary');
    await expect(summary).toContainText('1 day is over your available time');
    await expect(summary).toContainText('(Tuesday; 8 h in total)');

    // Shortening the session removes the warning; nothing was blocked or changed automatically.
    const again = await openDay(page, 'Tuesday');
    await again.getByRole('link', { name: /^Change/ }).click();
    const change = page.getByRole('dialog', { name: 'Change plan' });
    await change.getByLabel('Hours').fill('10');
    await change.getByRole('button', { name: 'Save changes' }).click();
    await expect(dayCard(page, 'Tuesday').getByTestId('day-status')).toContainText('Fits');
    await expect(summary).toContainText('Every day fits into your available time.');

    // Lowering the available time brings the warning back.
    const third = await openDay(page, 'Tuesday');
    await third.getByLabel('Hours available').fill('9');
    await third.getByRole('button', { name: 'Save hours' }).click();
    await expect(third.getByTestId('day-load')).toContainText(
      '1 h over: 10 h planned, 9 h available.'
    );
  });

  test('a day without available time set is named, not treated as zero', async ({
    page
  }, testInfo) => {
    const { task } = await addTaskToPlan(page, testInfo, 'Statistics');
    await page.goto(`/planner?week=${weekFor(6, testInfo.project.name)}`);
    const friday = await openDay(page, 'Friday');
    await planInDay(friday, task, '2');
    await expect(friday.getByTestId('day-load')).toContainText(
      '2 h planned; set your available time to check this day.'
    );
    await closeDialog(page, friday);
    await expect(dayCard(page, 'Friday').getByTestId('day-status')).toContainText('Not checked');
    await expect(page.getByTestId('week-summary')).toContainText('Not checked: Friday');
  });
});

test.describe('US-18 Preview a different plan', () => {
  test('other hours are previewed without saving; Cancel keeps the plan; Apply is explicit', async ({
    page
  }, testInfo) => {
    const { task } = await addTaskToPlan(page, testInfo, 'Preview');
    await page.goto(`/planner?week=${weekFor(7, testInfo.project.name)}`);

    const tuesday = await openDay(page, 'Tuesday');
    await tuesday.getByLabel('Hours available').fill('2');
    await tuesday.getByRole('button', { name: 'Save hours' }).click();
    await expect(tuesday.getByRole('status')).toContainText('Available study time saved.');
    await planInDay(tuesday, task, '3');
    await expect(tuesday.getByTestId('day-load')).toContainText(
      '1 h over: 3 h planned, 2 h available.'
    );
    await closeDialog(page, tuesday);
    const status = dayCard(page, 'Tuesday').getByTestId('day-status');
    await expect(status).toContainText('1 h over');

    // Preview: the effect is shown, nothing is saved.
    let hours = await openWeekHours(page);
    await hours.getByLabel(/^Tuesday/).fill('4');
    await hours.getByRole('button', { name: 'Preview the effect' }).click();
    const preview = hours.getByRole('region', { name: 'Preview — nothing is saved yet' });
    await expect(preview).toBeFocused();
    const row = preview.getByRole('row', { name: /^Tuesday/ });
    await expect(row).toContainText('1 h over: 3 h planned, 2 h available.');
    await expect(row).toContainText('Fits: 3 h planned, 1 h left.');
    await expect(preview).toContainText('Week now: Over on 1 day (1 h in total).');
    await expect(preview).toContainText('With these hours: No day is over.');
    await expect(hours.getByLabel(/^Tuesday/)).toHaveValue('4');
    await expect(hours.getByLabel(/^Tuesday/)).toHaveAccessibleDescription('Saved: 2 h');
    await expectNoAccessibilityViolations(page);

    // Cancel keeps the original plan.
    await hours.getByRole('link', { name: 'Cancel' }).click();
    await expect(hours).toHaveCount(0);
    await page.reload();
    await expect(status).toContainText('1 h over');

    // Apply requires the explicit choice and then saves.
    hours = await openWeekHours(page);
    await expect(hours.getByLabel(/^Tuesday/)).toHaveValue('2');
    await hours.getByLabel(/^Tuesday/).fill('4');
    await hours.getByRole('button', { name: 'Preview the effect' }).click();
    await hours.getByRole('button', { name: 'Apply these hours' }).click();
    await expect(page.getByRole('status')).toContainText('Available study time saved.');
    await expect(status).toContainText('Fits');
  });

  test("last week's hours can be copied into the empty days, and the week downloads as .ics", async ({
    page
  }, testInfo) => {
    const week = weekFor(20, testInfo.project.name);
    const previous = new Date(`${week}T00:00:00Z`);
    previous.setUTCDate(previous.getUTCDate() - 7);
    await page.goto(`/planner?week=${previous.toISOString().slice(0, 10)}`);
    const monday = await openDay(page, 'Monday');
    await monday.getByLabel('Hours available').fill('3');
    await monday.getByRole('button', { name: 'Save hours' }).click();
    await expect(monday.getByLabel('Hours available')).toHaveAccessibleDescription(/Saved: 3 h/);
    await closeDialog(page, monday);

    await page.goto(`/planner?week=${week}`);
    await page.getByRole('button', { name: "Copy last week's hours" }).click();
    await expect(page.getByRole('status')).toContainText('Available time copied from last week');
    await expect(dayCard(page, 'Monday')).toContainText('3 h');

    const download = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Add week to calendar (.ics)' }).click();
    expect((await download).suggestedFilename()).toBe(`weekwise-week-${week}.ics`);
  });
});
