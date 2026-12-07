'use strict';

// ===== 저장소·언어 =====
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 저장 불가 환경은 무시 */ } },
};
let lang = store.get('club-lang') || 'ko';
let onlyMine = store.get('club-only-mine') !== '0';

const I18N = {
  ko: {
    home: '메인', table: '순위', matches: '일정·결과', stats: '기록', predict: '예측', squad: '선수단',
    sample: '지금 보이는 기록은 임시 데이터입니다. data.js에 실제 기록을 넣어 주세요.',
    next: '다음 경기', last: '최근 경기', noNext: '남은 경기가 없습니다.', noLast: '아직 치른 경기가 없습니다.',
    more: '전체 보기', standings: '순위표', topScorers: '득점 순위', recent: '최근 5경기',
    team: '팀', p: '경기', w: '승', d: '무', l: '패', gf: '득점', ga: '실점', gd: '득실', pts: '승점', form: '최근',
    rankTrend: '라운드별 순위 변화', round: 'R', roundFull: n => `${n}라운드`, rankUnit: n => `${n}위`,
    upcoming: '다가오는 경기', results: '지난 결과', all: '전체', mine: '우리 팀만', ics: '캘린더에 추가(.ics)',
    goals: '골', perGame: '경기당 득점', concede: '경기당 실점', clean: '무실점 경기', bigWin: '최다 점수 차 승리',
    noScorers: '득점 기록이 없습니다.', record: '전적',
    predTitle: '시즌 예측', predNote: '지금까지의 득점·실점으로 만든 간단한 통계 모델(포아송)로 남은 경기를 4,000번 돌려 본 결과입니다. 재미로만 봐 주세요.',
    myRankDist: '최종 순위 확률', champ: '우승 확률', avgRank: '예상 순위', expPts: '예상 승점', nextProbs: '남은 경기 승부 예측',
    win: '승', draw: '무', loss: '패', GK: '골키퍼', DF: '수비수', MF: '미드필더', FW: '공격수',
    dday: d => (d === 0 ? '오늘' : `D-${d}`), inHM: (h, m) => `${h}시간 ${m}분 전`, live: '경기 시간',
    close: '닫기', seasonOf: s => `${s} 시즌`, vs: 'vs', made: '팬이 만든 비공식 사이트',
    W: '승', D: '무', L: '패',
    menu: '더보기', compare: '팀 비교', nowTable: '현재', vsLast: '지난 라운드보다', same: '지난 라운드와 순위 같음',
    detail: '순위표 자세히 보기', h2h: '맞대결', theme: '화면 테마 바꾸기', language: 'English로 보기',
    leagueAll: '리그 전체', topAssists: '도움 순위', assistUnit: '도움', finished: '시즌 종료', champion: '우승', finalRank: n => `최종 ${n}위`,
    predDone: '시즌의 모든 경기가 끝나 예측할 경기가 없습니다.',
    swipe: '옆으로 밀어서 보기', asc: '오름차순', desc: '내림차순', ascLabel: '오름차순 정렬 중, 눌러서 내림차순으로', descLabel: '내림차순 정렬 중, 눌러서 오름차순으로',
    notices: '공지', noticeBoard: '공지사항', noNotices: '등록된 공지가 없습니다.', pinned: '고정', isNew: 'NEW', kakaoAdd: '카카오톡 채널 추가', detailLink: '자세히 보기',
    news: '뉴스', latestNews: '최신 뉴스', back: '목록으로', tagMatch: '경기 결과', tagSeason: '시즌 결산', tagClub: '구단 소식',
    autoNote: '경기 기록을 바탕으로 자동 작성된 기사입니다.', noNews: '아직 기사가 없습니다.',
    history: '지난 시즌', finalTable: '최종 순위표', playerRank: '선수 순위', player: '선수', gCol: '득점', aCol: '도움', apCol: '공격P', noHistory: '등록된 지난 시즌 기록이 없습니다.',
    ytLatest: '유튜브 최근 영상', ytChannel: '유튜브 채널 열기', matchVideos: '경기 영상',
    videos: '영상', latestVideos: '최근 영상', watch: '영상 보기', channel: '리그 영상 채널 열기', noVideos: '아직 등록된 영상이 없습니다. 리그 영상 채널에서 전체 영상을 볼 수 있습니다.',
    rankLabel: '순위', winRate: '승률', afterRound: n => `${n}라운드 종료 시점`,
  },
  en: {
    home: 'Home', table: 'Table', matches: 'Fixtures', stats: 'Stats', predict: 'Predict', squad: 'Squad',
    sample: 'These records are placeholder data. Put the real records in data.js.',
    next: 'Next match', last: 'Latest result', noNext: 'No fixtures left.', noLast: 'No matches played yet.',
    more: 'See all', standings: 'Standings', topScorers: 'Top scorers', recent: 'Last 5',
    team: 'Team', p: 'P', w: 'W', d: 'D', l: 'L', gf: 'GF', ga: 'GA', gd: 'GD', pts: 'Pts', form: 'Form',
    rankTrend: 'Position by round', round: 'R', roundFull: n => `Round ${n}`, rankUnit: n => `#${n}`,
    upcoming: 'Upcoming', results: 'Results', all: 'All', mine: 'Our team', ics: 'Add to calendar (.ics)',
    goals: 'goals', perGame: 'Goals per game', concede: 'Conceded per game', clean: 'Clean sheets', bigWin: 'Biggest win',
    noScorers: 'No goals recorded.', record: 'Record',
    predTitle: 'Season forecast', predNote: 'A simple Poisson model built from goals scored and conceded so far, with the remaining fixtures simulated 4,000 times. Just for fun.',
    myRankDist: 'Final position odds', champ: 'Title', avgRank: 'Avg. rank', expPts: 'Exp. pts', nextProbs: 'Remaining fixtures',
    win: 'W', draw: 'D', loss: 'L', GK: 'Goalkeepers', DF: 'Defenders', MF: 'Midfielders', FW: 'Forwards',
    dday: d => (d === 0 ? 'Today' : `D-${d}`), inHM: (h, m) => `in ${h}h ${m}m`, live: 'Kick-off time',
    close: 'Close', seasonOf: s => `${s} season`, vs: 'vs', made: 'Unofficial fan-made site',
    W: 'W', D: 'D', L: 'L',
    menu: 'More', compare: 'Compare', nowTable: 'Now', vsLast: 'Since last round', same: 'No change since last round',
    detail: 'Full standings', h2h: 'Head to head', theme: 'Switch theme', language: '한국어로 보기',
    leagueAll: 'League', topAssists: 'Top assists', assistUnit: 'assists', finished: 'Season complete', champion: 'Champions', finalRank: n => `Finished #${n}`,
    predDone: 'Every fixture has been played, so there is nothing left to forecast.',
    swipe: 'Swipe to see more', asc: 'Ascending', desc: 'Descending', ascLabel: 'Sorted ascending, tap for descending', descLabel: 'Sorted descending, tap for ascending',
    notices: 'Notices', noticeBoard: 'Notices', noNotices: 'No notices yet.', pinned: 'Pinned', isNew: 'NEW', kakaoAdd: 'Add KakaoTalk channel', detailLink: 'Details',
    news: 'News', latestNews: 'Latest news', back: 'Back to list', tagMatch: 'Match report', tagSeason: 'Season review', tagClub: 'Club news',
    autoNote: 'This article was written automatically from the match records.', noNews: 'No articles yet.',
    history: 'Past seasons', finalTable: 'Final table', playerRank: 'Player ranking', player: 'Player', gCol: 'G', aCol: 'A', apCol: 'Pts', noHistory: 'No past seasons recorded.',
    ytLatest: 'Latest on YouTube', ytChannel: 'Open the YouTube channel', matchVideos: 'Match videos',
    videos: 'Videos', latestVideos: 'Latest videos', watch: 'Watch', channel: 'Open the league video channel', noVideos: 'No videos added yet. The full list is on the league video channel.',
    rankLabel: 'Rank', winRate: 'Win rate', afterRound: n => `After round ${n}`,
  },
};
const t = k => I18N[lang][k];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);

// ===== 데이터 도우미 =====
const ME = CLUB.myTeam;
const teamName = id => (TEAMS[id] ? TEAMS[id][lang] || TEAMS[id].ko : id);
const crest = (id, cls = '') => (TEAMS[id]?.logo
  ? `<span class="crest has-logo ${cls}"><img src="${esc(TEAMS[id].logo)}" alt="" loading="lazy"></span>`
  : `<span class="crest ${cls}" style="--c:${esc(TEAMS[id]?.color || '#888')}">${esc(TEAMS[id]?.short || '?')}</span>`);
