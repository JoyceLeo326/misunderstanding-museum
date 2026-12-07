(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.MuseumVisuals = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var provenance = '编辑插画 · 人物与场景均为虚构复合';

  var EXHIBIT_VISUALS = {
    'MIS-001': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-001-misread.webp',
        alt: '餐桌旁，一位来访者把“吃了吗”理解成需要精确回答的饮食询问，另一人想表达的关心停在两人之间。',
        caption: '字面回答得很完整，关心却没有被听见。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-001-context.webp',
        alt: '两个人在餐桌旁放松交谈，把关于晚饭的询问补充成对彼此近况与照顾的关心。',
        caption: '补上“我在惦记你”，一句问饭有了关系里的温度。'
      }
    },
    'MIS-002': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-002-misread.webp',
        alt: '忙碌工作场景里，一人把“你先忙吧”理解成对话已经结束，另一人的失落没有被看见。',
        caption: '体谅和失落同时存在，句号只留下了其中一种。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-002-context.webp',
        alt: '工作结束后，两个人重新面对面确认感受与时间，让被中断的对话有了继续发生的位置。',
        caption: '不是猜出情绪，而是留出一句可以回答的问题。'
      }
    },
    'MIS-003': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-003-misread.webp',
        alt: '两位朋友隔着手机观察不同长度的韩文笑声，一人感到亲近，另一人不确定那是真笑还是礼貌。',
        caption: '同样是笑，长度、关系和前后文让温度变得不同。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-003-context.webp',
        alt: '两位朋友并肩比较聊天语境并真诚笑起来，抽象的笑声符号在两人之间连成共同节奏。',
        caption: '把笑声放回关系里，符号才重新成为真实反应。'
      }
    },
    'MIS-004': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-004-misread.webp',
        alt: '告别场景里，一人把“改天约”当作确定邀请，另一人只是礼貌收尾，悬空的日历让期待没有落点。',
        caption: '一句未来时，因为没有日期而通向两种完全不同的期待。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-004-context.webp',
        alt: '两个人当面确认下一次见面的具体时间与地点，把模糊邀请变成双方都能选择的约定。',
        caption: '具体日期不是扫兴，而是让邀请真正可以抵达。'
      }
    },
    'MIS-005': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-005-misread.webp',
        alt: '餐厅菜单前，一人说“随便”后等待被理解，另一人面对很多选项无从判断，两人的偏好都没有说清。',
        caption: '“都可以”省略了偏好，也把选择压力留给了对方。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-005-context.webp',
        alt: '餐桌旁，短发女策展人与卷发男设计师分别指出两个菜品并共同确认选择，眼神和手势都很放松。',
        caption: '缩小选项、说出倾向，协调就不再靠猜。'
      }
    },
    'MIS-006': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-006-misread.webp',
        alt: '夜晚客厅里，一人说“我没事”并转开身体，另一人不知道应该靠近还是离开，关心停在边界之外。',
        caption: '字面说没有问题，关系却仍在等待一个不越界的选择。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-006-context.webp',
        alt: '安静客厅里，两人隔着舒适距离坐下，一人用开放手势提供独处或陪伴的选择，另一人示意他留下。',
        caption: '先问“需要空间还是陪伴”，关心和边界可以同时成立。'
      }
    },
    'MIS-007': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-007-misread.webp',
        alt: '雪天窗边，留学生把家人反复提醒“多穿点”听成管理与唠叨，手机和围巾之间显得疏远。',
        caption: '生活提醒太具体，远距离的想念反而被藏了起来。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-007-context.webp',
        alt: '雪天窗边，长发留学生在视频通话中围好酒红色围巾并分享窗外风景，神情温暖地回应家人的惦记。',
        caption: '看见提醒背后的无力与关心，距离有了可以回应的形状。'
      }
    },
    'MIS-008': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-008-misread.webp',
        alt: '楼道告别时，一句“有空来玩”在两人之间化成许多没有日期的门，一人认真等待，另一人已经转身。',
        caption: '友善可能是邀请，也可能只是告别；字面没有给出判断依据。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-008-context.webp',
        alt: '长发留学生带着礼物按约来到年长邻居家，门内已经准备好茶和座椅，双方以眼神明确欢迎。',
        caption: '确认一次具体来访，让客气话成为真实的相遇。'
      }
    },
    'MIS-009': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-009-misread.webp',
        alt: '同好展厅里，蓝色针织背心的女孩兴奋看着收藏品，芥末色毛衣的访客却被“入坑”的字面坑洞意象吓到。',
        caption: '圈内人看见兴趣入口，圈外人先听见了危险。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-009-context.webp',
        alt: '两位访客一起走进收藏展厅，交换卡片并讨论展品，打开的门框把加入兴趣社群表现成共同探索。',
        caption: '所谓“入坑”，是从喜欢一件作品开始找到同伴。'
      }
    },
    'MIS-010': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-010-misread.webp',
        alt: '精彩演出现场，女孩激动欢呼，身旁访客却被一句听起来像暴力的圈内夸赞和红色抽象碎片惊到。',
        caption: '高浓度赞美离开圈层语境，会先显露出危险的字面。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-010-context.webp',
        alt: '演出结束后的剧场前，两位朋友拿着节目册模仿精彩动作并一起大笑，理解这句话是在赞美表现。',
        caption: '把夸张放回表演与共同兴趣里，危险字面重新变成赞叹。'
      }
    },
    'MIS-011': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-011-misread.webp',
        alt: '女策展人在繁忙档案室发出简短确认，男设计师看着手机感到疏远，一枚巨大的印章阴影像墙一样隔开两人。',
        caption: '在工作里高效的“收到”，到了亲密对话里可能显得过于完整。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-011-context.webp',
        alt: '博物馆庭院里，女策展人用语音与茶补充温度，并递出明确交接卡；男设计师当面确认她的回复习惯。',
        caption: '说明自己的沟通节奏，再补一个可见的温度信号。'
      }
    },
    'MIS-012': {
      misread: {
        phase: 'misread',
        asset: 'assets/story/mis-012-misread.webp',
        alt: '博物馆长椅两端，两位朋友观察长短不同的抽象笑声墨迹，不确定那是礼貌回应还是真正开心。',
        caption: '没有关系与时机，笑声长度只剩一组难以判读的信号。'
      },
      context: {
        phase: 'context',
        asset: 'assets/story/mis-012-context.webp',
        alt: '两位朋友并肩在长纸上标注笑声节奏并真诚大笑，背后两道墨色轨迹汇合成可以穿过的通道。',
        caption: '一起说明什么时候会这样笑，符号就变成两个人共享的节奏。'
      }
    }
  };

  Object.keys(EXHIBIT_VISUALS).forEach(function (id) {
    EXHIBIT_VISUALS[id].misread.provenance = provenance;
    EXHIBIT_VISUALS[id].context.provenance = provenance;
  });

  function getExhibitVisual(id, phase) {
    var pair = EXHIBIT_VISUALS[id] || EXHIBIT_VISUALS['MIS-001'];
    return phase === 'context' ? pair.context : pair.misread;
  }

  var OUTER_QUOTES_RE = /^[\s“”"'‘’「」『』]+|[\s“”"'‘’「」『』]+$/g;

  function cleanPlaqueText(value, fallback, maxLength) {
    var raw = typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
    var text = raw || (typeof fallback === 'string' ? fallback : '');
    return maxLength ? text.slice(0, maxLength) : text;
  }

  function cleanPlaqueQuote(value, fallback) {
    var raw = typeof value === 'string' ? value.trim() : '';
    var stripped = raw.replace(OUTER_QUOTES_RE, '').trim();
    if (!stripped && typeof fallback === 'string') {
      stripped = fallback.trim().replace(OUTER_QUOTES_RE, '').trim();
    }
    return stripped || '把那句话写在这里';
  }

  function buildPlaquePosterSpec(input) {
    var data = input && typeof input === 'object' ? input : {};
    var cleanedOriginal = cleanPlaqueQuote(data.original, '把那句话写在这里');
    var badge = cleanPlaqueText(data.accession, 'MIS-NEW', 16).toUpperCase();
    var wing = cleanPlaqueText(data.wing, '关系展厅', 20);
    return {
      width: 1080,
      height: 1350,
      gridStep: 45,
      palette: {
        paper: '#FAF5ED',
        ink: '#420F1B',
        inkSoft: '#6D2B3D',
        body: '#281F21',
        muted: '#74686A',
        brass: '#A8753D',
        line: '#DDD0C7',
        highlightBg: '#F3E6E3',
        grid: 'rgba(66, 15, 27, 0.045)'
      },
      badge: badge,
      wing: wing,
      seriesLabel: 'ONLINE EXHIBITION · S01',
      cleanedOriginal: cleanedOriginal,
      quotedOriginal: '“' + cleanedOriginal + '”',
      sections: [
        {
          code: '01',
          label: '我真正想表达 · INTENDED MEANING',
          body: cleanPlaqueText(data.meaning, '真正想说的话，会出现在这里。', 140),
          highlighted: false
        },
        {
          code: '02',
          label: '对方当时听成 · LITERAL MISREAD',
          body: cleanPlaqueText(data.misread, '另一种理解，会出现在这里。', 140),
          highlighted: false
        },
        {
          code: '03',
          label: '后来补上的下一句 · NEXT SENTENCE',
          body: cleanPlaqueText(data.resolution, '先回应字面，再补上还没说出口的语境。', 160),
          highlighted: true
        }
      ],
      sealText: '误',
      footerTagline: '每个字都懂了，不代表已经理解。',
      brandTitle: '误会博物馆 · 语言可以被翻译，关系需要被理解'
    };
  }

  function wrapCanvasText(ctx, text, maxWidth, maxLines) {
    var chars = Array.from(String(text || ''));
    var lines = [];
    var current = '';
    for (var i = 0; i < chars.length; i += 1) {
      var ch = chars[i];
      if (ch === '\n') {
        lines.push(current);
        current = '';
        if (maxLines && lines.length >= maxLines) return lines;
        continue;
      }
      var candidate = current + ch;
      if (current && ctx.measureText(candidate).width > maxWidth) {
        lines.push(current);
        current = ch;
        if (maxLines && lines.length >= maxLines) {
          var last = lines[maxLines - 1];
          lines[maxLines - 1] = last.length > 1 ? last.slice(0, -1) + '…' : last;
          return lines;
        }
      } else {
        current = candidate;
      }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [''];
  }

  function renderPlaqueToCanvas(canvas, input) {
    var spec = buildPlaquePosterSpec(input);
    if (!canvas || typeof canvas.getContext !== 'function') return spec;
    canvas.width = spec.width;
    canvas.height = spec.height;
    var ctx = canvas.getContext('2d');
    if (!ctx) return spec;

    var p = spec.palette;
    var serifFont = '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", Georgia, serif';
    var sansFont = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
    var monoFont = '"SFMono-Regular", "Consolas", "Courier New", monospace';

    ctx.fillStyle = p.paper;
    ctx.fillRect(0, 0, spec.width, spec.height);

    ctx.strokeStyle = p.grid;
    ctx.lineWidth = 1;
    for (var gx = spec.gridStep; gx < spec.width; gx += spec.gridStep) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, spec.height);
      ctx.stroke();
    }
    for (var gy = spec.gridStep; gy < spec.height; gy += spec.gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(spec.width, gy);
      ctx.stroke();
    }

    ctx.strokeStyle = p.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, spec.width - 48, spec.height - 48);
    ctx.strokeStyle = p.line;
    ctx.lineWidth = 1;
    ctx.strokeRect(34, 34, spec.width - 68, spec.height - 68);

    ctx.fillStyle = p.ink;
    ctx.fillRect(34, 34, 92, spec.height - 68);
    ctx.fillStyle = p.brass;
    ctx.fillRect(126, 34, 3, spec.height - 68);

    ctx.save();
    ctx.translate(80, spec.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = p.paper;
    ctx.font = '700 20px ' + monoFont;
    ctx.fillText(spec.badge + '   ·   ' + spec.wing + '   ·   MISUNDERSTANDING MUSEUM', 0, 0);
    ctx.restore();

    var left = 176;
    var contentW = 824;

    ctx.fillStyle = p.ink;
    ctx.fillRect(left, 76, 160, 44);
    ctx.fillStyle = p.paper;
    ctx.font = '700 19px ' + monoFont;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(spec.badge, left + 80, 99);

    ctx.textAlign = 'left';
    ctx.fillStyle = p.inkSoft;
    ctx.font = '700 22px ' + sansFont;
    ctx.fillText(spec.wing, left + 180, 99);

    ctx.textAlign = 'right';
    ctx.fillStyle = p.brass;
    ctx.font = '700 17px ' + monoFont;
    ctx.fillText(spec.seriesLabel, left + contentW, 99);

    ctx.strokeStyle = p.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, 144);
    ctx.lineTo(left + contentW, 144);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = p.brass;
    ctx.font = '700 18px ' + monoFont;
    ctx.fillText('当时的原话 · ORIGINAL UTTERANCE', left, 184);

    var quoteLen = Array.from(spec.quotedOriginal).length;
    var quoteSize = quoteLen <= 11 ? 62 : (quoteLen <= 20 ? 50 : 42);
    ctx.fillStyle = p.ink;
    ctx.font = '900 ' + String(quoteSize) + 'px ' + serifFont;
    var quoteLines = wrapCanvasText(ctx, spec.quotedOriginal, contentW, 3);
    var quoteY = 228;
    var quoteLineH = Math.round(quoteSize * 1.36);
    quoteLines.forEach(function (line, idx) {
      ctx.fillText(line, left, quoteY + idx * quoteLineH);
    });

    var dividerY = Math.min(486, quoteY + quoteLines.length * quoteLineH + 40);
    var centerX = left + contentW / 2;
    ctx.strokeStyle = p.brass;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(left, dividerY);
    ctx.lineTo(centerX - 38, dividerY);
    ctx.moveTo(centerX + 38, dividerY);
    ctx.lineTo(left + contentW, dividerY);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(centerX, dividerY, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = p.brass;
    ctx.font = '900 22px ' + serifFont;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('译', centerX, dividerY + 1);

    var cursorY = dividerY + 54;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    spec.sections.forEach(function (section) {
      if (!section.highlighted) {
        ctx.fillStyle = p.brass;
        ctx.font = '700 18px ' + monoFont;
        ctx.fillText(section.code + ' · ' + section.label, left, cursorY);
        cursorY += 36;
        ctx.fillStyle = p.body;
        ctx.font = '600 26px ' + sansFont;
        var lines = wrapCanvasText(ctx, section.body, contentW, 3);
        lines.forEach(function (line) {
          ctx.fillText(line, left, cursorY);
          cursorY += 40;
        });
        cursorY += 18;
        ctx.strokeStyle = p.line;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(left, cursorY);
        ctx.lineTo(left + contentW, cursorY);
        ctx.stroke();
        cursorY += 28;
      } else {
        ctx.font = '900 27px ' + serifFont;
        var nextLines = wrapCanvasText(ctx, section.body, contentW - 54, 4);
        var boxH = Math.min(248, 72 + nextLines.length * 42 + 24);
        var boxY = Math.min(cursorY, 1138 - boxH);
        ctx.fillStyle = p.highlightBg;
        ctx.fillRect(left, boxY, contentW, boxH);
        ctx.fillStyle = p.brass;
        ctx.fillRect(left, boxY, 6, boxH);
        ctx.font = '700 18px ' + monoFont;
        ctx.fillText(section.code + ' · ' + section.label, left + 28, boxY + 24);
        ctx.fillStyle = p.ink;
        ctx.font = '900 27px ' + serifFont;
        nextLines.forEach(function (line, idx) {
          ctx.fillText(line, left + 28, boxY + 62 + idx * 42);
        });
      }
    });

    ctx.strokeStyle = p.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, 1172);
    ctx.lineTo(left + contentW, 1172);
    ctx.stroke();

    ctx.fillStyle = p.inkSoft;
    ctx.font = '900 24px ' + serifFont;
    ctx.fillText(spec.footerTagline, left, 1202);
    ctx.fillStyle = p.muted;
    ctx.font = '600 17px ' + sansFont;
    ctx.fillText(spec.brandTitle, left, 1244);

    ctx.save();
    ctx.translate(left + contentW - 48, 1236);
    ctx.rotate(-0.14);
    ctx.strokeStyle = p.brass;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = p.brass;
    ctx.font = '900 32px ' + serifFont;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(spec.sealText, 0, 2);
    ctx.restore();

    return spec;
  }

  return {
    EXHIBIT_VISUALS: EXHIBIT_VISUALS,
    getExhibitVisual: getExhibitVisual,
    buildPlaquePosterSpec: buildPlaquePosterSpec,
    renderPlaqueToCanvas: renderPlaqueToCanvas,
    provenance: provenance
  };
}));
