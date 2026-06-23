const STORAGE_KEYS = {
  customCards: 'lossapp.customCards.v1',
  progress: 'lossapp.progress.v1'
};

const CARD_OVERRIDES = {
  '2019-add-006': {
    currentAnswer: '최근 3년간 연속 보험가입 과수원 + 3년간 수령보험금이 순보험료의 120% 미만',
    historicalAnswer: '2년 연속 가입 + 최근 2년 수령보험금이 순보험료의 100% 이하',
    isRevised: true,
    wrongAnswerCaution: '2년/100%로 외우면 오답. 현재는 3년/120% 미만이다.',
    revisionBasis: [
      {
        label: '2026 공식 이론서 수정본',
        url: 'https://www.genspark.ai/api/files/s/eMxgF04F',
        page: '117, 149',
        quote: '10%형 : 최근 3년간 연속 보험가입 과수원으로서 3년간 수령한 보험금이 순보험료의 120% 미만인 경우에 한하여 선택 가능하다.'
      }
    ],
    explanation: '현행 기준은 3년/120% 미만이다. 기출 당시 2년/100% 기준과 구분해서 암기.'
  },
  '2024-009': {
    currentAnswer: '품종별 30개 이상',
    historicalAnswer: '20개',
    isRevised: true,
    wrongAnswerCaution: '20개로 외우면 오답. 현재 기준은 품종별 30개 이상이다.',
    revisionBasis: [
      {
        label: '2026 수정대비표',
        url: 'https://www.genspark.ai/api/files/s/hR6XFvmX',
        page: '착과피해조사 표본 수 항목',
        quote: '착과피해조사 표본 수 | 현재 기준: 품종별 30개 이상 | 과거 기준: 품종별 20개 이상'
      }
    ],
    explanation: '기출 당시 20개 기준과 달리 현재는 품종별 30개 이상으로 강화.'
  },
  'rev-001': {
    historicalAnswer: '(1 + 방재시설할인율)',
    currentAnswer: '(1 - 방재시설할인율)',
    wrongAnswerCaution: '+로 외우면 오답. 현재는 할인 개념이므로 -를 적용한다.',
    revisionBasis: [
      {
        label: '2026 수정대비표',
        url: 'https://www.genspark.ai/api/files/s/hR6XFvmX',
        page: '보험료 산정 수식',
        quote: '현재 기준: (1-방재시설할인율) / 과거 기준: (1+방재시설할인율)'
      }
    ]
  },
  'rev-002': {
    historicalAnswer: '5월 31일',
    currentAnswer: '8월 31일',
    wrongAnswerCaution: '5월 31일이 아니라 현재는 8월 31일이다.',
    revisionBasis: [
      {
        label: '2026 수정대비표',
        url: 'https://www.genspark.ai/api/files/s/hR6XFvmX',
        page: '당근 파종 한계일',
        quote: '현재 기준: 판매개시연도 8월 31일 초과 불가 / 과거 기준: 5월 31일 초과 불가'
      }
    ]
  },
  'rev-003': {
    historicalAnswer: '조사수확량 × 수확면적률',
    currentAnswer: '조사수확량 ÷ 수확면적률',
    isCalculation: true,
    wrongAnswerCaution: '곱셈이 아니라 나눗셈이다.',
    revisionBasis: [
      {
        label: '2026 수정대비표',
        url: 'https://www.genspark.ai/api/files/s/hR6XFvmX',
        page: '환산조사수확량 공식',
        quote: '현재 기준: 조사수확량 ÷ 수확면적률 / 과거 기준: 조사수확량 × 수확면적률'
      }
    ]
  },
  'rev-004': {
    historicalAnswer: '65% 이상',
    currentAnswer: '분질미는 60% 이상',
    wrongAnswerCaution: '일반 기준 65%와 섞지 말고 분질미 예외 60%를 기억.',
    revisionBasis: [
      {
        label: '2026 수정대비표',
        url: 'https://www.genspark.ai/api/files/s/hR6XFvmX',
        page: '경작불능보험금 대상',
        quote: '현재 기준: 식물체 피해율 65%(분질미 60%) 이상'
      }
    ]
  },
  'rev-005': {
    historicalAnswer: '품종별 20개 이상',
    currentAnswer: '품종별 30개 이상',
    wrongAnswerCaution: '기출의 20개 기준이 아니라 현재는 30개 이상.',
    revisionBasis: [
      {
        label: '2026 수정대비표',
        url: 'https://www.genspark.ai/api/files/s/hR6XFvmX',
        page: '착과피해조사 표본 수',
        quote: '현재 기준: 품종별 30개 이상 / 과거 기준: 품종별 20개 이상'
      }
    ]
  },
  'rev-010': {
    historicalAnswer: '7,000㎡ 미만',
    currentAnswer: '7,500㎡ 미만',
    wrongAnswerCaution: '7,000㎡가 아니라 7,500㎡ 미만이다.',
    revisionBasis: [
      {
        label: '2026 수정대비표',
        url: 'https://www.genspark.ai/api/files/s/hR6XFvmX',
        page: '참깨·녹두 표본구간',
        quote: '현재 기준: 5,000㎡~7,500㎡ 미만 시 6개 / 과거 기준: 5,000㎡~7,000㎡ 미만 시 6개'
      }
    ]
  }
};