const kickoff = m => new Date(`${m.date}T${m.time || '00:00'}:00${CLUB.utcOffset}`);
const byDate = (a, b) => kickoff(a) - kickoff(b);
const isMine = m => m.home === ME || m.away === ME;
const fmtDate = d => new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { month: 'short', day: 'numeric', weekday: 'short' }).format(new Date(`${d}T00:00:00`));
const pct = x => `${Math.round(x * 100)}%`;
const played = () => MATCHES.filter(m => m.score).sort(byDate);
const upcoming = () => MATCHES.filter(m => !m.score).sort(byDate);

function computeTable(matches) {
  const rows = {};
  for (const id in TEAMS) rows[id] = { id, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] };
  for (const m of matches.filter(x => x.score).sort(byDate)) {
    const H = rows[m.home], A = rows[m.away];
    if (!H || !A) continue;
    const [h, a] = m.score;
    H.p++; A.p++; H.gf += h; H.ga += a; A.gf += a; A.ga += h;
    if (h > a) { H.w++; A.l++; H.pts += 3; H.form.push('W'); A.form.push('L'); }
    else if (h < a) { A.w++; H.l++; A.pts += 3; A.form.push('W'); H.form.push('L'); }
    else { H.d++; A.d++; H.pts++; A.pts++; H.form.push('D'); A.form.push('D'); }
  }
  return sortTable(Object.values(rows));
}
function sortTable(rows) {
  return rows.sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || teamName(x.id).localeCompare(teamName(y.id)));
}
// 공식 순위표(STANDINGS)가 있으면 그것을, 없으면 경기 결과로 계산한 표를 씁니다.
function standings() {
  const computed = computeTable(MATCHES);
  if (typeof STANDINGS === 'undefined' || !STANDINGS.length) return computed;
  const form = Object.fromEntries(computed.map(r => [r.id, r.form]));
  return sortTable(STANDINGS.filter(r => TEAMS[r.id]).map(r => ({ ...r, form: form[r.id] || [] })));
}
function rankHistory() {
  if (typeof RANK_HISTORY !== 'undefined' && RANK_HISTORY.length) return RANK_HISTORY.slice().sort((a, b) => a.round - b.round);
  const rounds = [...new Set(MATCHES.filter(m => m.score).map(m => m.round))].sort((a, b) => a - b);
  return rounds.map(r => ({ round: r, rank: computeTable(MATCHES.filter(m => m.round <= r)).findIndex(x => x.id === ME) + 1 }));
}
// 선수 기록: PLAYERS(선수별 득점·도움)가 있으면 그것을 쓰고, 없으면 경기별 scorers를 셉니다.
// scope: 'mine'(우리 팀) | 'all'(리그 전체), key: 'g'(득점) | 'a'(도움)
function scorers(scope = 'mine', key = 'g') {
  if (typeof PLAYERS !== 'undefined' && PLAYERS.length) {
    return PLAYERS.filter(p => (scope === 'all' || p.team === ME) && p[key] > 0)
      .map(p => ({ name: p.name, team: p.team, goals: p[key] }))
      .sort((x, y) => y.goals - x.goals || x.name.localeCompare(y.name));
  }
  if (key !== 'g') return [];
  const count = {};
  for (const m of MATCHES) for (const n of m.scorers || []) count[n] = (count[n] || 0) + 1;
  return Object.entries(count).map(([name, goals]) => ({ name, team: ME, goals })).sort((x, y) => y.goals - x.goals || x.name.localeCompare(y.name));
}

// ===== 예측 모델 (포아송) =====
let cache = null;
function model() {
  if (cache) return cache;
  const pl = played();
  const n = pl.length;
  const avgH = n ? pl.reduce((s, m) => s + m.score[0], 0) / n || 1.4 : 1.4;
  const avgA = n ? pl.reduce((s, m) => s + m.score[1], 0) / n || 1.2 : 1.2;
  const avg = (avgH + avgA) / 2;
  const K = 3; // 경기 수가 적을 때 평균 쪽으로 당겨 주는 보정
  const s = {};
  for (const r of computeTable(MATCHES)) s[r.id] = { att: (r.gf + K * avg) / ((r.p + K) * avg), def: (r.ga + K * avg) / ((r.p + K) * avg) };
  cache = { avgH, avgA, s, sim: null };
  return cache;
}
const lambdas = m => { const md = model(); return [md.avgH * md.s[m.home].att * md.s[m.away].def, md.avgA * md.s[m.away].att * md.s[m.home].def]; };
function pois(k, l) { let p = Math.exp(-l); for (let i = 1; i <= k; i++) p *= l / i; return p; }
function outcome(m) {
  const [lh, la] = lambdas(m);
  let w = 0, d = 0, l = 0;
  for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) {
    const p = pois(i, lh) * pois(j, la);
    if (i > j) w += p; else if (i === j) d += p; else l += p;
  }
  const sum = w + d + l;
  return { w: w / sum, d: d / sum, l: l / sum };
}
function rng32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
function simulate(runs = 4000) {
  const md = model();
  if (md.sim) return md.sim;
  const rnd = rng32(20260101);
  const draw = l => { const lim = Math.exp(-l); let k = 0, p = 1; for (;;) { p *= rnd(); if (p <= lim) return k; k++; } };
  const rem = upcoming().filter(m => TEAMS[m.home] && TEAMS[m.away]);
  const lam = rem.map(lambdas);
  const base = computeTable(MATCHES);
  const ids = base.map(b => b.id);
  const res = Object.fromEntries(ids.map(id => [id, { ranks: new Array(ids.length).fill(0), pts: 0 }]));
  for (let r = 0; r < runs; r++) {
    const T = Object.fromEntries(base.map(b => [b.id, { pts: b.pts, gd: b.gf - b.ga, gf: b.gf, tie: rnd() }]));
    rem.forEach((m, i) => {
      const h = draw(lam[i][0]), a = draw(lam[i][1]);
      T[m.home].gd += h - a; T[m.away].gd += a - h; T[m.home].gf += h; T[m.away].gf += a;
      if (h > a) T[m.home].pts += 3; else if (h < a) T[m.away].pts += 3; else { T[m.home].pts++; T[m.away].pts++; }
    });
    ids.slice().sort((x, y) => T[y].pts - T[x].pts || T[y].gd - T[x].gd || T[y].gf - T[x].gf || T[x].tie - T[y].tie)
      .forEach((id, i) => { res[id].ranks[i]++; res[id].pts += T[id].pts; });
  }
  md.sim = ids.map(id => ({
    id,
    dist: res[id].ranks.map(c => c / runs),
    champ: res[id].ranks[0] / runs,
    avgRank: res[id].ranks.reduce((s, c, i) => s + c * (i + 1), 0) / runs,
    pts: res[id].pts / runs,
  })).sort((a, b) => a.avgRank - b.avgRank);
  return md.sim;
}

// ===== 표 정렬 =====
// 표 머리글을 누르면 그 열로 정렬합니다. 처음 누르면 내림차순(큰 값 먼저), 한 번 더 누르면 오름차순.
// 순위·팀 이름 열은 처음 누를 때 오름차순입니다. 정렬 상태는 화면을 다시 그려도 유지됩니다.
const sortState = {};
const listAsc = { g: false, a: false };
const dirBtn = key => `<button class="dir-btn" type="button" data-listdir="${key}" aria-label="${listAsc[key] ? t('ascLabel') : t('descLabel')}">${listAsc[key] ? t('asc') : t('desc')} ${listAsc[key] ? '▲' : '▼'}</button>`;
function cellValue(td) {
  const txt = td.innerText.replace(/[▲▼★]/g, '').trim();
  if (txt.startsWith('<')) return 0.5; // '<1%'
  const n = parseFloat(txt.replace(/[^0-9.+-]/g, ''));
  return Number.isNaN(n) ? txt : n;
}
function sortDomTable(table) {
  const st = sortState[table.dataset.sort];
  const ths = [...table.tHead.rows[0].cells];
  ths.forEach((th, i) => {
    if ('nosort' in th.dataset) return;
    th.classList.add('sort-th');
    th.setAttribute('aria-sort', st && st.col === i ? (st.asc ? 'ascending' : 'descending') : 'none');
    th.dataset.arrow = st && st.col === i ? (st.asc ? '▲' : '▼') : '';
  });
  const body = table.tBodies[0];
  const rows = [...body.rows];
  rows.forEach((r, i) => { if (r.dataset.orig === undefined) r.dataset.orig = i; });
  if (!st) return;
  rows.sort((x, y) => {
    const a = cellValue(x.cells[st.col]), b = cellValue(y.cells[st.col]);
    const c = typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), 'ko');
    return (st.asc ? c : -c) || x.dataset.orig - y.dataset.orig;
  });
  rows.forEach(r => body.appendChild(r));
}
const applySorts = () => document.querySelectorAll('table.sortable').forEach(sortDomTable);
document.addEventListener('click', e => {
  const th = e.target.closest('table.sortable th');
  if (!th || 'nosort' in th.dataset) return;
  const table = th.closest('table');
  const col = th.cellIndex, key = table.dataset.sort, cur = sortState[key];
  const textFirst = col <= 1; // 순위·팀 열
  sortState[key] = cur && cur.col === col ? { col, asc: !cur.asc } : { col, asc: textFirst };
  sortDomTable(table);
});

