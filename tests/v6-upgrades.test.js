'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const mission = require('../mission.js');
const visual = require('../visual-core.js');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('dynamic context lab resolves distinct four-layer models for all twelve exhibits', () => {
  const ids = Object.keys(visual.EXHIBIT_VISUALS);
  assert.equal(ids.length, 12);

  const firstQuotes = new Set();
  ids.forEach((id) => {
    const model = mission.getExhibitLabModel(id);
    assert.equal(model.id, id);
    assert.equal(model.steps.length, 4);
    assert.equal(model.titleLines.length, 2);
    assert.ok(model.lead.length >= 10);
    model.steps.forEach((step, idx) => {
      assert.match(step.stage, new RegExp(`观察 0${idx + 1}`));
      assert.ok(step.quote.length >= 2);
      assert.ok(step.copy.length >= 16);
      assert.ok(step.question.length >= 8);
    });
    firstQuotes.add(model.steps[0].quote);
  });

  assert.equal(firstQuotes.size, 12, 'every exhibit should carry a unique primary quote in #lab');
  assert.equal(mission.getExhibitLabModel('MIS-999').id, 'MIS-002', 'unknown id falls back safely');
});

test('quote-stripping helper prevents double-wrapped quotation marks in card workshop', () => {
  assert.equal(mission.stripOuterQuotes('"没事，你先去忙吧。"'), '没事，你先去忙吧。');
  assert.equal(mission.formatQuotedLine('"没事，你先去忙吧。"'), '“没事，你先去忙吧。”');
  assert.equal(mission.formatQuotedLine('“没事，你先去忙吧。”'), '“没事，你先去忙吧。”');
  assert.equal(mission.formatQuotedLine('““没事，你先去忙吧。””'), '“没事，你先去忙吧。”');
  assert.equal(mission.formatQuotedLine('「随便」'), '“随便”');
  assert.equal(mission.formatQuotedLine('『我没事』'), '“我没事”');
  assert.equal(mission.formatQuotedLine('   ', '把那句话写在这里'), '“把那句话写在这里”');
  assert.doesNotMatch(mission.formatQuotedLine('“"吃了吗？"”'), /““|””/);
});

test('tone and punctuation shift micro-lab contrasts pragmatic cues across all four modes', () => {
  const modes = ['original', 'period', 'soft', 'premise'];
  Object.keys(visual.EXHIBIT_VISUALS).forEach((id) => {
    const results = modes.map((mode) => mission.analyzeToneShift(id, mode));
    assert.equal(new Set(results.map((r) => r.phrasing)).size, 4, `${id} should produce 4 distinct phrasings`);
    results.forEach((res) => {
      assert.equal(res.exhibitId, id);
      assert.ok(res.defensivenessLevel >= 1 && res.defensivenessLevel <= 5);
      assert.ok(res.receiverReading.length >= 12);
      assert.ok(res.pragmaticCue.length >= 8);
    });
    const period = results.find((r) => r.modeKey === 'period');
    const premise = results.find((r) => r.modeKey === 'premise');
    assert.ok(
      premise.defensivenessLevel < period.defensivenessLevel,
      `${id} explicit premise should lower defensiveness relative to clipped period`
    );
  });
});

test('V1 to V2 decision delta builder exposes side-by-side strategy, route and sentence diffs', () => {
  const v1Profile = {
    name: '顾宁',
    relationship: 'partner',
    perspective: 'speaker',
    goal: 'care',
    feedback: 'none',
    moment: '周日晚饭前',
    eventLine: '我问“吃了吗？”，对方只回答了晚饭。'
  };
  const v2Profile = { ...v1Profile, feedback: 'pressured' };
  const delta = mission.buildDecisionDeltaSummary(
    { profile: v1Profile, candidateId: 'clarify', version: 1 },
    v2Profile,
    'space',
    2
  );

  assert.equal(delta.fromVersion, 'V1');
  assert.equal(delta.toVersion, 'V2');
  assert.equal(delta.strategyChanged, true);
  assert.equal(delta.fromStrategy.label, '直接澄清');
  assert.equal(delta.toStrategy.label, '留出边界');
  assert.equal(delta.routeChanged, true);
  assert.equal(delta.sentenceChanged, true);
  assert.equal(delta.needsReconfirmation, true);
  assert.ok(delta.changes.length >= 3);
});

test('Canvas exhibition plaque spec renders 1080x1350 warm-paper editorial metadata with clean quotes', () => {
  const spec = visual.buildPlaquePosterSpec({
    wing: '关系展厅',
    original: '“"没事，你先去忙吧。"”',
    meaning: '其实有点想你再多问我一句。',
    misread: '对方以为对话已经结束了。',
    resolution: '我知道你这会儿正忙，等忙完我们再聊十分钟。',
    accession: 'MIS-002'
  });

  assert.equal(spec.width, 1080);
  assert.equal(spec.height, 1350);
  assert.equal(spec.palette.paper, '#FAF5ED');
  assert.equal(spec.palette.ink, '#420F1B');
  assert.equal(spec.badge, 'MIS-002');
  assert.equal(spec.quotedOriginal, '“没事，你先去忙吧。”');
  assert.doesNotMatch(spec.quotedOriginal, /““|””/);
  assert.equal(spec.sections.length, 3);
  assert.equal(spec.sections[2].highlighted, true);
  assert.equal(spec.sealText, '误');
});

test('CSS fixes tablet <=1024px stacking, full-bleed dark horizontal padding, spine layout and Hangul wrap', () => {
  const css = read('styles.css');
  assert.match(css, /@media\s*\(max-width:\s*1024px\)\s*\{[\s\S]*?\.hero\s*\{\s*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(css, /@media\s*\(max-width:\s*1024px\)\s*\{[\s\S]*?\.collection-layout\s*\{\s*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(css, /\.featured,\s*[\r\n]+\s*\.mission,\s*[\r\n]+\s*\.lab,\s*[\r\n]+\s*\.charter\s*\{\s*padding-inline:\s*clamp\(20px,\s*4vw,\s*48px\)/);
  assert.match(css, /\.section\s*\{\s*padding-block:/);
  assert.match(css, /\.inspector-stamp\s*\{[^}]*flex-direction:\s*row/);
  assert.match(css, /\.collection-inspector h3\s*\{[^}]*word-break:\s*keep-all/);
});

test('v6.0 UI upgrades, scroll-reveal guards, and version metadata are wired cleanly', () => {
  const html = read('index.html');
  const script = read('script.js');
  const pkg = JSON.parse(read('package.json'));
  const sw = read('sw.js');

  assert.equal(pkg.version, '6.0.0');
  assert.match(sw, /misunderstanding-museum-v13/);
  assert.match(html, /data-lab-switcher/);
  for (let i = 1; i <= 12; i += 1) {
    const id = `MIS-${String(i).padStart(3, '0')}`;
    assert.match(html, new RegExp(`data-lab-exhibit="${id}"`), `missing lab quick-switcher for ${id}`);
  }
  assert.match(html, /data-tone-lab/);
  assert.match(html, /data-download-poster/);
  assert.match(html, /data-proposal-compare/);
  assert.match(html, /data-open-architecture/);
  assert.match(html, /data-arch-drawer/);
  assert.match(script, /rootMargin:\s*'180px 0px'/);
  assert.match(script, /hashchange/);
  assert.match(script, /museum:open-lab/);
  assert.match(script, /renderPlaqueToCanvas/);
});