const state = {
  screen: 'study',
  deferredPrompt: null,
  currentIndex: 0,
  currentDeck: [],
  currentDeckKey: '',
  sessionSalt: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
  customCards: loadJson(STORAGE_KEYS.customCards, []),
  progress: loadJson(STORAGE_KEYS.progress, {}),
  cramTags: []
};

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function nowTs() {
  return Date.now();
}

function inferExamRef(card) {
  if (card.examRef) return card.examRef;
  const sourceText = [card.source || '', ...(card.tags || [])].join(' ');
  const yearMatch = sourceText.match(/(20\d{2})\s*기출/);
  return {
    year: yearMatch ? Number(yearMatch[1]) : null,
    round: card.round || null,
    paper: card.paper || null,
    questionNo: card.questionNo || null,
    sourceType: yearMatch ? '기출' : '이론서'
  };
}

function defaultRevisionBasis(card, revised) {
  if (!revised) return [];
  if (Array.isArray(card.revisionBasis) && card.revisionBasis.length) return card.revisionBasis;
  if (!card.source && !card.sourceUrl) return [];
  return [{
    label: card.source || '출처',
    url: card.sourceUrl || '',
    page: Array.isArray(card.sourcePages) ? card.sourcePages.join(', ') : '',
    quote: card.revisionNote || card.explanation || ''
  }];
}

function defaultWrongCaution(card, historicalAnswer, currentAnswer, revised) {
  if (card.wrongAnswerCaution) return card.wrongAnswerCaution;
  if (revised && historicalAnswer && currentAnswer && historicalAnswer !== currentAnswer) {
    return `${historicalAnswer}로 외우면 혼동. 현재는 ${currentAnswer}.`;
  }
  return '';
}

function normalizeCard(rawCard) {
  const override = CARD_OVERRIDES[rawCard.id] || {};
  const merged = { ...rawCard, ...override };
  const originalType = merged.originalType || merged.type || '개념';
  const normalizedType = originalType === '계산' ? '공식' : originalType;
  const examRef = inferExamRef(merged);
  const currentAnswer = merged.currentAnswer || merged.answer || '';
  const historicalAnswer = Object.prototype.hasOwnProperty.call(merged, 'historicalAnswer') ? merged.historicalAnswer : null;
  const revisedFlag = Boolean(
    merged.isRevised ?? merged.revision ?? (historicalAnswer && currentAnswer && historicalAnswer !== currentAnswer)
  );
  const revisionBasis = defaultRevisionBasis(merged, revisedFlag);
  const wrongAnswerCaution = defaultWrongCaution(merged, historicalAnswer, currentAnswer, revisedFlag);
  const isCalculation = Boolean(merged.isCalculation ?? originalType === '계산');
  const tags = Array.from(new Set([...(merged.tags || []), revisedFlag ? '현행기준' : '', historicalAnswer ? '기출비교' : '', normalizedType === '공식' ? '공식암기' : ''].filter(Boolean)));

  return {
    ...merged,
    originalType,
    type: normalizedType,
    answer: currentAnswer,
    currentAnswer,
    historicalAnswer,
    examRef,
    isRevised: revisedFlag,
    revision: revisedFlag,
    revisionBasis,
    wrongAnswerCaution,
    isCalculation,
    tags
  };
}