// ===== 대문 =====
function bannerHtml() {
  const b = typeof BANNER !== 'undefined' ? BANNER : null;
  if (!b || b.show === false || !b.image) return '';
  const img = `<img src="${esc(b.image)}" ${b.small ? `srcset="${esc(b.small)} 1620w, ${esc(b.image)} 3240w" sizes="(max-width: 767px) 700px, 100vw"` : ''} alt="${esc(b.alt || '')}">`;
  const inner = b.link ? `<a href="${esc(b.link)}" target="_blank" rel="noopener">${img}</a>` : img;
  return `<section class="banner full"><div class="banner-track" id="bannerTrack">${inner}</div><p class="banner-hint">← ${t('swipe')} →</p></section>`;
}
// 휴대폰에서는 배너를 옆으로 밀어 보게 하고, 처음에는 가운데를 보여 줍니다.
function centerBanner() {
  const tr = document.getElementById('bannerTrack');
  if (!tr) return;
  const go = () => { tr.scrollLeft = (tr.scrollWidth - tr.clientWidth) / 2; };
  const img = tr.querySelector('img');
  if (img && !img.complete) img.addEventListener('load', go, { once: true });
  go();
}

// ===== 공지사항 =====
// 고정 글 먼저, 그다음 최신순. 각 글에 목록 위치(index)를 id로 붙여 상세 창에서 찾습니다.
const allNotices = () => (typeof NOTICES !== 'undefined' ? NOTICES : [])
  .map((n, i) => ({ ...n, id: i, body: [].concat(n.body || []) }))
  .filter(n => n.title)
  .sort((x, y) => (!!y.pinned - !!x.pinned) || (x.date < y.date ? 1 : x.date > y.date ? -1 : 0));
const isRecent = d => (Date.now() - new Date(`${d}T00:00:00${CLUB.utcOffset}`)) / 864e5 < 7;
const kakaoBtn = cls => ((CLUB.links || {}).kakao ? `<a class="kakao ${cls || ''}" href="${esc(CLUB.links.kakao)}" target="_blank" rel="noopener">💬 ${t('kakaoAdd')}</a>` : '');
const noticeItem = n => `<li><button type="button" data-notice="${n.id}">
    <span class="nt-tags">${n.pinned ? `<span class="tag solid">${t('pinned')}</span>` : ''}${isRecent(n.date) ? `<span class="tag">${t('isNew')}</span>` : ''}</span>
    <b>${esc(n.title)}</b><small>${fmtDate(n.date)}</small></button></li>`;
function noticeCard(limit) {
  const list = allNotices();
  const shown = limit ? list.slice(0, limit) : list;
  return `<section class="card full notice-card"><h2>${t('noticeBoard')}<span class="h2-tools">${kakaoBtn()}${limit && list.length ? `<a href="#notices">${t('more')}</a>` : ''}</span></h2>
    ${shown.length ? `<ul class="inbox-list plain">${shown.map(noticeItem).join('')}</ul>` : `<p class="empty">${t('noNotices')}</p>`}</section>`;
}
function openNotice(id) {
  const n = allNotices().find(x => x.id === Number(id));
  if (!n) return;
  const dlg = $('#teamDialog');
  dlg.dataset.kind = 'notice';
  dlg.innerHTML = `<div class="dlg-head"><div><span class="nt-tags">${n.pinned ? `<span class="tag solid">${t('pinned')}</span>` : ''}<span class="tag">${t('noticeBoard')}</span></span>
      <h2 id="teamDialogTitle" style="margin-top:6px">${esc(n.title)}</h2><span class="sub">${fmtDate(n.date)}</span></div>
      <button class="close" type="button" data-action="close" aria-label="${t('close')}">×</button></div>
    <div class="dlg-body notice-body">${n.body.map(p => `<p>${esc(p)}</p>`).join('')}
      ${n.link ? `<p><a class="btn" href="${esc(n.link)}" target="_blank" rel="noopener">${t('detailLink')} ↗</a></p>` : ''}
      ${kakaoBtn('block')}</div>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}

// ===== 영상 =====
const allVideos = () => (typeof VIDEOS !== 'undefined' ? VIDEOS : []).filter(v => v && v.url);
const videoMatch = v => (v.home && v.away ? MATCHES.find(m => m.date === v.date && m.home === v.home && m.away === v.away) : null);
const videoFor = m => allVideos().find(v => v.date === m.date && v.home === m.home && v.away === m.away);
function videoCard(v) {
  const m = videoMatch(v);
  const title = v.title || (m ? `${t('roundFull')(m.round)} · ${teamName(m.home)} ${m.score ? `${m.score[0]}:${m.score[1]}` : t('vs')} ${teamName(m.away)}` : t('videos'));
  const cover = v.thumb ? `<img src="${esc(v.thumb)}" alt="" loading="lazy">`
    : m ? `${crest(m.home, 'lg')}<b>${m.score ? `${m.score[0]} : ${m.score[1]}` : t('vs')}</b>${crest(m.away, 'lg')}` : '';
  return `<a class="video ${m && isMine(m) ? 'mine' : ''}" href="${esc(v.url)}" target="_blank" rel="noopener">
    <span class="cover">${cover}<i class="play" aria-hidden="true">▶</i></span>
    <span class="vt"><b>${esc(title)}</b><small>${fmtDate(v.date)}</small></span></a>`;
}
const ytVideos = () => (typeof YOUTUBE !== 'undefined' && YOUTUBE.videos ? YOUTUBE.videos : [])
  .map(v => ({ date: v.date, title: v.title, url: `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`, thumb: `https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg` }));
const ytBtn = () => ((CLUB.links || {}).youtube ? `<a class="btn" href="${esc(CLUB.links.youtube)}" target="_blank" rel="noopener">▶ ${t('ytChannel')} ↗</a>` : '');
const latestVideos = () => allVideos().slice().sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0));
const channelBtn = () => ((CLUB.links || {}).clip ? `<a class="btn" href="${esc(CLUB.links.clip)}" target="_blank" rel="noopener">▶ ${t('channel')} ↗</a>` : '');

// ===== 뉴스 =====
// 경기 기록에서 기사를 자동으로 만들고, data.js의 NEWS(직접 쓴 글)와 합쳐 최신순으로 돌려줍니다.
let newsId = null, newsOpen = false, pendingNews = false;
function josa(word, withFinal, noFinal) {
  const c = word.charCodeAt(word.length - 1);
  const has = c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 !== 0 : /[LMNlmn]$/.test(word);
  return word + (has ? withFinal : noFinal);
}
const numRo = n => `${n}${[0, 3, 6].includes(n % 10) ? '으로' : '로'}`;
const longDate = d => new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { month: 'long', day: 'numeric' }).format(new Date(`${d}T00:00:00`));
function buildNews() {
  const ko = lang === 'ko';
  const me = teamName(ME), league = CLUB.league[lang] || CLUB.league.ko;
  const mine = played().filter(isMine);
  const out = [];
  mine.forEach((m, i) => {
    const home = m.home === ME, opp = teamName(home ? m.away : m.home);
    const gf = m.score[home ? 0 : 1], ga = m.score[home ? 1 : 0];
    const table = computeTable(MATCHES.filter(x => x.score && kickoff(x) <= kickoff(m)));
    const rank = table.findIndex(r => r.id === ME) + 1, r = table[rank - 1];
    const next = mine[i + 1] || upcoming().find(isMine);
    const nextOpp = next ? teamName(next.home === ME ? next.away : next.home) : null;
    const res = gf > ga ? 'W' : gf < ga ? 'L' : 'D';
    const body = [];
    let title;
    if (ko) {
      title = `${me}, ${opp}전 ${gf}:${ga} ${res === 'W' ? (gf - ga >= 3 ? '완승' : '승리') : res === 'D' ? '무승부' : '패배'}`;
      body.push(`${josa(me, '이', '가')} ${longDate(m.date)} ${m.venue ? m.venue + '에서 열린 ' : ''}${league} ${m.round}라운드 경기에서 ${josa(opp, '을', '를')} 상대로 ${gf}:${numRo(ga)} ${res === 'W' ? '이겼다' : res === 'D' ? '비겼다' : '졌다'}.`);
      let line = `이 결과로 ${josa(me, '은', '는')} ${r.p}경기 ${r.w}승 ${r.d}무 ${r.l}패, 승점 ${numRo(r.pts)} 리그 ${rank}위에 자리했다.`;
      if (r.l === 0 && r.p >= 3) line += ` 개막 후 ${r.p}경기 연속 무패다.`;
      if (rank === 1 && table[1] && table[1].p) line += ` 2위 ${teamName(table[1].id)}에 승점 ${r.pts - table[1].pts}점 앞서 있다.`;
      body.push(line);
      body.push(next ? `다음 경기는 ${longDate(next.date)} ${nextOpp}전이다.` : `이 경기를 끝으로 ${me}의 ${CLUB.season} 시즌 리그 일정이 모두 끝났다.`);
    } else {
      title = `${me} ${res === 'W' ? 'beat' : res === 'D' ? 'draw with' : 'lose to'} ${opp} ${gf}-${ga}`;
      body.push(`${me} ${res === 'W' ? 'won' : res === 'D' ? 'drew' : 'lost'} ${gf}-${ga} against ${opp} in round ${m.round} of the ${league} on ${longDate(m.date)}${m.venue ? ` in ${m.venue}` : ''}.`);
      let line = `The result leaves ${me} #${rank} with ${r.pts} points from ${r.p} games (${r.w}W ${r.d}D ${r.l}L).`;
      if (r.l === 0 && r.p >= 3) line += ` They are unbeaten in ${r.p} games since the opening day.`;
      if (rank === 1 && table[1] && table[1].p) line += ` The gap to second-placed ${teamName(table[1].id)} is ${r.pts - table[1].pts} points.`;
      body.push(line);
      body.push(next ? `Next up: ${nextOpp} on ${longDate(next.date)}.` : `That was ${me}'s final league game of the ${CLUB.season} season.`);
    }
    out.push({ id: `m-${m.date}-${m.round}`, date: m.date, order: 1, tag: t('tagMatch'), title, body, match: m, auto: true });
  });
  if (mine.length && !upcoming().some(isMine)) {
    const st = standings(), rank = st.findIndex(r => r.id === ME) + 1, r = st[rank - 1], second = st[rank === 1 ? 1 : 0];
    const topG = scorers('mine', 'g')[0], topA = scorers('mine', 'a')[0];
    const body = [];
    let title;
    if (ko) {
      title = `${me}, ${CLUB.season} ${league} ${rank === 1 ? (r.l === 0 ? '무패 우승' : '우승') : rank + '위'}으로 시즌 마감`;
      body.push(`${josa(me, '이', '가')} ${CLUB.season} ${league}를 ${r.p}경기 ${r.w}승 ${r.d}무 ${r.l}패, 승점 ${numRo(r.pts)} 마쳤다. 최종 순위는 ${rank}위다.`);
      body.push(`시즌 동안 ${r.gf}골을 넣고 ${r.ga}골을 내줬다. 경기당 ${(r.gf / r.p).toFixed(1)}득점, ${(r.ga / r.p).toFixed(1)}실점이다.${second ? ` ${rank === 1 ? '2위' : '1위'} ${teamName(second.id)}${rank === 1 ? '에' : '와는'} 승점 ${Math.abs(r.pts - second.pts)}점 ${rank === 1 ? '앞섰다' : '차이였다'}.` : ''}`);
      if (topG) body.push(`팀 내 최다 득점은 ${topG.name}(${topG.goals}골)${topA ? `, 최다 도움은 ${topA.name}(${topA.goals}도움)` : ''}이다.`);
    } else {
      title = `${me} finish the ${CLUB.season} ${league} ${rank === 1 ? (r.l === 0 ? 'as unbeaten champions' : 'as champions') : `in #${rank}`}`;
      body.push(`${me} ended the ${CLUB.season} ${league} with ${r.w} wins, ${r.d} draws and ${r.l} losses from ${r.p} games, ${r.pts} points and a final position of #${rank}.`);
      body.push(`They scored ${r.gf} and conceded ${r.ga}, an average of ${(r.gf / r.p).toFixed(1)} for and ${(r.ga / r.p).toFixed(1)} against per game.${second ? ` The gap to ${teamName(second.id)} was ${Math.abs(r.pts - second.pts)} points.` : ''}`);
      if (topG) body.push(`Top scorer: ${topG.name} (${topG.goals}).${topA ? ` Most assists: ${topA.name} (${topA.goals}).` : ''}`);
    }
    out.push({ id: 'season', date: mine[mine.length - 1].date, order: 2, tag: t('tagSeason'), title, body, auto: true });
  }
  if (typeof NEWS !== 'undefined') NEWS.forEach((n, i) => out.push({ id: `n-${i}`, date: n.date, order: 3, tag: n.tag || t('tagClub'), title: n.title, body: [].concat(n.body || []), auto: false }));
  return out.sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : y.order - x.order));
}
const newsItem = n => `<li><button type="button" data-news="${esc(n.id)}"><span class="tag">${esc(n.tag)}</span><b>${esc(n.title)}</b><small>${fmtDate(n.date)}</small></button></li>`;

