import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
const [html, core, views, actions, events, sw] = await Promise.all([
  read('index.html'), read('app-core.js'), read('app-views.js'),
  read('app-actions.js'), read('app-events.js'), read('sw.js')
]);
const app = [core, views, actions, events].join('\n');

for (const [name, source] of Object.entries({ core, views, actions, events, sw })) {
  assert.doesNotThrow(() => new Function(source), name + ' must parse');
}
assert.match(html, /src="\/app-views\.js"/);
assert.doesNotMatch(html, /analytics-engine\.js|analytics\.css/);
assert.doesNotMatch(sw, /analytics-engine\.js|analytics\.css/);
assert.match(sw, /planner-pwa-v54/);
assert.match(core, /const plannedOn=d=>/);
assert.match(core, /const minOn=d=>/);
assert.match(core, /const planOn=d=>/);
assert.match(views, /function homeV\(\)[\s\S]*?target=plannedOn\(t\)[\s\S]*?percent=target\?Math\.round\(m\/target\*100\):null/);
assert.match(views, /function statsVBase\(\)/);
assert.match(views, /data-stats-date/);
assert.match(views, /data-stats-range/);
assert.match(views, /data-a=statsPrev/);
assert.match(views, /data-a=statsNext/);
assert.match(views, /data-a=statsDay/);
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
assert.match(core, /S\.logs/);
console.log('Study statistics UI and PWA checks passed');
