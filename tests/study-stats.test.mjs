import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const [html, core, academicViews, views, actions, events, sw] = await Promise.all([
  read('index.html'), read('app-core.js'), read('academic-views.js'),
  read('app-views.js'), read('app-actions.js'), read('app-events.js'), read('sw.js')
]);
const app = [core, academicViews, views, actions, events].join('\n');

for (const [name, source] of Object.entries({ core, academicViews, views, actions, events, sw })) {
  assert.doesNotThrow(() => new Function(source), name + ' must parse');
}
assert.match(html, /src="\/academic-views\.js"[\s\S]*src="\/app-views\.js"/);
assert.match(sw, /planner-pwa-v67/);
assert.match(sw, /academic-views\.js/);
assert.match(core, /s\.reviews=/);
assert.match(core, /s\.resources=/);
assert.match(core, /s\.milestones=/);
assert.match(core, /breakdowns:/);
assert.match(views, /reviews:reviewV,resources:resourcesV,academic:academicV,roadmap:roadmapV/);
assert.match(actions, /completeReview\(\)/);
assert.match(actions, /addExamBreakdown\(\)/);
assert.match(actions, /saveTarget\(\)/);
assert.match(academicViews, /function reviewV/);
assert.match(academicViews, /function resourcesV/);
assert.match(academicViews, /function roadmapV/);
assert.match(core, /const plannedOn=d=>/);
assert.match(core, /const minOn=d=>/);
assert.match(core, /const planOn=d=>/);
assert.match(views, /function homeV\(\)[\s\S]*?target=plannedOn\(t\)/);
assert.match(views, /function statsVBase\(\)/);
assert.match(views, /data-stats-date/);
assert.match(views, /data-stats-range/);
assert.match(views, /data-a=statsPrev/);
assert.match(views, /data-a=statsNext/);
assert.match(views, /آمار هفتگی/);
assert.match(views, /آمار ماهانه/);
assert.match(views, /آمار سالانه/);
assert.match(views, /آمار درس‌ها/);
assert.match(views, /روش ثبت زمان/);
assert.match(views, /مقایسه بازه دلخواه/);
assert.match(actions, /statsPrev\(\)/);
assert.match(actions, /statsNext\(\)/);
assert.match(events, /dataset\.statsDate/);
assert.match(events, /dataset\.statsRange/);
assert.doesNotMatch(app, /StudyAnalytics|analyticsDay|analyticsAverage|شاخص بازدهی|بازدهی روزانه/);
console.log('Planner regression checks passed');