// ===== 화면 조각 =====
function probBar(m, perspective) {
  const o = outcome(m);
  // perspective 팀 기준으로 승/무/패를 보여 줍니다(없으면 홈 기준).
  const flip = perspective && m.away === perspective;
  const w = flip ? o.l : o.w, l = flip ? o.w : o.l;
  return `<div class="prob">
    <div class="prob-bar" role="img" aria-label="${t('win')} ${pct(w)}, ${t('draw')} ${pct(o.d)}, ${t('loss')} ${pct(l)}">
      <i class="w" style="width:${w * 100}%"></i><i class="d" style="width:${o.d * 100}%"></i><i class="l" style="width:${l * 100}%"></i>
    </div>
    <div class="prob-labels"><span>${t('win')} ${pct(w)}</span><span>${t('draw')} ${pct(o.d)}</span><span>${t('loss')} ${pct(l)}</span></div>
  </div>`;
}
function matchRow(m) {
  const mid = m.score ? `<b class="score">${m.score[0]} : ${m.score[1]}</b>` : `<span class="kick">${esc(m.time || '-')}</span>`;
  const sc = m.scorers && m.scorers.length ? ` · ⚽ ${esc(groupNames(m.scorers))}` : '';
  const vid = videoFor(m);
  return `<li class="match ${isMine(m) ? 'mine' : ''}">
    <button class="side home" type="button" data-team="${esc(m.home)}"><span class="nm">${esc(teamName(m.home))}</span>${crest(m.home)}</button>
    ${mid}
    <button class="side away" type="button" data-team="${esc(m.away)}">${crest(m.away)}<span class="nm">${esc(teamName(m.away))}</span></button>
    <div class="meta">${fmtDate(m.date)}${m.venue ? ' · ' + esc(m.venue) : ''}${sc}${vid ? ` <a class="watch" href="${esc(vid.url)}" target="_blank" rel="noopener">▶ ${t('watch')}</a>` : ''}</div>
  </li>`;
}
function groupNames(list) {
  const c = {};
  list.forEach(n => { c[n] = (c[n] || 0) + 1; });
  return Object.entries(c).map(([n, k]) => (k > 1 ? `${n}(${k})` : n)).join(', ');
}
const formChips = form => `<span class="form">${form.slice(-5).map(f => `<span class="chip ${f}">${t(f)}</span>`).join('')}</span>`;
let tableRound = null;
let statScope = 'mine';
let pastSeason = null;
let cmpA = ME, cmpB = null;
const usingOfficial = () => typeof STANDINGS !== 'undefined' && STANDINGS.length > 0;
const playedRounds = () => [...new Set(MATCHES.filter(m => m.score).map(m => m.round))].sort((a, b) => a - b);
// 기준 라운드(없으면 가장 최근 라운드) 직전 라운드까지의 순위: 순위 변동 화살표에 씁니다.
function prevRanks(upto) {
  const rounds = playedRounds();
  const last = upto || rounds[rounds.length - 1];
  const prev = rounds.filter(r => r < last).pop();
  if (prev === undefined) return {};
  return Object.fromEntries(computeTable(MATCHES.filter(m => m.round <= prev)).map((r, i) => [r.id, i + 1]));
}
function moveMark(now, before) {
  if (!before || now === before) return '';
  return now < before ? `<span class="mv up" title="▲${before - now}">▲</span>` : `<span class="mv down" title="▼${now - before}">▼</span>`;
}
function tableHtml(rows, compact, prev = {}) {
  return `<div class="table-wrap"><table class="sortable" data-sort="${compact ? 'mini' : 'standings'}">
    <thead><tr><th>${t('rankLabel')}</th><th class="team">${t('team')}</th><th>${t('p')}</th><th>${t('w')}</th><th>${t('d')}</th><th>${t('l')}</th>
      ${compact ? '' : `<th class="hide-sm">${t('gf')}</th><th class="hide-sm">${t('ga')}</th>`}
      <th>${t('gd')}</th><th>${t('pts')}</th>${compact ? '' : `<th class="hide-sm" data-nosort>${t('form')}</th>`}</tr></thead>
    <tbody>${rows.map((r, i) => {
      const gd = r.gf - r.ga;
      return `<tr class="${r.id === ME ? 'mine' : ''}"><td class="rk">${i + 1}${moveMark(i + 1, prev[r.id])}</td>
        <td class="team"><button type="button" data-team="${esc(r.id)}">${crest(r.id)}<span>${esc(teamName(r.id))}</span>${r.id === ME ? '<span class="star" aria-hidden="true">★</span>' : ''}</button></td>
        <td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td>${compact ? '' : `<td class="hide-sm">${r.gf}</td><td class="hide-sm">${r.ga}</td>`}
        <td class="${gd > 0 ? 'pos' : gd < 0 ? 'neg' : ''}">${gd > 0 ? '+' : ''}${gd}</td><td class="pts">${r.pts}</td>${compact ? '' : `<td class="hide-sm">${formChips(r.form)}</td>`}</tr>`;
    }).join('')}</tbody></table></div>`;
}
function rankChart() {
  const hist = rankHistory();
  if (hist.length < 2) return '';
  const n = Math.max(Object.keys(TEAMS).length, ...hist.map(h => h.rank));
  const W = 640, H = 190, L = 34, R = 16, T = 22, B = 26;
  const x = i => L + (hist.length === 1 ? 0 : i * (W - L - R) / (hist.length - 1));
  const y = rank => T + (rank - 1) * (H - T - B) / Math.max(n - 1, 1);
  const ticks = [...new Set([1, Math.ceil(n / 2), n])];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('rankTrend')}: ${hist.map(h => `${t('roundFull')(h.round)} ${t('rankUnit')(h.rank)}`).join(', ')}">
    ${ticks.map(k => `<line class="gridline" x1="${L}" x2="${W - R}" y1="${y(k)}" y2="${y(k)}"/><text x="${L - 8}" y="${y(k) + 4}" text-anchor="end">${k}</text>`).join('')}
    <polyline class="line" points="${hist.map((h, i) => `${x(i)},${y(h.rank)}`).join(' ')}"/>
    ${hist.map((h, i) => `<circle class="dot" cx="${x(i)}" cy="${y(h.rank)}" r="4.5"/><text class="val" x="${x(i)}" y="${y(h.rank) - 10}" text-anchor="middle">${h.rank}</text><text x="${x(i)}" y="${H - 6}" text-anchor="middle">${t('round')}${h.round}</text>`).join('')}
  </svg>`;
}
function countdownText(m) {
  const diff = kickoff(m) - Date.now();
  if (diff <= 0) return t('live');
  const days = Math.floor(diff / 864e5);
  if (days >= 1) return t('dday')(days);
  return t('inHM')(Math.floor(diff / 36e5), Math.floor(diff % 36e5 / 6e4));
}

// ===== 화면 =====
const views = {
  home() {
    const next = upcoming().find(isMine);
    const last = played().filter(isMine).pop();
    const st = standings();
    const rankOf = id => st.findIndex(r => r.id === id) + 1;
    const hist = rankHistory();
    const nowR = hist.length ? hist[hist.length - 1].rank : rankOf(ME);
    const before = hist.length > 1 ? hist[hist.length - 2].rank : null;
    const top = scorers().slice(0, 5);
    const side = id => `<button class="hero-team" type="button" data-team="${esc(id)}">${crest(id, 'xl')}<span>${esc(teamName(id))}</span><small>${t('rankUnit')(rankOf(id))}</small></button>`;
    const hero = next ? `<section class="card full hero"><h2>${t('next')} · ${t('roundFull')(next.round)}</h2>
        <div class="hero-teams">${side(next.home)}
          <div class="hero-mid"><span class="cd" id="countdown">${countdownText(next)}</span><span class="when">${fmtDate(next.date)} ${esc(next.time || '')}</span><span class="when">${esc(next.venue || '')}</span></div>
          ${side(next.away)}</div>${probBar(next, ME)}</section>`
      : seasonCard(st, rankOf(ME));
    const move = before == null ? '' : before === nowR ? t('same')
      : `${t('vsLast')} <b class="${nowR < before ? 'up' : 'down'}">${nowR < before ? '▲' : '▼'}${Math.abs(before - nowR)}</b> ${t('rankUnit')(before)} → ${t('rankUnit')(nowR)}`;
    return `<div class="grid">${bannerHtml()}${hero}
      ${noticeCard(3)}
      <div class="strip full"><span class="badge">${t('rankUnit')(rankOf(ME))}</span><span>${move}</span></div>
      ${(n => (n.length ? `<section class="card full"><h2>${t('latestNews')}<a href="#news">${t('more')}</a></h2><ul class="inbox-list plain">${n.map(newsItem).join('')}</ul></section>` : ''))(buildNews().slice(0, 3))}
      ${(v => (v.length ? `<section class="card full"><h2>${esc(YOUTUBE.name || 'YouTube')} · ${t('ytLatest')}<a href="#videos">${t('more')}</a></h2><div class="video-grid four">${v.map(videoCard).join('')}</div></section>` : ''))(ytVideos().slice(0, 4))}
      ${(v => (v.length ? `<section class="card full"><h2>${t('latestVideos')}<a href="#videos">${t('more')}</a></h2><div class="video-grid">${v.map(videoCard).join('')}</div></section>` : ''))(latestVideos().slice(0, 3))}
      <section class="card full flush">${tableHtml(st, true, usingOfficial() ? {} : prevRanks())}<a class="more-link" href="#table">${t('detail')} ›</a></section>
      <section class="card"><h2>${t('last')}<a href="#matches">${t('more')}</a></h2>${last ? `<ul class="matches">${matchRow(last)}</ul>` : `<p class="empty">${t('noLast')}</p>`}
        <h2 style="margin-top:16px">${t('recent')}</h2>${formChips(st[rankOf(ME) - 1]?.form || [])}</section>
      <section class="card"><h2>${t('topScorers')}<a href="#stats">${t('more')}</a></h2>${top.length ? scorerList(top, top[0].goals) : `<p class="empty">${t('noScorers')}</p>`}</section>
    </div>`;
  },
  news() {
    const list = buildNews();
    if (!list.length) return `<h1 class="page-title">${t('news')}</h1><section class="card"><p class="empty">${t('noNews')}</p></section>`;
    const cur = list.find(n => n.id === newsId) || list[0];
    return `<h1 class="page-title">${t('news')}</h1><div class="inbox ${newsOpen ? 'reading' : ''}">
      <ul class="inbox-list">${list.map(n => newsItem(n).replace('<button ', `<button aria-current="${n.id === cur.id}" `)).join('')}</ul>
      <article class="card reader"><button class="btn back" type="button" data-action="news-back">‹ ${t('back')}</button>
        <span class="tag">${esc(cur.tag)}</span><h3 class="headline">${esc(cur.title)}</h3><p class="sub">${fmtDate(cur.date)}</p>
        ${cur.body.map(p => `<p>${esc(p)}</p>`).join('')}
        ${cur.match ? `<ul class="matches">${matchRow(cur.match)}</ul>` : ''}
        ${cur.auto ? `<p class="sub note">${t('autoNote')}</p>` : ''}</article></div>`;
  },
  notices() {
    return `<h1 class="page-title">${t('noticeBoard')}</h1><div class="grid">${noticeCard(0)}</div>`;
  },
  videos() {
    const list = latestVideos(), yt = ytVideos();
    return `<h1 class="page-title">${t('videos')}</h1>
      ${yt.length ? `<div class="toolbar"><h2 class="section-title" style="margin:0">${esc(YOUTUBE.name || 'YouTube')} · ${t('ytLatest')}</h2>${ytBtn()}</div><div class="video-grid">${yt.map(videoCard).join('')}</div>` : ''}
      <div class="toolbar" style="margin-top:26px"><h2 class="section-title" style="margin:0">${t('matchVideos')}</h2>${channelBtn()}</div>
      ${list.length ? `<div class="video-grid">${list.map(videoCard).join('')}</div>` : `<section class="card"><p class="empty">${t('noVideos')}</p></section>`}`;
  },
  table() {
    const rounds = playedRounds();
    const sel = rounds.includes(tableRound) ? tableRound : null;
    const rows = sel ? computeTable(MATCHES.filter(m => m.round <= sel)) : standings();
    const prev = !sel && usingOfficial() ? {} : prevRanks(sel || undefined);
    const chart = rankChart();
    const picker = rounds.length ? `<div class="picker" role="group" aria-label="${t('roundFull')('')}">
        <button type="button" data-round="" aria-pressed="${!sel}">${t('nowTable')}</button>
        ${rounds.slice().reverse().map(r => `<button type="button" data-round="${r}" aria-pressed="${sel === r}">${t('round')}${r}</button>`).join('')}</div>` : '';
    return `<h1 class="page-title">${t('standings')}</h1>${picker}
      ${sel ? `<p class="sub" style="margin-bottom:10px">${t('afterRound')(sel)}</p>` : ''}
      <section class="card flush">${tableHtml(rows, false, prev)}</section>
      ${chart ? `<section class="card" style="margin-top:16px"><h2>${esc(teamName(ME))} · ${t('rankTrend')}</h2>${chart}</section>` : ''}`;
  },
  matches() {
    const pick = list => (onlyMine ? list.filter(isMine) : list);
    const group = (list, desc) => {
      const by = {};
      list.forEach(m => { (by[m.round] = by[m.round] || []).push(m); });
      const keys = Object.keys(by).map(Number).sort((a, b) => (desc ? b - a : a - b));
      return keys.map(r => `<div class="round"><p class="round-head"><span>${t('roundFull')(r)}</span><span>${fmtDate(by[r][0].date)}</span></p><ul class="matches">${by[r].map(matchRow).join('')}</ul></div>`).join('');
    };
    const up = pick(upcoming()), done = pick(played());
    return `<h1 class="page-title">${t('matches')}</h1>
      <div class="toolbar">
        <div class="seg" role="group"><button type="button" data-filter="mine" aria-pressed="${onlyMine}">${t('mine')}</button><button type="button" data-filter="all" aria-pressed="${!onlyMine}">${t('all')}</button></div>
        ${upcoming().some(isMine) ? `<button class="btn" type="button" data-action="ics">📅 ${t('ics')}</button>` : ''}
      </div>
      <h2 class="section-title">${t('upcoming')}</h2><section class="card">${up.length ? group(up, false) : `<p class="empty">${t('noNext')}</p>`}</section>
      <h2 class="section-title">${t('results')}</h2><section class="card">${done.length ? group(done, true) : `<p class="empty">${t('noLast')}</p>`}</section>`;
  },
  stats() {
    const mine = played().filter(isMine);
    const me = standings().find(r => r.id === ME) || { p: 0, gf: 0, ga: 0 };
    const gfga = m => (m.home === ME ? m.score : [m.score[1], m.score[0]]);
    const clean = mine.filter(m => gfga(m)[1] === 0).length;
    const big = mine.map(m => ({ m, diff: gfga(m)[0] - gfga(m)[1] })).filter(x => x.diff > 0).sort((x, y) => y.diff - x.diff)[0];
    const all = statScope === 'all';
    const board = key => {
      const list = scorers(statScope, key).slice(0, all ? 15 : 50);
      return list.length ? scorerList(list, list[0].goals, all, listAsc[key]) : `<p class="empty">${t('noScorers')}</p>`;
    };
    return `<h1 class="page-title">${t('stats')}</h1>
      <section class="card"><div class="stats">
        <div class="stat"><b>${me.p ? (me.gf / me.p).toFixed(1) : '-'}</b><span>${t('perGame')}</span></div>
        <div class="stat"><b>${me.p ? (me.ga / me.p).toFixed(1) : '-'}</b><span>${t('concede')}</span></div>
        <div class="stat"><b>${clean}</b><span>${t('clean')}</span></div>
        <div class="stat"><b>${big ? `${gfga(big.m)[0]}:${gfga(big.m)[1]}` : '-'}</b><span>${t('bigWin')}</span></div>
      </div></section>
      <div class="toolbar" style="margin-top:16px"><div class="seg" role="group">
        <button type="button" data-scope="mine" aria-pressed="${!all}">${t('mine')}</button><button type="button" data-scope="all" aria-pressed="${all}">${t('leagueAll')}</button></div></div>
      <div class="grid">
        <section class="card"><h2>${t('topScorers')}${dirBtn('g')}</h2>${board('g')}</section>
        <section class="card"><h2>${t('topAssists')}${dirBtn('a')}</h2>${board('a')}</section>
      </div>`;
  },
  predict() {
    if (!upcoming().length) return `<h1 class="page-title">${t('predTitle')}</h1><section class="card"><p class="empty">${t('predDone')}</p></section>`;
    const sim = simulate();
    const me = sim.find(s => s.id === ME);
    const maxP = Math.max(...me.dist, 0.01);
    const mine = upcoming().filter(isMine);
    return `<h1 class="page-title">${t('predTitle')}</h1><p class="sub" style="margin-bottom:14px">${t('predNote')}</p>
      <div class="grid">
      <section class="card"><h2>${esc(teamName(ME))} · ${t('myRankDist')}</h2>
        <div class="dist">${me.dist.map((p, i) => `<div class="col"><b>${p >= 0.005 ? pct(p) : ''}</b><i style="height:${p / maxP * 70}%"></i><span>${i + 1}</span></div>`).join('')}</div></section>
      <section class="card"><h2>${t('standings')}</h2><div class="table-wrap"><table class="sortable" data-sort="predict">
        <thead><tr><th class="team">${t('team')}</th><th>${t('champ')}</th><th>${t('avgRank')}</th><th>${t('expPts')}</th></tr></thead>
        <tbody>${sim.map(s => `<tr class="${s.id === ME ? 'mine' : ''}"><td class="team"><button type="button" data-team="${esc(s.id)}">${crest(s.id)}<span>${esc(teamName(s.id))}</span></button></td><td>${s.champ < 0.005 && s.champ > 0 ? '<1%' : pct(s.champ)}</td><td>${s.avgRank.toFixed(1)}</td><td class="pts">${s.pts.toFixed(1)}</td></tr>`).join('')}</tbody></table></div></section>
      <section class="card full"><h2>${t('nextProbs')}</h2>${mine.length ? mine.map(m => `<div class="pred"><div class="pred-head"><span>${esc(teamName(m.home))} ${t('vs')} ${esc(teamName(m.away))}</span><small>${fmtDate(m.date)}</small></div>${probBar(m, ME)}</div>`).join('') : `<p class="empty">${t('noNext')}</p>`}</section>
      </div>`;
  },
  squad() {
    const hasPlayers = typeof PLAYERS !== 'undefined' && PLAYERS.length;
    const list = hasPlayers ? PLAYERS.filter(p => p.team === ME) : (typeof SQUAD !== 'undefined' ? SQUAD : []);
    const card = p => {
      const rec = [p.g ? `${p.g} ${t('goals')}` : '', p.a ? `${p.a} ${t('assistUnit')}` : ''].filter(Boolean).join(' · ');
      return `<div class="player"><span class="no">${p.no}</span><div><b>${esc(p.name)}</b>${rec ? `<small>${rec}</small>` : ''}</div></div>`;
    };
    const byNo = (x, y) => x.no - y.no || x.name.localeCompare(y.name);
    if (!list.some(p => p.pos)) return `<h1 class="page-title">${t('squad')} <span class="sub">${list.length}</span></h1><div class="squad">${list.slice().sort(byNo).map(card).join('')}</div>`;
    return `<h1 class="page-title">${t('squad')}</h1>${['GK', 'DF', 'MF', 'FW'].map(pos => {
      const group = list.filter(p => p.pos === pos).sort(byNo);
      return group.length ? `<h2 class="section-title">${t(pos)}</h2><div class="squad">${group.map(card).join('')}</div>` : '';
    }).join('')}`;
  },
  history() {
    const all = typeof PAST_SEASONS !== 'undefined' ? PAST_SEASONS : [];
    if (!all.length) return `<h1 class="page-title">${t('history')}</h1><section class="card"><p class="empty">${t('noHistory')}</p></section>`;
    const s = all.find(x => x.season === pastSeason) || all[0];
    const myName = TEAMS[ME].ko;
    const rows = s.table.slice().sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf);
    let rank = 0, prev = null;
    return `<h1 class="page-title">${t('history')}</h1>
      <div class="picker">${all.map(x => `<button type="button" data-season="${esc(x.season)}" aria-pressed="${x === s}">${esc(x.season)}</button>`).join('')}</div>
      <section class="card flush"><div class="table-wrap"><table class="sortable" data-sort="past-teams">
        <thead><tr><th>${t('rankLabel')}</th><th class="team">${t('team')}</th><th>${t('p')}</th><th>${t('w')}</th><th>${t('d')}</th><th>${t('l')}</th><th class="hide-sm">${t('gf')}</th><th class="hide-sm">${t('ga')}</th><th>${t('gd')}</th><th>${t('pts')}</th></tr></thead>
        <tbody>${rows.map((r, i) => { const gd = r.gf - r.ga; return `<tr class="${r.team === myName ? 'mine' : ''}"><td class="rk">${i + 1}</td><td class="team"><b>${esc(r.team)}</b>${r.team === myName ? ' <span class="star" aria-hidden="true">★</span>' : ''}</td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td class="hide-sm">${r.gf}</td><td class="hide-sm">${r.ga}</td><td class="${gd > 0 ? 'pos' : gd < 0 ? 'neg' : ''}">${gd > 0 ? '+' : ''}${gd}</td><td class="pts">${r.pts}</td></tr>`; }).join('')}</tbody></table></div></section>
      ${s.players && s.players.length ? `<h2 class="section-title">${t('playerRank')}</h2><section class="card flush"><div class="table-wrap"><table class="sortable" data-sort="past-players">
        <thead><tr><th>${t('rankLabel')}</th><th class="team">${t('player')}</th><th>${t('gCol')}</th><th>${t('aCol')}</th><th>${t('apCol')}</th><th class="hide-sm">${t('p')}</th></tr></thead>
        <tbody>${s.players.slice().sort((x, y) => y.g - x.g).map((p, i) => { if (p.g !== prev) { rank = i + 1; prev = p.g; } return `<tr class="${p.team === myName ? 'mine' : ''}"><td class="rk">${rank}</td><td class="team"><b>${esc(p.name)}</b> <small class="sub">${esc(p.team)}</small></td><td class="pts">${p.g}</td><td>${p.a}</td><td>${p.ap}</td><td class="hide-sm">${p.apps}</td></tr>`; }).join('')}</tbody></table></div></section>` : ''}`;
  },
  compare() {
    const ids = Object.keys(TEAMS);
    if (!TEAMS[cmpA]) cmpA = ME;
    if (!TEAMS[cmpB] || cmpB === cmpA) {
      const next = upcoming().find(m => m.home === cmpA || m.away === cmpA);
      cmpB = next ? (next.home === cmpA ? next.away : next.home) : ids.find(i => i !== cmpA);
    }
    const st = standings();
    const row = id => st.find(r => r.id === id) || { p: 0, w: 0, gf: 0, ga: 0, pts: 0 };
    const A = row(cmpA), B = row(cmpB);
    const per = (v, p) => (p ? v / p : 0);
    // [이름, A 값, B 값, 표시 형식, 낮을수록 좋은 지표인지]
    const metrics = [
      [t('rankLabel'), st.indexOf(A) + 1, st.indexOf(B) + 1, v => t('rankUnit')(v), true],
      [t('pts'), A.pts, B.pts, v => v, false],
      [t('perGame'), per(A.gf, A.p), per(B.gf, B.p), v => v.toFixed(1), false],
      [t('concede'), per(A.ga, A.p), per(B.ga, B.p), v => v.toFixed(1), true],
      [t('winRate'), per(A.w, A.p), per(B.w, B.p), v => pct(v), false],
    ];
    const opts = sel => ids.map(id => `<option value="${esc(id)}" ${id === sel ? 'selected' : ''}>${esc(teamName(id))}</option>`).join('');
    const h2h = MATCHES.filter(m => (m.home === cmpA && m.away === cmpB) || (m.home === cmpB && m.away === cmpA)).sort(byDate);
    return `<h1 class="page-title">${t('compare')}</h1>
      <section class="card"><div class="cmp-head">
          <label>${crest(cmpA, 'lg')}<select data-cmp="a" aria-label="${t('team')} 1">${opts(cmpA)}</select></label>
          <span class="sub">${t('vs')}</span>
          <label>${crest(cmpB, 'lg')}<select data-cmp="b" aria-label="${t('team')} 2">${opts(cmpB)}</select></label></div>
        ${metrics.map(([name, a, b, fmt, low]) => {
          const sum = a + b || 1;
          const wa = low ? b / sum : a / sum;
          const better = a === b ? 0 : (a > b) !== low ? 1 : 2;
          return `<div class="cmp-row"><b class="${better === 1 ? 'best' : ''}">${fmt(a)}</b><span>${name}</span><b class="${better === 2 ? 'best' : ''}">${fmt(b)}</b>
            <div class="cmp-bar"><i style="width:${wa * 100}%;background:${esc(TEAMS[cmpA].color)}"></i><i style="width:${(1 - wa) * 100}%;background:${esc(TEAMS[cmpB].color)}"></i></div></div>`;
        }).join('')}</section>
      <h2 class="section-title">${t('h2h')}</h2>
      <section class="card">${h2h.length ? `<ul class="matches">${h2h.map(matchRow).join('')}</ul>` : `<p class="empty">${t('noLast')}</p>`}</section>`;
  },
};
function scorerList(list, max, showTeam, asc) {
  let rank = 0, prev = null;
  const items = list.map((s, i) => {
    if (s.goals !== prev) { rank = i + 1; prev = s.goals; }
    const who = showTeam && s.team ? `<span class="who">${crest(s.team)}<span>${esc(s.name)}<small>${esc(teamName(s.team))}</small></span></span>` : `<span>${esc(s.name)}</span>`;
    return `<li class="${showTeam && s.team === ME ? 'mine' : ''}"><span class="pos">${rank}</span>${who}<span><span class="bar" style="display:block;width:${s.goals / max * 100}%"></span></span><span class="val">${s.goals}</span></li>`;
  });
  return `<ol class="rank-list">${(asc ? items.reverse() : items).join('')}</ol>`;
}

// 남은 경기가 없을 때 메인 맨 위에 보여 주는 시즌 결산 카드
function seasonCard(st, rank) {
  const r = st[rank - 1] || { p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
  return `<section class="card full hero"><h2>${t('seasonOf')(CLUB.season)} · ${t('finished')}</h2>
    <div class="final">${crest(ME, 'xl')}<div><strong>${rank === 1 ? t('champion') : t('finalRank')(rank)}</strong>
      <span>${r.p}${t('p')} ${r.w}${t('w')} ${r.d}${t('d')} ${r.l}${t('l')} · ${t('pts')} ${r.pts}</span><span>${t('gf')} ${r.gf} · ${t('ga')} ${r.ga}</span></div></div></section>`;
}

// ===== 팀 상세 =====
function openTeam(id) {
  if (!TEAMS[id]) return;
  const st = standings();
  const r = st.find(x => x.id === id);
  const list = MATCHES.filter(m => m.home === id || m.away === id).sort(byDate);
  const dlg = $('#teamDialog');
  dlg.innerHTML = `<div class="dlg-head">${crest(id, 'lg')}<div><h2 id="teamDialogTitle">${esc(teamName(id))}</h2><span class="sub">${t('rankUnit')(st.indexOf(r) + 1)} · ${r.w}${t('w')} ${r.d}${t('d')} ${r.l}${t('l')}</span></div>
      <button class="close" type="button" data-action="close" aria-label="${t('close')}">×</button></div>
    <div class="dlg-body"><div class="stats">
      <div class="stat"><b>${r.pts}</b><span>${t('pts')}</span></div><div class="stat"><b>${r.gf}</b><span>${t('gf')}</span></div>
      <div class="stat"><b>${r.ga}</b><span>${t('ga')}</span></div><div class="stat"><b>${formChips(r.form) || '-'}</b><span>${t('recent')}</span></div>
    </div><ul class="matches">${list.map(matchRow).join('')}</ul></div>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}