function getAllCards() {
  return [...window.DEFAULT_CARDS, ...state.customCards].map(normalizeCard);
}

function cardProgress(cardId) {
  return state.progress[cardId] || { intervalDays: 0, dueAt: 0, streak: 0, wrong: 0, seen: 0, lastGrade: null };
}

function updateProgress(cardId, grade) {
  const p = cardProgress(cardId);
  const now = nowTs();
  let intervalDays = p.intervalDays || 0;
  let dueAt = now;
  if (grade === 'easy') {
    intervalDays = intervalDays >= 6 ? intervalDays + 4 : Math.max(3, intervalDays + 3);
    dueAt = now + intervalDays * 24 * 60 * 60 * 1000;
    p.streak += 1;
  } else if (grade === 'hard') {
    intervalDays = Math.max(1, Math.floor(intervalDays * 0.6) || 1);
    dueAt = now + intervalDays * 24 * 60 * 60 * 1000;
  } else {
    intervalDays = 0;
    dueAt = now + 10 * 60 * 1000;
    p.streak = 0;
    p.wrong += 1;
  }
  state.progress[cardId] = {
    ...p,
    intervalDays,
    dueAt,
    seen: (p.seen || 0) + 1,
    lastGrade: grade,
    lastSeenAt: now
  };
  saveJson(STORAGE_KEYS.progress, state.progress);
}

function getWeakTagRanking(limit = 10) {
  const tagMap = {};
  getAllCards().forEach(card => {
    const wrong = cardProgress(card.id).wrong || 0;
    if (!wrong) return;
    (card.tags || []).forEach(tag => {
      tagMap[tag] = (tagMap[tag] || 0) + wrong;
    });
  });
  return Object.entries(tagMap).sort((a, b) => b[1] - a[1]).slice(0, limit);
}

function refreshCramTags() {
  state.cramTags = getWeakTagRanking(3).map(([tag]) => tag);
  return state.cramTags;
}

function getFocusScore(card) {
  const p = cardProgress(card.id);
  const dueBoost = !p.dueAt || p.dueAt <= nowTs() ? 5 : 0;
  const wrongBoost = (p.wrong || 0) * 10;
  const unseenBoost = p.seen ? 0 : 3;
  const revisionBoost = card.isRevised ? 2 : 0;
  const compareBoost = card.historicalAnswer ? 1 : 0;
  return wrongBoost + dueBoost + unseenBoost + revisionBoost + compareBoost;
}

function sortFocusedCards(cards) {
  return [...cards].sort((a, b) => {
    const scoreGap = getFocusScore(b) - getFocusScore(a);
    if (scoreGap !== 0) return scoreGap;
    const dueGap = (cardProgress(a.id).dueAt || 0) - (cardProgress(b.id).dueAt || 0);
    if (dueGap !== 0) return dueGap;
    return a.question.localeCompare(b.question, 'ko');
  });
}

