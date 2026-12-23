import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../stats-posters.js', import.meta.url), 'utf8');
const addDays = (iso, amount) => {
 const date = new Date(iso + 'T00:00:00.000Z');
 date.setUTCDate(date.getUTCDate() + amount);
 return date.toISOString().slice(0, 10);
};
const dayDiff = (to, from) => Math.round((Date.parse(to + 'T00:00:00Z') - Date.parse(from + 'T00:00:00Z')) / 86400000);

function makeContext(overrides = {}) {
 const state = {
  logs: [
   { date: '2026-01-01', c: 'old', min: 120, src: 'manual' },
   { date: '2026-01-02', c: 'bio', min: 60, src: 'timer' },
   { date: '2026-01-03', c: 'chem', min: 30, src: 'manual-time' }
  ],
  records: [
   { date: '2026-01-01', tests: 99, correct: 99, wrong: 0, blank: 0, minutes: 0 },
   { date: '2026-01-02', tests: 10, correct: 8, wrong: 1, blank: 1, minutes: 45 },
   { date: '2026-01-03', tests: 4, correct: 2, wrong: 1, blank: 1, minutes: 30 }
  ],
  cutoff: '2026-01-02',
  plans: {
   '2026-01-02': [
    { subjectId: 'bio', plannedMinutes: 90, included: true, status: 'completed' },
    { subjectId: 'chem', plannedMinutes: 120, included: false, status: '' }
   ]
  },
  activeTimer: { date: '2026-01-03', part: 'p2' }
 };
 Object.assign(state, overrides);
 const context = {
  S: { timeEntries: [], activeTimer: state.activeTimer, analytics: { plans: state.plans } },
  isISODate: value => /^\d{4}-\d{2}-\d{2}$/.test(value),
  diff: dayDiff,
  addD: addDays,
  statsStartDate: () => state.cutoff,
  statsIncludesDate: date => !state.cutoff || date >= state.cutoff,
  statsLogs: () => state.logs.filter(x => !state.cutoff || x.date >= state.cutoff),
  statsRecords: () => state.records.filter(x => !state.cutoff || x.date >= state.cutoff),
  timerSeconds: () => 1800,
  dayParts: date => date === '2026-01-03' ? [{ id: 'p2', s: 600, e: 660 }] : [],
  asg: (date, part) => date === '2026-01-03' && part.id === 'p2' ? { c: 'math' } : null,
  doneLog: () => null,
  wd: date => new Date(date + 'T00:00:00.000Z').getUTCDay()
 };
 vm.createContext(context);
 vm.runInContext(source, context);
 return context;
}

{
 const context = makeContext();
 const result = context.statsPosterData('2026-01-01', '2026-01-03');
 assert.equal(result.count, 3);
 assert.equal(result.total, 120, 'logged study plus live timer must be counted once');
 assert.equal(result.planned, 150, 'excluded plan snapshots must not enter totals');
 assert.equal(result.activeDays, 2);
 assert.equal(result.eligibleDays, 2);
 assert.equal(result.avgCalendar, 60, 'pre-cutoff dates must not dilute the calendar-day average');
 assert.equal(result.avgActive, 60);
 assert.equal(result.tests, 14);
 assert.equal(result.correct, 10);
 assert.equal(result.wrong, 2);
 assert.equal(result.blank, 2);
 assert.equal(result.days[0].actual, 0, 'dates before the statistics cutoff must be excluded');
 assert.equal(result.days[1].planned, 90);
 assert.equal(result.days[2].planned, 60);
 const course = Object.fromEntries(result.courses.map(x => [x.id, x]));
 assert.equal(course.bio.actual, 60);
 assert.equal(course.bio.planned, 90);
 assert.equal(course.chem.actual, 30);
 assert.equal(course.chem.planned, 0);
 assert.equal(course.math.actual, 30, 'live timer time must be attributed to its assigned course');
 assert.equal(course.math.planned, 60);
}

{
 const context = makeContext({ logs: [], records: [], plans: {}, activeTimer: null });
 context.dayParts = () => [];
 context.asg = () => null;
 const result = context.statsPosterData('2026-01-02', '2026-01-03');
 assert.equal(result.total, 0);
 assert.equal(result.planned, 0);
 assert.equal(result.activeDays, 0);
 assert.equal(result.avgActive, null);
 assert.equal(result.avgCalendar, 0);
 assert.equal(result.testRate, null, 'empty test data must not produce a fabricated percentage');
 assert.equal(result.bestDay.actual, 0);
}

{
 const context = makeContext();
 const beforeTracking = context.statsPosterData('2025-12-30', '2025-12-31');
 assert.equal(beforeTracking.eligibleDays, 0);
 assert.equal(beforeTracking.avgCalendar, null);
 assert.equal(beforeTracking.avgActive, null);
 assert.throws(() => context.statsPosterData('2026-01-04', '2026-01-01'), /بازهٔ تاریخ معتبر نیست/);
 assert.throws(() => context.statsPosterData('2025-01-01', '2026-01-02'), /حداکثر ۳۶۶ روز/);
}

console.log('Statistics poster data tests passed');