// ===== 캘린더 내보내기 =====
function downloadICS() {
  const p2 = n => String(n).padStart(2, '0');
  const stamp = d => `${d.getUTCFullYear()}${p2(d.getUTCMonth() + 1)}${p2(d.getUTCDate())}T${p2(d.getUTCHours())}${p2(d.getUTCMinutes())}00Z`;
  const clean = s => String(s).replace(/([\\;,])/g, '\\$1').replace(/\n/g, ' ');
  const events = upcoming().filter(isMine).map(m => {
    const s = kickoff(m), e = new Date(+s + (CLUB.matchMinutes || 90) * 6e4);
    return ['BEGIN:VEVENT', `UID:${m.date}-${m.home}-${m.away}@club-site`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(s)}`, `DTEND:${stamp(e)}`,
      `SUMMARY:${clean(`${teamName(m.home)} vs ${teamName(m.away)}`)}`, `LOCATION:${clean(m.venue || '')}`, 'END:VEVENT'].join('\r\n');
  });
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//club-site//KO', 'CALSCALE:GREGORIAN', ...events, 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  a.download = `${ME}-fixtures.ics`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ===== 그리기·이벤트 =====
const TABS = ['home', 'notices', 'news', 'videos', 'table', 'matches', 'stats', 'predict', 'compare', 'squad', 'history'];
const BOTTOM = ['home', 'news', 'table', 'matches'];
const ICONS = {
  home: 'M4 11.500 12 4l8 7.500V20h-5.500v-5h-5v5H4z',
  table: 'M5 20V10M12 20V4M19 20v-7',
  matches: 'M4 9h16M8 3v4M16 3v4M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
  stats: 'm12 3 2.700 5.600 6.100.900-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.900z',
  menu: 'M5 12h.010M12 12h.010M19 12h.010',
  news: 'M5 4h11l3 3v13H5zM8 9h8M8 13h8M8 17h5',
  predict: 'm4 19 5-6 4 3 7-9',
  notices: 'M4 10v4h3l6 4V6l-6 4H4zM16.500 9a4 4 0 0 1 0 6',
  videos: 'M4 6h16v12H4zM10 9.500v5l4.500-2.500z',
  history: 'M12 7v5l3 2M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4',
  compare: 'M8 4v16M16 4v16M4 8h4M16 16h4',
  squad: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-6 8-6s7 2 8 6',
};
const icon = k => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="${k === 'menu' ? 3 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[k]}"/></svg>`;
const current = () => { const h = location.hash.slice(1); return TABS.includes(h) ? h : 'home'; };

function render() {
  const cur = current();
  document.documentElement.lang = lang;
  document.title = `${teamName(ME)} | ${CLUB.league[lang] || CLUB.league.ko}`;
  $('#brandCrest').outerHTML = crest(ME, 'lg').replace('class="crest', 'id="brandCrest" class="crest');
  $('#brandName').textContent = teamName(ME);
  $('#brandSub').textContent = `${CLUB.league[lang] || CLUB.league.ko} · ${t('seasonOf')(CLUB.season)}`;
  $('#langBtn').textContent = lang === 'ko' ? 'EN' : '한';
  $('#tabs').innerHTML = TABS.map(k => `<a href="#${k}" ${k === cur ? 'aria-current="page"' : ''}>${t(k)}</a>`).join('');
  $('#bottomNav').innerHTML = BOTTOM.map(k => `<a href="#${k}" ${k === cur ? 'aria-current="page"' : ''}>${icon(k)}<span>${t(k)}</span></a>`).join('')
    + `<button type="button" data-action="menu" ${BOTTOM.includes(cur) ? '' : 'aria-current="page"'}>${icon('menu')}<span>${t('menu')}</span></button>`;
  const me = standings().find(r => r.id === ME);
  const myRank = standings().findIndex(r => r.id === ME) + 1;
  $('#sideNav').innerHTML = `<a class="side-brand" href="#home">${crest(ME, 'lg')}<span><strong>${esc(teamName(ME))}</strong><small>${esc(CLUB.league[lang] || CLUB.league.ko)} · ${esc(CLUB.season)}</small></span></a>
    <nav class="side-nav" aria-label="${t('menu')}">${TABS.map(k => `<a href="#${k}" ${k === cur ? 'aria-current="page"' : ''}>${icon(k)}<span>${t(k)}</span></a>`).join('')}</nav>
    <div class="side-foot">
      ${(CLUB.links || {}).youtube ? `<a href="${esc(CLUB.links.youtube)}" target="_blank" rel="noopener">YouTube ↗</a>` : ''}
      ${(CLUB.links || {}).instagram ? `<a href="${esc(CLUB.links.instagram)}" target="_blank" rel="noopener">Instagram ↗</a>` : ''}
      <button type="button" data-action="lang">${t('language')}</button><button type="button" data-action="theme">${t('theme')}</button></div>`;
  $('#ctxBar').innerHTML = me ? `${CLUB.leagueLogo ? `<img class="league-logo" src="${esc(CLUB.leagueLogo)}" alt="${esc(CLUB.league[lang] || CLUB.league.ko)}">` : ''}<b>${esc(teamName(ME))}</b><span>${t('rankUnit')(myRank)}</span><span>${t('pts')} ${me.pts}</span><span>${me.p}${t('p')} ${me.w}${t('w')} ${me.d}${t('d')} ${me.l}${t('l')}</span><span>${t('gf')} ${me.gf} · ${t('ga')} ${me.ga}</span>` : '';
  const note = $('#sampleNotice');
  note.hidden = !CLUB.sample; note.textContent = t('sample');
  const links = CLUB.links || {};
  [['#ytLink', links.youtube], ['#igLink', links.instagram]].forEach(([sel, url]) => { const a = $(sel); a.hidden = !url; if (url) a.href = url; });
  $('#view').innerHTML = views[cur]();
  if (cur === 'home') centerBanner();
  applySorts();
  $('#foot').innerHTML = `${esc(teamName(ME))} · ${t('made')}<br>${links.youtube ? `<a href="${esc(links.youtube)}" target="_blank" rel="noopener">YouTube</a>` : ''}${links.instagram ? `<a href="${esc(links.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ''}`;
}
function openMenu() {
  const links = CLUB.links || {};
  const dlg = $('#teamDialog');
  dlg.dataset.kind = 'menu';
  dlg.innerHTML = `<div class="dlg-head"><h2 id="teamDialogTitle">${t('menu')}</h2><button class="close" type="button" data-action="close" aria-label="${t('close')}">×</button></div>
    <div class="dlg-body menu">
      ${['notices', 'videos', 'stats', 'predict', 'compare', 'squad', 'history'].map(k => `<a href="#${k}">${t(k)}</a>`).join('')}
      ${links.youtube ? `<a href="${esc(links.youtube)}" target="_blank" rel="noopener">YouTube ↗</a>` : ''}
      ${links.instagram ? `<a href="${esc(links.instagram)}" target="_blank" rel="noopener">Instagram ↗</a>` : ''}
      <button type="button" data-action="lang">${t('language')}</button>
      <button type="button" data-action="theme">${t('theme')}</button>
    </div>`;
  if (!dlg.open) dlg.showModal();
}
function toggleLang() { lang = lang === 'ko' ? 'en' : 'ko'; store.set('club-lang', lang); render(); if ($('#teamDialog').open && $('#teamDialog').dataset.kind === 'menu') openMenu(); }
function toggleTheme() {
  const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  store.set('club-theme', dark ? 'dark' : 'light');
}
document.addEventListener('click', e => {
  const dlg = $('#teamDialog');
  const el = e.target.closest('[data-team],[data-action],[data-filter],[data-round],[data-scope],[data-news],[data-season],[data-notice],[data-listdir]');
  if (!el) { if (e.target === dlg) dlg.close(); return; }
  if (el.dataset.news) {
    newsId = el.dataset.news; newsOpen = true;
    if (current() === 'news') { render(); window.scrollTo(0, 0); } else { pendingNews = true; location.hash = 'news'; }
  }
  else if (el.dataset.action === 'news-back') { newsOpen = false; render(); }
  else if (el.dataset.listdir) { listAsc[el.dataset.listdir] = !listAsc[el.dataset.listdir]; render(); }
  else if ('notice' in el.dataset) openNotice(el.dataset.notice);
  else if (el.dataset.team) { dlg.dataset.kind = 'team'; openTeam(el.dataset.team); }
  else if (el.dataset.action === 'close') dlg.close();
  else if (el.dataset.action === 'ics') downloadICS();
  else if (el.dataset.action === 'menu') openMenu();
  else if (el.dataset.action === 'lang') toggleLang();
  else if (el.dataset.action === 'theme') toggleTheme();
  else if (el.dataset.filter) { onlyMine = el.dataset.filter === 'mine'; store.set('club-only-mine', onlyMine ? '1' : '0'); render(); }
  else if (el.dataset.season) { pastSeason = el.dataset.season; render(); }
  else if (el.dataset.scope) { statScope = el.dataset.scope; render(); }
  else if ('round' in el.dataset) { tableRound = el.dataset.round ? Number(el.dataset.round) : null; render(); }
});
document.addEventListener('change', e => {
  const sel = e.target.closest('[data-cmp]');
  if (!sel) return;
  if (sel.dataset.cmp === 'a') { if (sel.value === cmpB) cmpB = cmpA; cmpA = sel.value; }
  else { if (sel.value === cmpA) cmpA = cmpB; cmpB = sel.value; }
  render();
});
$('#langBtn').addEventListener('click', toggleLang);
$('#themeBtn').addEventListener('click', toggleTheme);
window.addEventListener('hashchange', () => { if ($('#teamDialog').open) $('#teamDialog').close(); if (!pendingNews) newsOpen = false; pendingNews = false; render(); window.scrollTo(0, 0); });
setInterval(() => { const el = $('#countdown'); const next = upcoming().find(isMine); if (el && next) el.textContent = countdownText(next); }, 30000);
render();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