function hashString(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i += 1) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleCards(cards, key) {
  const shuffled = [...cards];
  const seedFactory = hashString(key);
  const random = mulberry32(seedFactory());
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function isFormulaCard(card) {
  const tags = card.tags || [];
  return card.type === '공식' || tags.includes('공식암기') || card.isCalculation;
}

function isNumberCard(card) {
  const tags = card.tags || [];
  return isFormulaCard(card) || tags.includes('숫자암기') || tags.includes('보험기간') || tags.includes('개정주의') || tags.includes('표본과실수');
}

function getFilteredCards() {
  const mode = document.getElementById('modeSelect').value;
  const type = document.getElementById('typeSelect').value;
  const tag = document.getElementById('tagSelect').value;
  const search = document.getElementById('searchInput').value.trim().toLowerCase();
  const now = nowTs();

  let cards = getAllCards();

  if (type !== 'all') cards = cards.filter(card => card.type === type);
  if (tag !== 'all') cards = cards.filter(card => (card.tags || []).includes(tag));
  if (search) {
    cards = cards.filter(card => [
      card.question,
      card.answer,
      card.currentAnswer,
      card.historicalAnswer,
      card.explanation,
      card.source,
      card.wrongAnswerCaution,
      ...(card.tags || [])
    ].filter(Boolean).join(' ').toLowerCase().includes(search));
  }

  if (mode === 'today') {
    cards = cards.filter(card => {
      const p = cardProgress(card.id);
      return !p.dueAt || p.dueAt <= now;
    });
  } else if (mode === 'revision') {
    cards = sortFocusedCards(cards.filter(card => card.isRevised));
  } else if (mode === 'weak') {
    cards = sortFocusedCards(cards.filter(card => cardProgress(card.id).wrong >= 1));
  } else if (mode === 'numbers') {
    cards = sortFocusedCards(cards.filter(isNumberCard));
  } else if (mode === 'periods') {
    cards = sortFocusedCards(cards.filter(card => (card.tags || []).includes('보험기간')));
  } else if (mode === 'formula') {
    cards = sortFocusedCards(cards.filter(isFormulaCard));
  } else if (mode === 'cram') {
    const cramTags = refreshCramTags();
    cards = sortFocusedCards(cards.filter(card => (card.tags || []).some(tagName => cramTags.includes(tagName))));
  }

  return cards;
}

function dueCount() {
  const now = nowTs();
  return getAllCards().filter(card => !cardProgress(card.id).dueAt || cardProgress(card.id).dueAt <= now).length;
}
function revisionCount() { return getAllCards().filter(card => card.isRevised).length; }
function weakCount() { return getAllCards().filter(card => cardProgress(card.id).wrong >= 1).length; }
function formulaCount() { return getAllCards().filter(isFormulaCard).length; }
function numberCount() { return getAllCards().filter(isNumberCard).length; }
function periodCount() { return getAllCards().filter(card => (card.tags || []).includes('보험기간')).length; }
function compareCount() { return getAllCards().filter(card => !!card.historicalAnswer).length; }
function totalCount() { return getAllCards().length; }

function renderDashboard() {
  const grid = document.getElementById('statsGrid');
  const totalSeen = Object.values(state.progress).reduce((sum, p) => sum + (p.seen || 0), 0);
  const stats = [
    ['오늘 복습', dueCount()],
    ['숫자·공식', numberCount()],
    ['보험기간', periodCount()],
    ['공식 카드', formulaCount()],
    ['개정 카드', revisionCount()],
    ['비교 카드', compareCount()],
    ['전체 카드', totalCount()],
    ['누적 풀이 수', totalSeen]
  ];
  grid.innerHTML = stats.map(([label, value]) => `
    <div class="card stat-box">
      <div class="label">${label}</div>
      <div class="value">${value}</div>
    </div>
  `).join('');

  const cramTags = refreshCramTags();
  document.getElementById('recommendationBox').innerHTML = `
    오늘은 <strong>숫자·공식 카드 ${numberCount()}개</strong>로 먼저 핵심 수치와 공식 구조를 회수하고,
    <strong>보험기간 카드 ${periodCount()}개</strong>로 날짜·종료한계일을 묶어 본 뒤,
    <strong>개정 카드 ${revisionCount()}개</strong>에서 기출 당시 기준과 현재 기준의 차이를 확인하면 효율이 좋습니다.
    ${cramTags.length ? `마지막에는 <strong>취약 태그 ${cramTags.join(', ')}</strong> 압축 회독으로 마무리하세요.` : '<strong>오답 기록이 쌓이면 취약파트 압축 모드</strong>가 자동으로 강한 태그를 잡아줍니다.'}
  `;

  document.getElementById('focusSummary').innerHTML = `
    <div class="focus-box">
      <div class="label">숫자 암기</div>
      <strong>${numberCount()}개</strong>
      <span>숫자·비율·공식 회독</span>
    </div>
    <div class="focus-box">
      <div class="label">보험기간</div>
      <strong>${periodCount()}개</strong>
      <span>보장개시·종료한계일 집중</span>
    </div>
    <div class="focus-box">
      <div class="label">기출 비교</div>
      <strong>${compareCount()}개</strong>
      <span>기출 당시 정답과 현행 기준을 함께 확인</span>
    </div>
    <div class="focus-box">
      <div class="label">취약 압축</div>
      <strong>${cramTags.length ? cramTags.join(' · ') : '오답 누적 필요'}</strong>
      <span>${cramTags.length ? '최근 오답 상위 태그 자동 묶음' : '틀린 카드가 생기면 자동 추천'}</span>
    </div>
  `;

  const weakTags = document.getElementById('weakTags');
  const topTags = getWeakTagRanking(10);
  weakTags.innerHTML = topTags.length
    ? topTags.map(([tag, count]) => `<button class="chip tag-chip" data-tag="${tag}">${tag} · ${count}</button>`).join('')
    : '<span class="hint">아직 누적 오답 태그가 없습니다. 먼저 몇 장 풀고 틀린 뒤 압축 모드를 쓰면 됩니다.</span>';
}

function getModeDescription(mode) {
  if (mode === 'numbers') return '숫자·공식 집중 모드 · 숫자, 비율, 공식, 기준값 중심으로 빠르게 회독합니다.';
  if (mode === 'periods') return '보험기간 집중 모드 · 보장개시, 종료기준, 종료한계일만 날짜 감각으로 반복합니다.';
  if (mode === 'formula') return '공식 카드 전용 모드 · 암산 풀이보다 공식 구조와 기준 문구를 회독합니다.';
  if (mode === 'cram') {
    const cramTags = refreshCramTags();
    return cramTags.length ? `취약파트 압축 모드 · 최근 오답 상위 태그 ${cramTags.join(', ')} 중심으로 반복합니다.` : '취약파트 압축 모드 · 아직 누적 오답이 없어서 먼저 틀린 카드가 필요합니다.';
  }
  if (mode === 'revision') return '개정 모드 · 수정대비표와 공식 이론서 기준으로 바뀐 내용만 회독합니다.';
  if (mode === 'weak') return '오답 모드 · 많이 틀린 카드부터 먼저 다시 봅니다.';
  if (mode === 'today') return '오늘 학습 모드 · 지금 다시 봐야 할 카드만 모았습니다.';
  return '전체 카드 모드 · 필터 조건에 맞는 카드를 모두 볼 수 있습니다.';
}

function getQuestionPrompt(card, mode) {
  if (!card) return '';
  if (mode === 'formula' || card.type === '공식') return '공식을 그대로 계산하지 말고, 먼저 빈칸처럼 구조와 기호를 떠올려 보세요.';
  if ((card.tags || []).includes('보험기간')) return '보장개시, 종료기준, 종료한계일을 먼저 혼자 말로 답해보세요.';
  if (isNumberCard(card)) return '괄호 안 숫자나 기준어를 먼저 떠올린 뒤 정답 보기를 누르세요.';
  if (card.type === '판정') return '맞다/아니다를 먼저 판단한 뒤 정답을 확인하세요.';
  if (card.type === '빈칸') return '빈칸에 들어갈 핵심 단어·숫자를 먼저 떠올려 보세요.';
  return '정답을 누르기 전에 스스로 한 번 답해보세요.';
}

function setDetailRow(rowId, value) {
  const row = document.getElementById(rowId);
  if (!row) return;
  row.hidden = !value;
}

function formatExamRef(examRef) {
  if (!examRef) return '';
  const parts = [examRef.year, examRef.round, examRef.paper, examRef.questionNo].filter(Boolean);
  return parts.join(' · ');
}

function formatRevisionBasis(revisionBasis) {
  if (!Array.isArray(revisionBasis) || !revisionBasis.length) return '';
  return revisionBasis.map(item => {
    const page = item.page ? ` (${item.page})` : '';
    const quote = item.quote ? `\n- ${item.quote}` : '';
    const url = item.url ? `\n- ${item.url}` : '';
    return `${item.label || '근거'}${page}${quote}${url}`;
  }).join('\n\n');
}

function renderAnswerMeta(card) {
  const examText = formatExamRef(card.examRef);
  const currentText = card.currentAnswer || '';
  const historicalText = card.historicalAnswer || '';
  const revisionText = card.isRevised ? '개정됨' : '동일 또는 비교 없음';
  const basisText = formatRevisionBasis(card.revisionBasis);
  const cautionText = card.wrongAnswerCaution || '';
  const calcText = card.isCalculation ? '예' : '아니오';

  document.getElementById('metaExam').textContent = examText;
  document.getElementById('metaHistorical').textContent = historicalText;
  document.getElementById('metaCurrent').textContent = currentText;
  document.getElementById('metaRevision').textContent = revisionText;
  document.getElementById('metaBasis').textContent = basisText;
  document.getElementById('metaCaution').textContent = cautionText;
  document.getElementById('metaCalc').textContent = calcText;

  setDetailRow('metaExamRow', examText);
  setDetailRow('metaHistoricalRow', historicalText);
  setDetailRow('metaCurrentRow', currentText);
  setDetailRow('metaRevisionRow', revisionText);
  setDetailRow('metaBasisRow', basisText);
  setDetailRow('metaCautionRow', cautionText);
  setDetailRow('metaCalcRow', 'always');
}

function renderStudyModeBanner() {
  const banner = document.getElementById('studyModeBanner');
  banner.textContent = getModeDescription(document.getElementById('modeSelect').value);
  banner.classList.remove('hidden');
}

function getStudyDeck(cards) {
  const mode = document.getElementById('modeSelect').value;
  const type = document.getElementById('typeSelect').value;
  const tag = document.getElementById('tagSelect').value;
  const search = document.getElementById('searchInput').value.trim().toLowerCase();
  const ids = cards.map(card => card.id).join('|');
  const deckKey = [state.sessionSalt, mode, type, tag, search, ids].join('::');
  if (deckKey !== state.currentDeckKey) {
    state.currentDeck = shuffleCards(cards, deckKey);
    state.currentDeckKey = deckKey;
    state.currentIndex = 0;
  }
  return state.currentDeck;
}

function renderStudy() {
  const filteredCards = getFilteredCards();
  state.currentDeck = getStudyDeck(filteredCards);
  const mode = document.getElementById('modeSelect').value;

  if (!state.currentDeck.length) {
    document.getElementById('cardQuestion').textContent = '현재 조건에 맞는 카드가 없습니다.';
    document.getElementById('cardPrompt').textContent = mode === 'cram' ? '먼저 몇 장 풀고 틀린 뒤 다시 오면 취약 태그 압축 모드가 자동으로 묶어줍니다.' : '필터를 바꾸거나 직접 카드를 추가해보세요.';
    document.getElementById('answerBox').classList.add('hidden');
    document.getElementById('showAnswerBtn').disabled = true;
    document.getElementById('studyCounter').textContent = '0 / 0';
    document.getElementById('cardTags').innerHTML = '';
    document.getElementById('cardSource').textContent = '소스';
    document.getElementById('cardType').textContent = '유형';
    document.getElementById('cardRevision').hidden = true;
    state.currentDeckKey = '';
    renderStudyModeBanner();
    return;
  }

  if (state.currentIndex >= state.currentDeck.length) state.currentIndex = 0;
  const card = state.currentDeck[state.currentIndex];
  document.getElementById('showAnswerBtn').disabled = false;
  document.getElementById('answerBox').classList.add('hidden');
  document.getElementById('cardQuestion').textContent = card.question;
  document.getElementById('cardPrompt').textContent = getQuestionPrompt(card, mode);
  document.getElementById('cardAnswer').textContent = card.currentAnswer;
  document.getElementById('cardExplanation').textContent = card.explanation || '-';
  document.getElementById('cardSource').textContent = card.source || '소스';
  document.getElementById('cardType').textContent = card.type;
  document.getElementById('cardRevision').hidden = !card.isRevised;
  document.getElementById('cardTags').innerHTML = (card.tags || []).map(tag => `<span class="chip">${tag}</span>`).join('');
  document.getElementById('studyCounter').textContent = `${state.currentIndex + 1} / ${state.currentDeck.length}`;
  renderAnswerMeta(card);
  renderStudyModeBanner();
}

function nextCard() {
  state.currentIndex += 1;
  if (state.currentIndex >= state.currentDeck.length) state.currentIndex = 0;
  renderStudy();
  renderDashboard();
  renderLibrary();
}

function renderLibrary() {
  const list = document.getElementById('libraryList');
  const cards = getFilteredCards();
  document.getElementById('libraryCount').textContent = `${cards.length}개`;
  list.innerHTML = cards.map(card => {
    const p = cardProgress(card.id);
    const examText = formatExamRef(card.examRef);
    return `
      <article class="library-item">
        <div class="library-meta">
          <span class="pill">${card.source || '소스 없음'}</span>
          <span class="pill secondary">${card.type}</span>
          ${card.isRevised ? '<span class="pill warn">개정</span>' : ''}
          <span class="pill">오답 ${p.wrong || 0}</span>
        </div>
        <h3>${card.question}</h3>
        <div class="library-answer">${card.currentAnswer}</div>
        ${card.historicalAnswer ? `<div class="library-sub">기출 당시 정답: ${card.historicalAnswer}</div>` : ''}
        ${examText ? `<div class="library-sub">${examText}</div>` : ''}
        ${card.wrongAnswerCaution ? `<div class="library-sub">주의: ${card.wrongAnswerCaution}</div>` : ''}
        <div class="chip-wrap">${(card.tags || []).map(tag => `<span class="chip">${tag}</span>`).join('')}</div>
      </article>
    `;
  }).join('') || '<div class="hint">표시할 카드가 없습니다.</div>';
}

function rebuildTagOptions() {
  const tags = [...new Set(getAllCards().flatMap(card => card.tags || []))].sort((a, b) => a.localeCompare(b, 'ko'));
  const select = document.getElementById('tagSelect');
  const current = select.value;
  select.innerHTML = '<option value="all">전체</option>' + tags.map(tag => `<option value="${tag}">${tag}</option>`).join('');
  if (tags.includes(current)) select.value = current;
}

function switchScreen(screenId) {
  state.screen = screenId;
  document.querySelectorAll('.screen').forEach(el => el.classList.toggle('active', el.id === screenId));
  document.querySelectorAll('.tab').forEach(btn => btn.classList.toggle('active', btn.dataset.screen === screenId));
  if (screenId === 'study') renderStudy();
  if (screenId === 'library') renderLibrary();
  if (screenId === 'dashboard') renderDashboard();
}

function addCustomCard(event) {
  event.preventDefault();
  const question = document.getElementById('newQuestion').value.trim();
  const currentAnswer = document.getElementById('newAnswer').value.trim();
  const historicalAnswer = document.getElementById('newHistoricalAnswer').value.trim();
  const explanation = document.getElementById('newExplanation').value.trim();
  const type = document.getElementById('newType').value;
  const examYear = document.getElementById('newExamYear').value.trim();
  const examRound = document.getElementById('newExamRound').value.trim();
  const tags = document.getElementById('newTags').value.split(',').map(v => v.trim()).filter(Boolean);
  const source = document.getElementById('newSource').value.trim() || '직접 추가';
  const sourceUrl = document.getElementById('newSourceUrl').value.trim();
  const revisionBasisText = document.getElementById('newRevisionBasis').value.trim();
  const wrongAnswerCaution = document.getElementById('newWrongCaution').value.trim();
  const isRevised = document.getElementById('newRevision').checked;
  const isCalculation = document.getElementById('newIsCalculation').checked;

  const card = {
    id: `custom-${Date.now()}`,
    type,
    question,
    answer: currentAnswer,
    currentAnswer,
    historicalAnswer: historicalAnswer || null,
    explanation,
    tags,
    source,
    sourceUrl,
    examRef: {
      year: examYear ? Number(examYear) : null,
      round: examRound || null,
      paper: null,
      questionNo: null,
      sourceType: examYear ? '기출' : '이론서'
    },
    isRevised,
    revision: isRevised,
    revisionBasis: revisionBasisText ? [{ label: source || '직접 추가', url: sourceUrl || '', page: '', quote: revisionBasisText }] : [],
    wrongAnswerCaution,
    isCalculation
  };

  state.customCards.unshift(card);
  saveJson(STORAGE_KEYS.customCards, state.customCards);
  event.target.reset();
  rebuildTagOptions();
  renderDashboard();
  renderLibrary();
  renderStudy();
  alert('카드를 저장했습니다.');
}

function exportData() {
  const data = {
    exportedAt: new Date().toISOString(),
    customCards: state.customCards,
    progress: state.progress
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '손해평가사2차_숫자암기앱_백업.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      state.customCards = data.customCards || [];
      state.progress = data.progress || {};
      saveJson(STORAGE_KEYS.customCards, state.customCards);
      saveJson(STORAGE_KEYS.progress, state.progress);
      rebuildTagOptions();
      renderDashboard();
      renderLibrary();
      renderStudy();
      alert('백업 파일을 불러왔습니다.');
    } catch {
      alert('JSON 파일 형식을 확인해주세요.');
    }
  };
  reader.readAsText(file);
}

