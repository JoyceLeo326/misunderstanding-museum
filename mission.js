(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.MuseumMission = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DEFAULT_PROFILE = {
    name: '顾宁',
    relationship: 'partner',
    perspective: 'speaker',
    goal: 'care',
    feedback: 'none',
    moment: '周日晚饭前',
    eventLine: '我问“吃了吗？”，对方只回答了晚饭，我们都不知道下一句怎么接。'
  };

  var RELATIONSHIPS = {
    partner: { label: '亲密关系', person: '伴侣', wing: '关系展厅' },
    colleague: { label: '工作关系', person: '同事', wing: '网络语境展厅' },
    'foreign-friend': { label: '跨文化关系', person: '异乡朋友', wing: '异乡生活展厅' },
    'fandom-friend': { label: '同好关系', person: '同好', wing: '同好暗号展厅' }
  };

  var PERSPECTIVES = {
    speaker: {
      label: '说出这句话的人',
      conflict: '你知道自己的善意，却看不见它抵达对方时变成了什么。',
      question: '如果不急着解释自己，你能先确认对方听见了什么吗？'
    },
    listener: {
      label: '听见这句话的人',
      conflict: '字面已经清楚，关系里的意图仍然没有被确认。',
      question: '你能把自己的理解说成一个问题，而不是一项结论吗？'
    },
    mediator: {
      label: '旁观调解的人',
      conflict: '两个人都在用自己的经验补全空白，却以为对方看见了同一幅画面。',
      question: '你能分别复述双方的版本，再找出没有被说出的那一层吗？'
    }
  };

  var GOALS = {
    care: {
      label: '确认关心',
      choice: '先回应字面，再说清关心，最后用一个可拒绝的问题确认。',
      nextSentence: '“我不是在追问结果，只是有点惦记你。你愿意告诉我今天过得怎么样吗？”',
      outcome: '让关心被听见，同时给对方留下选择是否继续说的空间。',
      reviewPrompt: '对方回应的是事实、感受，还是边界？据此决定下一次先问什么。'
    },
    boundary: {
      label: '保留边界',
      choice: '先确认对方是否愿意继续，再解释语境，不替对方命名感受。',
      nextSentence: '“如果你现在不想聊也可以；我想确认一下，这句话有没有让你不舒服？”',
      outcome: '让双方都能停下来，不必用沉默证明理解或用追问证明关心。',
      reviewPrompt: '记下哪一句让对方更放松；如果仍然沉默，就把选择权留到下次。'
    },
    repair: {
      label: '修复误读',
      choice: '承认刚才的误读，复述双方意思，再约定下次怎样确认。',
      nextSentence: '“我刚才把你的意思听窄了。你愿意告诉我，你真正想让我听见的是什么吗？”',
      outcome: '为一次误读留下重新开口的入口，让关系可以继续对话。',
      reviewPrompt: '等对话结束后，各自写下一句“下次我会这样问”，再比较是否更具体。'
    }
  };

  var FEEDBACKS = {
    none: {
      label: '还没带进真实对话',
      summary: '先按这次关系与目标出发；回来后再用真实回应调整下一轮。'
    },
    understood: {
      label: '对方更理解我的意思',
      summary: '这次确认已经起作用；下一轮可以练习更细的偏好与关系暗号。',
      priority: { partner: 'MIS-005', colleague: 'MIS-004', 'foreign-friend': 'MIS-007', 'fandom-friend': 'MIS-009' },
      choice: '保留这次有效的确认方式，再把一句模糊表达改成双方都能选择的具体问题。',
      nextSentence: '“谢谢你告诉我你听见了什么。下次再遇到类似的话，我们也先确认它在当下是什么意思，好吗？”',
      outcome: '把一次偶然说清，变成两个人下次还能使用的沟通方法。',
      reviewPrompt: '记下这次真正起作用的那一句，并观察它在另一个场景里是否仍然有效。'
    },
    unclear: {
      label: '我们还是没说清',
      summary: '上一轮仍有两种理解；下一轮先核对彼此听见的版本。',
      priority: { partner: 'MIS-002', colleague: 'MIS-004', 'foreign-friend': 'MIS-008', 'fandom-friend': 'MIS-003' },
      choice: '暂停继续解释，先请双方各用一句话复述自己听见的意思，再指出差异。',
      nextSentence: '“我发现我们可能听见了两个版本。你先说说你刚才理解成了什么，我再说我的，好吗？”',
      outcome: '让分歧从情绪里的猜测，变成可以一起查看的两个具体版本。',
      reviewPrompt: '复盘时只记录“我们分别听见了什么”，暂时不判断谁的版本更正确。'
    },
    pressured: {
      label: '对方需要更多空间',
      summary: '上一轮的关心带来了压力；下一轮先确认边界与可拒绝的空间。',
      priority: { partner: 'MIS-006', colleague: 'MIS-011', 'foreign-friend': 'MIS-008', 'fandom-friend': 'MIS-012' },
      choice: '先停下追问，把是否继续、何时继续和怎样继续的选择权明确交还给对方。',
      nextSentence: '“我先停在这里。你希望我陪着、晚一点再问，还是这次先不聊？都可以。”',
      outcome: '让关心不再以压力抵达，也让对方能够清楚选择需要的距离。',
      reviewPrompt: '观察哪一种停顿让身体和语气真正放松；下一轮从那个距离开始。'
    },
    concrete: {
      label: '下一句需要更具体',
      summary: '上一轮意图已经出现，但行动仍然模糊；下一轮把选项、时间或期待说具体。',
      priority: { partner: 'MIS-005', colleague: 'MIS-011', 'foreign-friend': 'MIS-008', 'fandom-friend': 'MIS-012' },
      choice: '保留原来的善意，同时补上两个有限选项、一个时间点或一个可以拒绝的行动。',
      nextSentence: '“我想把这件事说具体一点：你更希望我们现在聊十分钟，还是明晚再约一个时间？”',
      outcome: '让善意变成可执行、可选择也可拒绝的下一步。',
      reviewPrompt: '检查下一句是否包含明确行动与选择；如果仍需猜测，再缩小一次范围。'
    }
  };

  var ROUTES = {
    partner: {
      care: ['MIS-001', 'MIS-002', 'MIS-006'],
      boundary: ['MIS-006', 'MIS-005', 'MIS-002'],
      repair: ['MIS-002', 'MIS-001', 'MIS-005']
    },
    colleague: {
      care: ['MIS-004', 'MIS-011', 'MIS-005'],
      boundary: ['MIS-011', 'MIS-004', 'MIS-005'],
      repair: ['MIS-005', 'MIS-011', 'MIS-004']
    },
    'foreign-friend': {
      care: ['MIS-007', 'MIS-001', 'MIS-008'],
      boundary: ['MIS-008', 'MIS-004', 'MIS-006'],
      repair: ['MIS-001', 'MIS-008', 'MIS-007']
    },
    'fandom-friend': {
      care: ['MIS-003', 'MIS-009', 'MIS-010'],
      boundary: ['MIS-010', 'MIS-012', 'MIS-003'],
      repair: ['MIS-009', 'MIS-003', 'MIS-012']
    }
  };

  var STRATEGIES = {
    clarify: {
      title: '把没有说出的意图补完整',
      label: '直接澄清',
      fit: '适合双方仍愿意继续、但字面遮住了真正意图的时刻。',
      tradeoff: '更快抵达重点，也可能让对方感到你急着证明自己。',
      phase: 'context'
    },
    mirror: {
      title: '先并排复述双方听见的版本',
      label: '双向复述',
      fit: '适合双方都确信自己听懂了，却说的是两个版本的时刻。',
      tradeoff: '更慢，但能减少辩解；需要先忍住判断谁对谁错。',
      phase: 'misread'
    },
    space: {
      title: '把是否继续的选择交还给对方',
      label: '留出边界',
      fit: '适合情绪升高、回应变短，或对方已经表现出压力的时刻。',
      tradeoff: '保护关系安全，也意味着这次不一定立刻得到答案。',
      phase: 'context'
    }
  };

  function oneLine(value, fallback, limit) {
    var text = typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
    return (text || fallback).slice(0, limit || 40);
  }

  function validKey(value, source, fallback) {
    return typeof value === 'string' && Object.prototype.hasOwnProperty.call(source, value) ? value : fallback;
  }

  function normalizeProfile(input) {
    var value = input && typeof input === 'object' ? input : {};
    return {
      name: oneLine(value.name, DEFAULT_PROFILE.name, 20),
      relationship: validKey(value.relationship, RELATIONSHIPS, DEFAULT_PROFILE.relationship),
      perspective: validKey(value.perspective, PERSPECTIVES, DEFAULT_PROFILE.perspective),
      goal: validKey(value.goal, GOALS, DEFAULT_PROFILE.goal),
      feedback: validKey(value.feedback, FEEDBACKS, DEFAULT_PROFILE.feedback),
      moment: oneLine(value.moment, DEFAULT_PROFILE.moment, 30),
      eventLine: oneLine(value.eventLine, DEFAULT_PROFILE.eventLine, 180)
    };
  }

  function applyFeedback(baseIds, relationshipKey, feedback) {
    var priority = feedback.priority && feedback.priority[relationshipKey];
    if (!priority) return baseIds.slice();
    return [priority].concat(baseIds.filter(function (id) { return id !== priority; })).slice(0, 3);
  }

  function strategyOrder(profile) {
    if (profile.feedback === 'pressured' || profile.goal === 'boundary') return ['space', 'mirror', 'clarify'];
    if (profile.feedback === 'unclear' || profile.goal === 'repair' || profile.perspective === 'mediator') return ['mirror', 'clarify', 'space'];
    if (profile.perspective === 'listener') return ['mirror', 'space', 'clarify'];
    return ['clarify', 'mirror', 'space'];
  }

  function strategySentence(id, mission) {
    if (id === 'mirror') {
      return '“我先不判断谁理解错了。你听见的是哪一句？我再说说我原本想表达的，我们一起看看差在哪里。”';
    }
    if (id === 'space') {
      return '“我想把这件事说清，但不需要现在完成。你愿意继续、晚一点再聊，还是这次先停在这里？”';
    }
    return mission.nextSentence;
  }

  function buildStrategies(mission) {
    return strategyOrder(mission.profile).map(function (id, index) {
      var strategy = STRATEGIES[id];
      return {
        id: id,
        title: strategy.title,
        label: strategy.label,
        fit: strategy.fit,
        tradeoff: strategy.tradeoff,
        sentence: strategySentence(id, mission),
        exhibitId: mission.recommendedIds[index],
        phase: strategy.phase
      };
    });
  }

  function sameList(left, right) {
    return Array.isArray(left) && Array.isArray(right) && left.length === right.length && left.every(function (value, index) { return value === right[index]; });
  }

  function diffMissions(previousInput, nextInput) {
    var previous = createVisitMission(previousInput);
    var next = createVisitMission(nextInput);
    var changes = [];
    if (previous.profile.name !== next.profile.name) changes.push('档案称呼从“' + previous.profile.name + '”改为“' + next.profile.name + '”');
    if (previous.profile.moment !== next.profile.moment) changes.push('准备开口的时机从“' + previous.profile.moment + '”改为“' + next.profile.moment + '”');
    if (previous.relationshipLabel !== next.relationshipLabel) changes.push('关系从“' + previous.relationshipLabel + '”改为“' + next.relationshipLabel + '”');
    if (previous.perspectiveLabel !== next.perspectiveLabel) changes.push('观察位置从“' + previous.perspectiveLabel + '”改为“' + next.perspectiveLabel + '”');
    if (previous.goalLabel !== next.goalLabel) changes.push('对话目标从“' + previous.goalLabel + '”改为“' + next.goalLabel + '”');
    if (previous.profile.eventLine !== next.profile.eventLine) changes.push('事件底稿已经改写');
    if (previous.feedbackLabel !== next.feedbackLabel) changes.push('真实回应从“' + previous.feedbackLabel + '”更新为“' + next.feedbackLabel + '”');
    if (!sameList(previous.recommendedIds, next.recommendedIds)) changes.push('优先馆藏从 ' + previous.recommendedIds.join(' → ') + ' 调整为 ' + next.recommendedIds.join(' → '));
    if (previous.nextSentence !== next.nextSentence) changes.push('建议的下一句话已经改写');
    if (previous.reviewPrompt !== next.reviewPrompt) changes.push('复盘问题已经改写');
    if (!sameList(previous.strategies.map(function (item) { return item.id; }), next.strategies.map(function (item) { return item.id; }))) changes.push('三条候选路径的优先顺序已经调整');
    if (!sameList(previous.strategies.map(function (item) { return item.exhibitId + ':' + item.phase; }), next.strategies.map(function (item) { return item.exhibitId + ':' + item.phase; }))) changes.push('候选路径对应的故事证据图已经调整');
    return changes;
  }

  function createVisitMission(input) {
    var profile = normalizeProfile(input);
    var relationship = RELATIONSHIPS[profile.relationship];
    var perspective = PERSPECTIVES[profile.perspective];
    var goal = GOALS[profile.goal];
    var feedback = FEEDBACKS[profile.feedback];
    var recommendedIds = applyFeedback(ROUTES[profile.relationship][profile.goal], profile.relationship, feedback);
    var mission = {
      profile: profile,
      owner: profile.name,
      relationshipLabel: relationship.label,
      personLabel: relationship.person,
      perspectiveLabel: perspective.label,
      goalLabel: goal.label,
      feedbackLabel: feedback.label,
      feedbackSummary: feedback.summary,
      recommendedWing: relationship.wing,
      recommendedIds: recommendedIds,
      conflict: perspective.conflict,
      choice: feedback.choice || goal.choice,
      nextSentence: feedback.nextSentence || goal.nextSentence,
      outcome: feedback.outcome || goal.outcome,
      reviewPrompt: feedback.reviewPrompt || goal.reviewPrompt,
      observationQuestion: perspective.question,
      story: profile.name + '准备在' + profile.moment + '，和' + relationship.person + '处理一次没有说清的对话。作为' + perspective.label + '，这次参观要帮你' + goal.label + '。',
      perspectives: {
        speaker: '表达者可能想让对方听见“' + goal.label + '”，但善意没有自动成为共同语境。',
        listener: '接收者只能从这段可确认的事件推断：' + profile.eventLine + ' 当下的短回应不等于已经理解。',
        shared: perspective.question
      }
    };
    mission.strategies = buildStrategies(mission);
    return mission;
  }

  function buildVisitReceipt(input) {
    var value = input && typeof input === 'object' ? input : {};
    var mission = createVisitMission(value.profile);
    var visited = Array.isArray(value.visitedIds) ? value.visitedIds.filter(function (id) {
      return /^MIS-\d{3}$/.test(String(id));
    }) : [];
    var note = oneLine(value.note, '尚未记录；参观后补上一句真正想说的话。', 240);
    return [
      '# 误会博物馆参观回执',
      '',
      '- 参观者：' + mission.profile.name,
      '- 对话关系：' + mission.relationshipLabel + ' · ' + mission.personLabel,
      '- 我的视角：' + mission.perspectiveLabel,
      '- 希望做到：' + mission.goalLabel,
      '- 对话反馈：' + mission.feedbackLabel,
      '- 发生时刻：' + mission.profile.moment,
      '- 事件记录：' + mission.profile.eventLine,
      '- 推荐路线：' + mission.recommendedIds.join(' → '),
      '- 已阅藏品：' + (visited.length ? visited.join('、') : '尚未开始'),
      '',
      '## 这次选择',
      mission.choice,
      '',
      '## 可以先说',
      mission.nextSentence,
      '',
      '## 我的记录',
      note,
      '',
      '## 期待结果',
      mission.outcome,
      '',
      '## 下次复盘',
      mission.reviewPrompt,
      ''
    ].join('\n');
  }

  function buildReconciliationArchive(input) {
    var value = input && typeof input === 'object' ? input : {};
    var mission = createVisitMission(value.profile);
    var selected = mission.strategies.filter(function (strategy) { return strategy.id === value.candidateId; })[0] || mission.strategies[0];
    var visited = Array.isArray(value.visitedIds) ? value.visitedIds.filter(function (id) {
      return /^MIS-\d{3}$/.test(String(id));
    }) : [];
    var note = oneLine(value.note, '尚未记录真实回应；对话后再回来补充。', 240);
    var confirmedAt = oneLine(value.confirmedAt, '本次会话内已由使用者确认', 40);
    var rawHistory = Array.isArray(value.history) ? value.history.slice(-8) : [];
    var decisions = rawHistory.map(function (entry, index) {
      var entryValue = entry && typeof entry === 'object' ? entry : {};
      var entryMission = createVisitMission(entryValue.profile);
      var entryCandidate = entryMission.strategies.filter(function (strategy) { return strategy.id === entryValue.candidateId; })[0] || entryMission.strategies[0];
      return {
        version: index + 1,
        mission: entryMission,
        candidate: entryCandidate,
        confirmedAt: oneLine(entryValue.confirmedAt, '已确认', 40)
      };
    });
    if (!decisions.length || decisions[decisions.length - 1].candidate.id !== selected.id || JSON.stringify(decisions[decisions.length - 1].mission.profile) !== JSON.stringify(mission.profile)) {
      decisions.push({ version: decisions.length + 1, mission: mission, candidate: selected, confirmedAt: confirmedAt });
    }
    var historyLines = [];
    decisions.forEach(function (decision, index) {
      historyLines.push('### V' + String(decision.version) + ' · ' + decision.candidate.label);
      historyLines.push('- 确认时间：' + decision.confirmedAt);
      historyLines.push('- 真实回应：' + decision.mission.feedbackLabel);
      historyLines.push('- 已确认方案：' + decision.candidate.title);
      historyLines.push('- 下一句话：' + decision.candidate.sentence);
      historyLines.push('- 取舍：' + decision.candidate.tradeoff);
      if (index > 0) {
        var differences = diffMissions(decisions[index - 1].mission.profile, decision.mission.profile);
        if (decisions[index - 1].candidate.id !== decision.candidate.id) differences.push('人工选择从“' + decisions[index - 1].candidate.label + '”改为“' + decision.candidate.label + '”');
        historyLines.push('- 相比 V' + String(index) + '：' + (differences.length ? differences.join('；') : '输入与方案没有结构性变化'));
      }
      historyLines.push('');
    });
    return [
      '# 误会博物馆｜沟通与和解档案',
      '',
      '## 事件底稿',
      '- 记录者：' + mission.profile.name,
      '- 关系：' + mission.relationshipLabel + ' · ' + mission.personLabel,
      '- 所在视角：' + mission.perspectiveLabel,
      '- 准备开口：' + mission.profile.moment,
      '- 当时发生：' + mission.profile.eventLine,
      '',
      '## 三种视角',
      '- 表达者：' + mission.perspectives.speaker,
      '- 接收者：' + mission.perspectives.listener,
      '- 共同确认：' + mission.perspectives.shared,
      '',
      '## 候选方案与人的确认',
      '- 已确认方案：' + selected.label + ' · ' + selected.title,
      '- 适用时刻：' + selected.fit,
      '- 需要承担的取舍：' + selected.tradeoff,
      '- 确认记录：' + confirmedAt,
      '',
      '## 准备说出的下一句',
      selected.sentence,
      '',
      '## 决策版本',
      historyLines.join('\n'),
      '## 参观依据',
      '- 推荐馆藏：' + mission.recommendedIds.join(' → '),
      '- 已阅馆藏：' + (visited.length ? visited.join('、') : '尚未开始'),
      '',
      '## 真实回应与下一轮',
      '- 本轮反馈：' + mission.feedbackLabel,
      '- 下一轮依据：' + mission.feedbackSummary,
      '- 我的记录：' + note,
      '- 复盘问题：' + mission.reviewPrompt,
      '',
      '> 这份档案记录的是一次沟通选择，不替任何一方诊断意图，也不宣布唯一正确解释。',
      ''
    ].join('\n');
  }

  var OUTER_QUOTES_RE = /^[\s“”"'‘’「」『』]+|[\s“”"'‘’「」『』]+$/g;

  function stripOuterQuotes(value, fallback) {
    var raw = typeof value === 'string' ? value.trim() : '';
    var cleaned = raw.replace(OUTER_QUOTES_RE, '').trim();
    if (!cleaned && typeof fallback === 'string') {
      cleaned = fallback.trim().replace(OUTER_QUOTES_RE, '').trim();
    }
    return cleaned;
  }

  function formatQuotedLine(value, fallback) {
    var cleaned = stripOuterQuotes(value, fallback);
    return cleaned ? '“' + cleaned + '”' : '';
  }

  var TONE_SHIFT_MODES = [
    { key: 'original', label: '原句状态', cueTag: '无附加语境' },
    { key: 'period', label: '收紧句号。', cueTag: '句号收束边界' },
    { key: 'soft', label: '放软尾音~', cueTag: '语气词缓冲' },
    { key: 'premise', label: '补一句前提', cueTag: '显式关系前提' }
  ];

  var DEFENSIVENESS_LABELS = {
    1: '低防御 · 清晰可接',
    2: '温和缓冲 · 易继续聊',
    3: '语义留白 · 依赖关系',
    4: '偏防御 · 容易多想',
    5: '高防御 · 像在结束对话'
  };

  var EXHIBIT_LAB_DATA = {
    'MIS-001': {
      id: 'MIS-001',
      number: '001',
      wing: '异乡生活展厅',
      shortLabel: '吃了吗？',
      titleLines: ['把一句“吃了吗？”，', '放回四束光里。'],
      lead: '一句高频率的日常问候，如何从饮食核查回到牵挂本身。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“吃了吗？”', copy: '三个字极短，几乎不带情绪修饰。在熟悉语境里它是顺口的招呼，到了字面阅读里却像一条需要准确作答的提问。', question: '如果对方只用“吃过了”回答，你会觉得对话完成了吗？' },
        { stage: '观察 02 · 字面', quote: 'Have you eaten?', copy: '直译准确传达了行为确认：你是否完成进食。但它把“惦记近况”和“怕你太累”全部留在了句子之外。', question: '当翻译只留下信息核对，哪些温度最先丢失？' },
        { stage: '观察 03 · 语境', quote: '饮食调查，还是关心？', copy: '对表达者来说，吃饭是衡量对方有没有照顾好自己的代词；对不同文化经验的接收者而言，反复追问晚饭却像隐私盘查。', question: '你记忆里有没有一句被误读成“查岗”的关心？' },
        { stage: '观察 04 · 下一句', quote: '“我不是查岗。\n我只是想知道，你今天有没有照顾好自己。”', copy: '把藏在问候里的动机摊开在桌面上，关心就不再依赖对方自行破译，也能给彼此留下轻松接话的入口。', question: '如果重说一次，你会怎样把“惦记”放进下一句里？' }
      ],
      tones: {
        original: { phrasing: '“吃了吗？”', reading: '字面像随口一问，关系熟络时是关心，陌生或跨文化里容易被当成饮食核对。', defensiveness: 3, cue: '高频日常寒暄自带隐性文化假设，接收者需自行补全意图。' },
        period: { phrasing: '“吃了吗。”', reading: '去掉问号的开放感后，更容易被听成带着催促或检查意味的确认。', defensiveness: 4, cue: '陈述式句号收紧了弹性，让关心显出管理与施压感。' },
        soft: { phrasing: '“吃了吗呀~ 今天忙不忙？”', reading: '语气词放软了盘问感，顺带把话题自然引向今天的状态。', defensiveness: 2, cue: '尾音与轻追问把焦点从“交差”转向“聊近况”。' },
        premise: { phrasing: '“刚看天黑了突然惦记你，吃了吗？要是正忙晚点回我也行。”', reading: '对方能一眼看见“惦记”而不是“查岗”，同时拿到随时回复的安全感。', defensiveness: 1, cue: '先说出动机再给退出选项，几乎消除了被审视的压力。' }
      }
    },
    'MIS-002': {
      id: 'MIS-002',
      number: '002',
      wing: '关系展厅',
      shortLabel: '你先忙吧',
      titleLines: ['把一句“你先忙吧”，', '放回四束光里。'],
      lead: '从原话出发，依次补上字面、语气与关系线索，看看理解怎样在前后文中慢慢变得清晰。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“你先忙吧。”', copy: '短短五个字，信息完整，语气却留了白。它可能是体谅，也可能藏着一点失落，还可能只是在温和地结束对话。', question: '如果暂时不看前后文，你会先听见哪一种情绪？' },
        { stage: '观察 02 · 字面', quote: 'Take your time.', copy: '直译清楚地传达了行动：你可以先去忙。但停顿、回复速度和此前的对话，还没有一起抵达。', question: '除了字面信息，你还会留意哪些细微信号？' },
        { stage: '观察 03 · 语境', quote: '体谅，还是失落？', copy: '同一句话回到不同关系里，会拥有不同重量。也许对方真的想留出空间，也许是在等待一句“怎么了”；答案需要由前后文慢慢照亮。', question: '哪些语气、时机和关系背景，会改变你的判断？' },
        { stage: '观察 04 · 下一句', quote: '“我忙完来找你。\n你是不是有点不开心？”', copy: '更好的下一句，不急着宣布自己猜对了。先回应字面，再轻轻确认感受，让体谅和关心都能被接住。', question: '你会补上哪一句，让彼此都更容易继续说下去？' }
      ],
      tones: {
        original: { phrasing: '“你先忙吧”', reading: '可能是真的体谅，也可能藏着一点被冷落后的退让，接收者很难确定要不要立刻追问。', defensiveness: 3, cue: '无标点短句留下双重解读：结束对话或等待挽留。' },
        period: { phrasing: '“你先忙吧。”', reading: '句号像轻轻合上门，对方极易读成“你已经失望了，而且不想再多说”。', defensiveness: 5, cue: '中文聊天里的句号常被感知为情绪降温与对话终止。' },
        soft: { phrasing: '“你先忙吧~ 忙完再找我”', reading: '保留了体谅，同时明确释放“我没生气、后面还想聊”的延续信号。', defensiveness: 2, cue: '波浪号与后续约定缓冲了失落猜测。' },
        premise: { phrasing: '“我知道你这会儿正赶事，你先忙吧；等你有空了，我有点想跟你聊聊刚才那件事。”', reading: '把体谅与期待分开说明，对方既能安心去忙，也知道回来后该接哪一句话。', defensiveness: 1, cue: '显式区分“当下节奏”与“待续需求”，不再靠沉默试探。' }
      }
    },
    'MIS-003': {
      id: 'MIS-003',
      number: '003',
      wing: '同好暗号展厅',
      shortLabel: 'ㅋㅋㅋ',
      titleLines: ['把一串“ㅋㅋㅋ”，', '放回四束光里。'],
      lead: '跨语言文字笑声的长度与节奏，怎样悄悄改写亲疏距离。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“ㅋㅋㅋ”', copy: '一串没有元音的韩文笑声辅音。对熟悉网聊的人来说它承载着细腻的温度差，对陌生人却只像一串重复符号。', question: '在你的聊天习惯里，同样是笑，长短会改变态度吗？' },
        { stage: '观察 02 · 字面', quote: 'Hahaha', copy: '翻译软件把“ㅋ”、“ㅋㅋ”和“ㅋㅋㅋㅋㅋㅋ”统统折算成同一种笑声，抹平了礼貌微笑与笑到拍桌之间的距离。', question: '如果只剩统一的译文，丢失的是信息还是情绪浓度？' },
        { stage: '观察 03 · 语境', quote: '礼貌接话，还是真心好笑？', copy: '在韩语网聊里，单个“ㅋ”可能显得敷衍甚至带刺，三四个“ㅋㅋㅋ”更像温和接球，一长串才是毫无防备的开心。', question: '你会因为对方的笑声突然变短，就开始反思自己说错了什么吗？' },
        { stage: '观察 04 · 下一句', quote: '“我看到你回了三个ㅋ，\n刚才那句是真戳中笑点，还是在礼貌接我呀？”', copy: '把对符号的猜测变成轻松透明的核对，既不显得玻璃心，也让两个人对齐彼此的文字习惯。', question: '如果对方不知道你的笑声暗号，你会怎么一句话解释给 TA？' }
      ],
      tones: {
        original: { phrasing: '“ㅋㅋㅋ”', reading: '熟悉语境的人会读出轻快笑意，不熟悉的人则难以分辨敷衍还是亲近。', defensiveness: 3, cue: '圈层与跨语种符号高度依赖共享默契。' },
        period: { phrasing: '“ㅋㅋ.”', reading: '极短笑声叠加句号，极易被误读成冷笑、无语或勉强敷衍。', defensiveness: 5, cue: '缩短重复次数并加句号，会迅速把笑意翻转为距离感。' },
        soft: { phrasing: '“ㅋㅋㅋㅋㅋ 太好笑了~”', reading: '拉长笑声并补上一句直观反应，情绪温度立刻变得毫无歧义。', defensiveness: 2, cue: '用具体反馈托住符号，减少对方的自我怀疑。' },
        premise: { phrasing: '“真的笑出声了ㅋㅋㅋ 刚才那个比喻太准，你当时怎么想到的？”', reading: '既保留同好暗号的亲切，又把夸赞与继续聊的入口说清楚。', defensiveness: 1, cue: '交代真实感受并抛回具体问题，彻底消除符号歧义。' }
      }
    },
    'MIS-004': {
      id: 'MIS-004',
      number: '004',
      wing: '网络语境展厅',
      shortLabel: '改天约',
      titleLines: ['把一句“改天约”，', '放回四束光里。'],
      lead: '没有日期的未来时，为什么既像约定，又像告别。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“改天约”', copy: '三个字听起来温和友善，却刻意省略了时间、地点与发起责任，让期待悬在半空。', question: '听见“改天约”时，你通常当成礼貌结尾，还是会留出空档？' },
        { stage: '观察 02 · 字面', quote: 'Another day.', copy: '字面承诺了“下一次一定会发生”，却没有给出任何可验证的行动锚点。', question: '什么时候一句礼貌话，会开始让人产生落空感？' },
        { stage: '观察 03 · 语境', quote: '待办邀请，还是温和散场？', copy: '在一部分社交文化里，“改天约”只是把告别说得不那么生硬；在另一部分人的经验里，说过的话就值得认真期待。', question: '对方没再提这件事时，你会觉得被敷衍，还是默认翻篇？' },
        { stage: '观察 04 · 下一句', quote: '“我是真想再见一次。\n下周六下午喝杯咖啡方便吗？不方便我们再顺延。”', copy: '给出一个具体时间，同时大方保留改期空间，让“改天”从客套落回可以共同决定的日历上。', question: '怎样说出一句既不催促、又能让人当真的邀请？' }
      ],
      tones: {
        original: { phrasing: '“改天约”', reading: '对方无法判断这是社交缓冲句，还是可以认真放进日程的邀请。', defensiveness: 3, cue: '缺少时间锚点，导致双方期待错位。' },
        period: { phrasing: '“改天约。”', reading: '干脆的句号让这句话听起来更像客套收尾，仿佛此刻已经画上句点。', defensiveness: 4, cue: '句号强化了“礼貌结束对话”的社交暗号。' },
        soft: { phrasing: '“改天约呀~ 下周看你哪天方便”', reading: '把悬空时间缩小到“下周”，友善度与诚意都明显提升。', defensiveness: 2, cue: '缩小时间窗口，让对方感到不是随口客套。' },
        premise: { phrasing: '“今天聊得很开心，真想再约一次；你下周六下午有空吗，没空我们再顺延。”', reading: '动机清晰、时间具体、拒绝无负担，邀请变得可以真正落地。', defensiveness: 1, cue: '具体时间 + 可顺延前提，把模糊客套转成可执行选项。' }
      }
    },
    'MIS-005': {
      id: 'MIS-005',
      number: '005',
      wing: '关系展厅',
      shortLabel: '随便',
      titleLines: ['把一句“随便”，', '放回四束光里。'],
      lead: '省略偏好看似配合，为什么常常让做决定的人更紧张。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“随便”', copy: '字面是全然开放的配合，但在亲密或协作里，它常常把决策成本和“怕挑错”的压力一次性转交给对方。', question: '当你说“随便”时，心里是不是其实排除了某几个选项？' },
        { stage: '观察 02 · 字面', quote: 'Anything is fine.', copy: '字面表达了零限制，却隐去了真实的疲劳度、口味边界或想被照顾一点的小期待。', question: '如果对方选了你最不想去的地方，你的第一反应会是什么？' },
        { stage: '观察 03 · 语境', quote: '配合对方，还是等待被猜中？', copy: '表达者可能只是不想显得挑剔，接收者却容易听成敷衍、兴致缺缺，或者背上“一定要选对”的隐形考题。', question: '是什么让你觉得直接说出偏好会显得麻烦别人？' },
        { stage: '观察 04 · 下一句', quote: '“我今天不太想吃太辣的，\n拉面或轻食里你更想选哪一个？”', copy: '先划出一条小边界，再给出两三个选项，既保留了配合度，也让对方卸下盲猜的重担。', question: '下次想说“随便”之前，你能先说出哪一个排除项？' }
      ],
      tones: {
        original: { phrasing: '“随便”', reading: '可能听成真不挑，也可能听成没兴致或不愿花心思一起决定。', defensiveness: 4, cue: '全开放答复把全部判断责任压到了接收者一侧。' },
        period: { phrasing: '“随便。”', reading: '像极了赌气或敷衍，对方往往不敢轻易拍板，反而陷入试探。', defensiveness: 5, cue: '短词配句号极易触发“对方是不是不开心了”的防御警报。' },
        soft: { phrasing: '“我都行呀~ 你想吃啥我跟着”', reading: '情绪明显放松，对方知道你没有不悦，但仍需独自从无限选项里挑选。', defensiveness: 2, cue: '语气词消除了赌气感，但尚未降低选择成本。' },
        premise: { phrasing: '“我这会儿有点选择困难，只要不太辣我都喜欢，你在面食和简餐里挑一个吧？”', reading: '解释了自己不想选的原因，又给出明确范围，合作感立刻拉满。', defensiveness: 1, cue: '说明状态 + 缩小范围，兼顾轻松感与可执行性。' }
      }
    },
    'MIS-006': {
      id: 'MIS-006',
      number: '006',
      wing: '关系展厅',
      shortLabel: '我没事',
      titleLines: ['把一句“我没事”，', '放回四束光里。'],
      lead: '字面关上了门，语气却留着缝，怎样关心才既不冷漠又不越界。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“我没事”', copy: '三个字像一面盾牌：它既可能是真的缓过来了，也可能是眼下还没力气解释，需要一点缓冲时间。', question: '听到“我没事”时，你是选择立刻相信，还是忍不住继续追问？' },
        { stage: '观察 02 · 字面', quote: 'I am fine.', copy: '字面声明了状态正常、无需介入，但表情、停顿和语速往往正在发出相反的信号。', question: '当字面与语气打架时，直接拆穿为什么常常让对方退得更远？' },
        { stage: '观察 03 · 语境', quote: '守护边界，还是沉默求助？', copy: '追问太紧会像强行撬开房门，彻底走开又可能让对方觉得孤单。真正的难点在于把主动权稳稳放回对方手里。', question: '你情绪低落时，更希望别人立刻分析，还是安静陪在旁边？' },
        { stage: '观察 04 · 下一句', quote: '“好，我不追问你。\n你需要独处一会儿，还是想让我安静陪着你？”', copy: '尊重字面的边界，同时点亮陪伴的选项——让对方不必用“崩溃”才能换取关心，也不必为了礼貌勉强倾诉。', question: '哪一句回应能同时表达“我在”和“你可以不说”？' }
      ],
      tones: {
        original: { phrasing: '“我没事”', reading: '对方夹在“怕打扰”和“怕显得不关心”之间，进退两难。', defensiveness: 4, cue: '字面否认情绪，但没有给出接下来希望对方做什么的指引。' },
        period: { phrasing: '“我没事。”', reading: '像一道坚硬的边界墙，接收者往往会感到被拒之门外甚至自我责备。', defensiveness: 5, cue: '收紧句号让“暂缓沟通”被读成“拒绝连接”。' },
        soft: { phrasing: '“我没事啦~ 缓一会儿就好”', reading: '透露了需要一点时间消化，同时安抚对方不必过度紧张。', defensiveness: 2, cue: '给出恢复预期，降低了对方的愧疚与焦虑。' },
        premise: { phrasing: '“我现在还有点累，暂时理不清怎么说；晚饭后我缓过来再和你细说，好吗？”', reading: '守住了当下的情绪边界，又给关系留出明确的回归时间点。', defensiveness: 1, cue: '坦承负荷 + 约定回访时间，边界与信任同时成立。' }
      }
    },
    'MIS-007': {
      id: 'MIS-007',
      number: '007',
      wing: '异乡生活展厅',
      shortLabel: '多穿点',
      titleLines: ['把一句“多穿点”，', '放回四束光里。'],
      lead: '当想念隔着时差和距离，为什么常常伪装成琐碎的生活叮嘱。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“多穿点”', copy: '极度日常的一句提醒，放在亲人跨城或跨国对话里，却常因为重复出现而被听成不信任或唠叨。', question: '上一次听见家里人叮嘱穿衣吃饭，你是觉得温暖，还是有一点烦？' },
        { stage: '观察 02 · 字面', quote: 'Wear more clothes.', copy: '字面只是一条关于气温与衣物的指令，听起来像把成年人当成不会照顾自己的小孩。', question: '为什么亲近的人往往更擅长提建议，而不擅长直接说“我想你”？' },
        { stage: '观察 03 · 语境', quote: '生活管束，还是无处安放的惦记？', copy: '隔着距离什么忙也帮不上时，查一眼对方城市的天气预报，是许多家人唯一能握在手里的参与感。', question: '如果把指令翻译成牵挂，这段对话的情绪会怎样变化？' },
        { stage: '观察 04 · 下一句', quote: '“知道你惦记我啦，\n今天穿了厚外套，你那边降温也要照顾好自己。”', copy: '既接住了字面的提醒，也悄悄点破背后没说出口的想念，让叮嘱变成双向的温度流动。', question: '你愿意怎样回应一句有点笨拙的关心？' }
      ],
      tones: {
        original: { phrasing: '“多穿点”', reading: '容易被正在忙或刚独立生活的人听成例行公事式的管束。', defensiveness: 3, cue: '祈使句结构天然带有长辈/指导口吻。' },
        period: { phrasing: '“多穿点。”', reading: '指令感进一步加重，仿佛在对对方的自理能力下结论。', defensiveness: 4, cue: '短祈使句配句号强化了“命令感”，遮蔽了温柔底色。' },
        soft: { phrasing: '“那边降温啦，出门记得多穿点呀~”', reading: '先摆出天气背景，再放软语气，叮嘱变得像轻声提醒。', defensiveness: 2, cue: '补上触发理由（降温）与语气词，弱化控制感。' },
        premise: { phrasing: '“刚刷到你那座城市下雪了，帮不上忙只能惦记着，出门记得套厚外套哦。”', reading: '对方直接看见了你的牵挂与无力感，防御瞬间化作感动。', defensiveness: 1, cue: '先暴露关心来源，指令就转化成了远距离拥抱。' }
      }
    },
    'MIS-008': {
      id: 'MIS-008',
      number: '008',
      wing: '异乡生活展厅',
      shortLabel: '有空来玩',
      titleLines: ['把一句“有空来玩”，', '放回四束光里。'],
      lead: '不同社交礼仪里的客气与真心，怎样避免“当真”的尴尬。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“有空来玩”', copy: '门口道别时最常出现的一句话。它自带温暖的善意，却没有标明这是礼节句还是行动邀请。', question: '别人对你说“有空来玩”时，你会真的主动敲定时间吗？' },
        { stage: '观察 02 · 字面', quote: 'Come over anytime.', copy: '字面像一张随时生效的通行证，却省略了“需不需要提前约”“是不是真方便招待”的隐性礼仪。', question: '跨地区或跨文化交往里，字面当真为什么有时会带来微妙压力？' },
        { stage: '观察 03 · 语境', quote: '礼貌告别，还是期待再聚？', copy: '把好感留在门廊上是一种善意，怕贸然打扰也是一种体谅。误会往往发生在一方以为对方冷淡，另一方其实一直在等明确时间。', question: '怎样优雅地试探一句邀约是客气还是真心？' },
        { stage: '观察 04 · 下一句', quote: '“我是认真想请你来坐坐。\n下周末有空的话告诉我一声，我提前备茶。”', copy: '用“认真邀请 + 提前沟通”的节奏把社交脚本说透明，双方都不必在客气和打扰之间左右猜测。', question: '如果你是收到这句话的人，会怎样轻轻确认一次？' }
      ],
      tones: {
        original: { phrasing: '“有空来玩”', reading: '友善但边界模糊，接收者很难判断该礼貌笑纳还是认真约时间。', defensiveness: 3, cue: '礼节套话与真实邀约共享完全相同的字面外壳。' },
        period: { phrasing: '“有空来玩。”', reading: '语气偏平淡，往往会被直接归类为标准送客寒暄。', defensiveness: 4, cue: '平直句号消解了邀请的热情，让对方不敢当真。' },
        soft: { phrasing: '“有空来玩呀~ 随时提前说一声就行”', reading: '热情度更明显，同时悄悄给出了“提前说一声”的社交边界。', defensiveness: 2, cue: '自然带出拜访规则，既欢迎又不失控。' },
        premise: { phrasing: '“不是客气话哦，我家刚收拾好客厅；你下周末方便的话过来喝茶？”', reading: '主动拆掉“客套怀疑”，让善意变成双方都能安心回应的具体安排。', defensiveness: 1, cue: '直接排除客套解读 + 给出具体场景与时段。' }
      }
    },
    'MIS-009': {
      id: 'MIS-009',
      number: '009',
      wing: '同好暗号展厅',
      shortLabel: '入坑',
      titleLines: ['把一句“入坑”，', '放回四束光里。'],
      lead: '圈层词自带的归属感，如何不变成把圈外人挡在门外的暗语。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“入坑”', copy: '两个字在兴趣社群里充满兴奋与归属感，但离开社群语境，第一个浮现的意象却是陷阱或麻烦。', question: '你有没有用过某个圈内词，把兴致勃勃的分享说得让对方一头雾水？' },
        { stage: '观察 02 · 字面', quote: 'Fall into a pit.', copy: '直译保留了“掉进去很难出来”的动作隐喻，却丢掉了“沉迷其中且乐在其中”的反话幽默。', question: '为什么很多高浓度热爱，反而喜欢用带点自嘲的词来表达？' },
        { stage: '观察 03 · 语境', quote: '陷入麻烦，还是找到同好？', copy: '同好之间一秒心领神会，圈外亲友却可能误以为你在抱怨被套路或花冤枉钱，甚至本能地替你担心。', question: '当你想分享热爱时，需要多补哪半句翻译给不在同一个圈子的人？' },
        { stage: '观察 04 · 下一句', quote: '“哈哈不是掉陷阱——\n是我彻底迷上这部作品，终于找到同好了！”', copy: '花五秒替自己的热爱做个温柔转译，就能把原本排他的黑话变成邀请对方一起欣赏的入口。', question: '你会怎样向不了解你爱好的人介绍一次“入坑”体验？' }
      ],
      tones: {
        original: { phrasing: '“入坑”', reading: '圈内人秒懂你的兴奋，圈外人或长辈容易听成踩雷、花冤枉钱或遇到麻烦。', defensiveness: 3, cue: '强社群缩写词在跨圈传播时容易触发字面警觉。' },
        period: { phrasing: '“入坑了。”', reading: '缺少喜悦语调时，听起来甚至带点无奈或后悔。', defensiveness: 4, cue: '平直陈述叠加负面隐喻词，放大了“出事了”的误读。' },
        soft: { phrasing: '“彻底入坑啦~ 这部剧太上头了”', reading: '通过语尾和具体对象点明开心情绪，圈外人也能猜出八成是喜欢。', defensiveness: 2, cue: '补上情绪词与对象，立刻扭转字面的负面联想。' },
        premise: { phrasing: '“用圈内话说就是我正式‘入坑’了——迷上了这部作品，特别想安利给你看看。”', reading: '既保留个人表达的趣味，又替对方架起理解桥梁，完全没有被排斥感。', defensiveness: 1, cue: '主动提供同声传译，把黑话变成共享语言。' }
      }
    },
    'MIS-010': {
      id: 'MIS-010',
      number: '010',
      wing: '同好暗号展厅',
      shortLabel: '我担杀疯了',
      titleLines: ['把一句“我担杀疯了”，', '放回四束光里。'],
      lead: '听起来像冲突的夸张赞美，脱离语境后为何先显露危险字面。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“我担杀疯了”', copy: '五个字里叠了两层圈层缩略与夸张修辞：在粉丝文化里是顶级赞叹，在字面世界里却像一场失控事件。', question: '如果这句话被直接翻译给不了解圈层语境的人，对方第一秒会想到什么？' },
        { stage: '观察 02 · 字面', quote: 'My bias is killing wildly.', copy: '每个字都按字面抵达时，原本的热烈喝彩瞬间变成令人紧张的暴力描述。', question: '夸张修辞离开共享语境后，为什么最容易引发跨代际或跨文化错愕？' },
        { stage: '观察 03 · 语境', quote: '字面危险，实为高浓度夸赞', copy: '“担”是心中最支持的创作者或艺人，“杀疯了”借自竞技场里的所向披靡，用来形容表现惊艳到无可挑剔。', question: '热情越浓的时候，我们是不是越容易忘记对方手里没有同一本词典？' },
        { stage: '观察 04 · 下一句', quote: '“哈哈这是粉丝夸人的黑话——\n我喜欢的歌手今晚舞台表现太炸裂了！”', copy: '笑着补上真实所指，既不浇灭自己的兴奋，也让对方能够放心地共享你的快乐。', question: '你所在的兴趣圈里，还有哪句夸奖最容易吓到外行？' }
      ],
      tones: {
        original: { phrasing: '“我担杀疯了”', reading: '圈内瞬间共鸣，圈外人或机器翻译则会先被“杀疯”的字面惊到。', defensiveness: 4, cue: '双层黑话 + 极端动词，脱离语境会产生强烈冲击。' },
        period: { phrasing: '“我担杀疯了。”', reading: '去掉欢呼感后，字面突兀感更重，容易引发困惑或警惕。', defensiveness: 5, cue: '严肃句号与夸张动词碰撞，丢失了玩梗与喝彩线索。' },
        soft: { phrasing: '“我担今晚舞台杀疯了~ 强到离谱！”', reading: '补入“今晚舞台”与“强”，对方马上能定位到精彩演出而不是危险事件。', defensiveness: 2, cue: '嵌入场景词（舞台）与正向评价词，大幅降低错愕。' },
        premise: { phrasing: '“借用一句粉丝夸人的黑话：我喜欢的演员今晚这场戏演得太绝了，彻底惊艳全场。”', reading: '先标明修辞性质再分享激动，跨圈聊天也能顺畅接住这份热情。', defensiveness: 1, cue: '标注黑话语境并给出直白等价表达，实现无障碍共鸣。' }
      }
    },
    'MIS-011': {
      id: 'MIS-011',
      number: '011',
      wing: '网络语境展厅',
      shortLabel: '收到',
      titleLines: ['把一句“收到”，', '放回四束光里。'],
      lead: '在协作里高效可靠的确认词，为什么一跨进亲密对话就显得遥远。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“收到”', copy: '两个字干净利落、零歧义。但在对方刚发完一大段心事或认真分享之后，它却可能像一枚冷冰冰的公文印章。', question: '你收到“收到”时，什么时候觉得安心，什么时候觉得被推开了？' },
        { stage: '观察 02 · 字面', quote: 'Received.', copy: '信息通道确实闭环了：我看见了。但关系通道仍停在半空：你在乎吗？你赞同吗？你还想聊吗？', question: '效率优先的措辞，会在哪些时刻意外伤害关系的亲近感？' },
        { stage: '观察 03 · 语境', quote: '可靠高效，还是公事公办？', copy: '说话人可能正赶着开会、习惯先确认免得漏掉；听话人却只看见两字回复，下意识以为自己打扰了对方。', question: '工作语言被顺手带进生活聊天时，怎样避免显得冷漠？' },
        { stage: '观察 04 · 下一句', quote: '“收到啦，我刚好在开会回得急，\n散会后仔细看再回你。”', copy: '留住“已接收”的确定感，再多花五个字交代当下节奏，效率与温度就不必二选一。', question: '当你很忙又不想显得冷淡时，最趁手的一句快捷回复是什么？' }
      ],
      tones: {
        original: { phrasing: '“收到”', reading: '工作群里代表靠谱高效，放到朋友或伴侣对话里容易显得疏离或敷衍。', defensiveness: 4, cue: '职场确认词自带去情绪化与公事感。' },
        period: { phrasing: '“收到。”', reading: '像公文签收完毕，对方很可能不敢再往下发第二条消息。', defensiveness: 5, cue: '极短指令确认 + 句号，释放强烈的“到此为止”信号。' },
        soft: { phrasing: '“收到啦~ 辛苦你整理！”', reading: '既确认收到又带出感谢，马上找回了人与人之间的对话温度。', defensiveness: 2, cue: '语气助词 + 一句轻致谢，迅速融化公文感。' },
        premise: { phrasing: '“收到，刚好在赶一个会只能简短回一句；散会后我马上细看再回你。”', reading: '交代了忙碌背景与后续回应时间，对方既放心又感到被尊重。', defensiveness: 1, cue: '说明简短回复的外部原因，防止对方归因到关系降温。' }
      }
    },
    'MIS-012': {
      id: 'MIS-012',
      number: '012',
      wing: '网络语境展厅',
      shortLabel: '哈哈',
      titleLines: ['把一句“哈哈”，', '放回四束光里。'],
      lead: '字数、标点与聊天平台，怎样把同一个汉字调出完全不同的温度。',
      steps: [
        { stage: '观察 01 · 原话', quote: '“哈哈 / 哈哈哈哈哈”', copy: '同样是笑声，两个字常被疑心是礼貌收场，一长串才像真的笑出声；甚至多一个句号都能改变整段空气。', question: '在你的聊天默契里，几个“哈”才代表对方真的觉得好笑？' },
        { stage: '观察 02 · 字面', quote: 'Ha-ha / Hahahahaha', copy: '字面都只是笑声拟声词，但文字世界里没有眉眼和声调，于是字符长度被迫承担了情绪量尺的角色。', question: '我们是不是常常把别人的打字习惯，误读成了对自己的态度变化？' },
        { stage: '观察 03 · 语境', quote: '省字习惯，还是礼貌敷衍？', copy: '有人天生打字简洁，“哈哈”已是真诚回应；有人习惯用长串表情包，于是看见两字回复就忍不住多想。', question: '如果两个人的“笑声通胀率”不同，误会会从哪一刻开始？' },
        { stage: '观察 04 · 下一句', quote: '“我平时打字偏短，\n刚才那两个‘哈哈’是真的被你逗笑了！”', copy: '与其反复数对方打了几个字，不如偶尔坦白自己的打字节奏，把暗自揣测变成彼此了解的小细节。', question: '你有没有一个总被别人误解的打字或标点习惯？' }
      ],
      tones: {
        original: { phrasing: '“哈哈”', reading: '熟悉你省字习惯的人不以为意，敏感时刻却容易被听成客气或冷场。', defensiveness: 3, cue: '双字笑声在当代网聊中常陷入“笑声通胀”歧义。' },
        period: { phrasing: '“哈哈。”', reading: '笑声配句号常被解读为“笑不出来”“有点讽刺”或“话题到此结束”。', defensiveness: 5, cue: '句号直接截断了笑声的延展感，产生强烈冷感反差。' },
        soft: { phrasing: '“哈哈哈哈哈这也太真实了~”', reading: '拉长节奏并跟上一句共鸣，笑意清晰自然、毫无距离感。', defensiveness: 2, cue: '长度叠加具体共鸣句，释放明确的正向接球信号。' },
        premise: { phrasing: '“我平时打字比较省字，回‘哈哈’不是敷衍，是真的觉得你讲的这段特别好笑。”', reading: '把个人打字习惯说透，之后再发简短回复也不易被误会。', defensiveness: 1, cue: '一次性校准双方沟通习惯，建立长期低防御默契。' }
      }
    }
  };

  function getExhibitLabModel(exhibitId) {
    var key = typeof exhibitId === 'string' && Object.prototype.hasOwnProperty.call(EXHIBIT_LAB_DATA, exhibitId) ? exhibitId : 'MIS-002';
    var entry = EXHIBIT_LAB_DATA[key];
    return {
      id: entry.id,
      number: entry.number,
      wing: entry.wing,
      shortLabel: entry.shortLabel,
      titleLines: entry.titleLines.slice(),
      lead: entry.lead,
      steps: entry.steps.map(function (step) {
        return { stage: step.stage, quote: step.quote, copy: step.copy, question: step.question };
      }),
      modes: TONE_SHIFT_MODES.slice()
    };
  }

  function analyzeToneShift(exhibitId, modeKey) {
    var key = typeof exhibitId === 'string' && Object.prototype.hasOwnProperty.call(EXHIBIT_LAB_DATA, exhibitId) ? exhibitId : 'MIS-002';
    var entry = EXHIBIT_LAB_DATA[key];
    var validMode = TONE_SHIFT_MODES.filter(function (item) { return item.key === modeKey; })[0] || TONE_SHIFT_MODES[0];
    var tone = entry.tones[validMode.key] || entry.tones.original;
    var level = Math.max(1, Math.min(5, Number(tone.defensiveness) || 3));
    return {
      exhibitId: entry.id,
      modeKey: validMode.key,
      label: validMode.label,
      cueTag: validMode.cueTag,
      phrasing: tone.phrasing,
      receiverReading: tone.reading,
      defensivenessLevel: level,
      defensivenessLabel: DEFENSIVENESS_LABELS[level] || DEFENSIVENESS_LABELS[3],
      pragmaticCue: tone.cue
    };
  }

  function buildDecisionDeltaSummary(previousDecision, nextProfile, nextCandidateId, nextVersionNumber) {
    if (!previousDecision || typeof previousDecision !== 'object') return null;
    var prevMission = createVisitMission(previousDecision.profile);
    var nextMission = createVisitMission(nextProfile);
    var prevStrategy = prevMission.strategies.filter(function (s) { return s.id === previousDecision.candidateId; })[0] || prevMission.strategies[0];
    var nextStrategy = nextMission.strategies.filter(function (s) { return s.id === nextCandidateId; })[0] || nextMission.strategies[0];
    var changes = diffMissions(previousDecision.profile, nextMission.profile);
    var strategyChanged = prevStrategy.id !== nextStrategy.id;
    if (strategyChanged) {
      changes.push('策略路径从“' + prevStrategy.label + '”切换为“' + nextStrategy.label + '”');
    }
    var fromVer = Number(previousDecision.version) || 1;
    var toVer = Number(nextVersionNumber) || (fromVer + 1);
    return {
      fromVersion: 'V' + String(fromVer),
      toVersion: 'V' + String(toVer),
      strategyChanged: strategyChanged,
      fromStrategy: { id: prevStrategy.id, label: prevStrategy.label, title: prevStrategy.title, sentence: prevStrategy.sentence, tradeoff: prevStrategy.tradeoff },
      toStrategy: { id: nextStrategy.id, label: nextStrategy.label, title: nextStrategy.title, sentence: nextStrategy.sentence, tradeoff: nextStrategy.tradeoff },
      routeChanged: !sameList(prevMission.recommendedIds, nextMission.recommendedIds),
      fromRoute: prevMission.recommendedIds.slice(),
      toRoute: nextMission.recommendedIds.slice(),
      sentenceChanged: prevStrategy.sentence !== nextStrategy.sentence,
      feedbackChanged: prevMission.feedbackLabel !== nextMission.feedbackLabel,
      fromFeedback: prevMission.feedbackLabel,
      toFeedback: nextMission.feedbackLabel,
      needsReconfirmation: strategyChanged || changes.length > 0,
      changes: changes
    };
  }

  return {
    DEFAULT_PROFILE: DEFAULT_PROFILE,
    RELATIONSHIPS: RELATIONSHIPS,
    PERSPECTIVES: PERSPECTIVES,
    GOALS: GOALS,
    FEEDBACKS: FEEDBACKS,
    STRATEGIES: STRATEGIES,
    TONE_SHIFT_MODES: TONE_SHIFT_MODES,
    EXHIBIT_LAB_DATA: EXHIBIT_LAB_DATA,
    stripOuterQuotes: stripOuterQuotes,
    formatQuotedLine: formatQuotedLine,
    getExhibitLabModel: getExhibitLabModel,
    analyzeToneShift: analyzeToneShift,
    buildDecisionDeltaSummary: buildDecisionDeltaSummary,
    normalizeProfile: normalizeProfile,
    createVisitMission: createVisitMission,
    diffMissions: diffMissions,
    buildVisitReceipt: buildVisitReceipt,
    buildReconciliationArchive: buildReconciliationArchive
  };
}));