function resetProgress() {
  if (!confirm('학습기록을 초기화할까요? 직접 추가한 카드는 유지됩니다.')) return;
  state.progress = {};
  saveJson(STORAGE_KEYS.progress, state.progress);
  renderDashboard();
  renderLibrary();
  renderStudy();
}

function setupInstallPrompt() {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    state.deferredPrompt = event;
    document.getElementById('installBtn').hidden = false;
  });
  document.getElementById('installBtn').addEventListener('click', async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    document.getElementById('installBtn').hidden = true;
  });
}

function setModeAndStart(mode, options = {}) {
  document.getElementById('modeSelect').value = mode;
  if (options.type !== undefined) document.getElementById('typeSelect').value = options.type;
  if (options.tag !== undefined) document.getElementById('tagSelect').value = options.tag;
  if (options.search !== undefined) document.getElementById('searchInput').value = options.search;
  state.currentIndex = 0;
  state.currentDeckKey = '';
  switchScreen('study');
  renderDashboard();
  renderStudy();
  renderLibrary();
}

function gradeCurrent(grade) {
  const card = state.currentDeck[state.currentIndex];
  if (!card) return;
  updateProgress(card.id, grade);
  nextCard();
}

function setupEvents() {
  document.querySelectorAll('.tab').forEach(btn => btn.addEventListener('click', () => switchScreen(btn.dataset.screen)));
  ['modeSelect', 'typeSelect', 'tagSelect'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => {
      state.currentIndex = 0;
      state.currentDeckKey = '';
      renderDashboard();
      renderStudy();
      renderLibrary();
    });
  });
  document.getElementById('searchInput').addEventListener('input', () => {
    state.currentIndex = 0;
    state.currentDeckKey = '';
    renderStudy();
    renderLibrary();
  });
  document.getElementById('showAnswerBtn').addEventListener('click', () => document.getElementById('answerBox').classList.remove('hidden'));
  document.getElementById('easyBtn').addEventListener('click', () => gradeCurrent('easy'));
  document.getElementById('hardBtn').addEventListener('click', () => gradeCurrent('hard'));
  document.getElementById('wrongBtn').addEventListener('click', () => gradeCurrent('wrong'));
  document.getElementById('cardForm').addEventListener('submit', addCustomCard);
  document.getElementById('exportBtn').addEventListener('click', exportData);
  document.getElementById('importInput').addEventListener('change', importData);
  document.getElementById('resetBtn').addEventListener('click', resetProgress);
  document.getElementById('startTodayBtn').addEventListener('click', () => setModeAndStart('today', { type: 'all', tag: 'all', search: '' }));
  document.getElementById('startRevisionBtn').addEventListener('click', () => setModeAndStart('revision', { type: 'all', tag: 'all', search: '' }));
  document.getElementById('numbersModeBtn').addEventListener('click', () => setModeAndStart('numbers', { type: 'all', tag: 'all', search: '' }));
  document.getElementById('periodModeBtn').addEventListener('click', () => setModeAndStart('periods', { type: 'all', tag: 'all', search: '' }));
  document.getElementById('formulaModeBtn').addEventListener('click', () => setModeAndStart('formula', { type: 'all', tag: 'all', search: '' }));
  document.getElementById('cramModeBtn').addEventListener('click', () => setModeAndStart('cram', { type: 'all', tag: 'all', search: '' }));
  document.getElementById('weakTags').addEventListener('click', event => {
    const button = event.target.closest('.tag-chip');
    if (!button) return;
    setModeAndStart('weak', { type: 'all', tag: button.dataset.tag, search: '' });
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

function init() {
  rebuildTagOptions();
  refreshCramTags();
  setupEvents();
  setupInstallPrompt();
  renderDashboard();
  renderStudy();
  renderLibrary();
  switchScreen(state.screen);
  registerServiceWorker();
}

document.addEventListener('DOMContentLoaded', init);
