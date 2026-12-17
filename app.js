/* ==========================================================================
   app.js – State Management, Smart SHA-256 Login/Sync & Interaktive UI
   ========================================================================== */

const LEGACY_STORAGE_KEY = 'uni_smart_planner_v1';
const AUTH_SESSION_KEY   = 'uni_smart_planner_session_v1';
const USERS_REGISTRY_KEY = 'uni_smart_planner_users_v1';
const THEME_STORAGE_KEY  = 'uni_smart_planner_theme_v1';
const CLOUD_URL_KEY      = 'uni_smart_planner_cloud_url_v1';

const CAL_START_HOUR = 7;
const CAL_END_HOUR = 23;
const CAL_START_MIN = CAL_START_HOUR * 60;
const CAL_END_MIN = CAL_END_HOUR * 60;
const CAL_PX_PER_HOUR = 60;
const CAL_PX_PER_MIN = CAL_PX_PER_HOUR / 60;

/* --- Monochrome SVG Icon Library (Lucide / SF Symbols style) --- */

const SVG_PATHS = {
  logo: '<rect x="3" y="4" width="18" height="17" rx="3"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 15l2 2 4-4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="6.34" y1="17.66" x2="4.93" y2="19.07"/><line x1="19.07" y1="4.93" x2="17.66" y2="6.34"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  arrowUp: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  arrowDown: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
  chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
  chevronRight: '<polyline points="9 18 15 12 9 6"/>',
  pin: '<line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/>',
  unpin: '<line x1="2" y1="2" x2="22" y2="22"/><line x1="12" y1="17" x2="12" y2="22"/><path d="M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h12"/><path d="M15 9.34V6h1a2 2 0 0 0 0-4H7.89"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  undo: '<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',
  skip: '<circle cx="12" cy="12" r="9"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'
};

function icon(name, size = 16, extraClass = '') {
  const path = SVG_PATHS[name] || '';
  return `<svg class="ui-icon${extraClass ? ' ' + extraClass : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

let PUBLIC_USERS_FILE = { users: {} };
let SERVER_USERS_LIST = [];
let SESSION = loadSession();
let S = loadStateForCurrentUser();

let UI = {
  tab: 'plan',               // 'plan' | 'subjects' | 'settings'
  authError: '',
  selectedDayStr: toDateStr(new Date()),
  viewStartDate: getMondayOfWeek(toDateStr(new Date())),
  progressModalTaskId: null,
  editModal: null,           // { type: 'task'|'test'|'lecture'|'event'|'subject'|'create-subject'|'day'|'buffer'|'break'|'freeblock'|'create', ... }
  filterSubjectId: 'all',
  selectedSubjectId: null,
  mobileMenuOpen: false,
  netlifyAvailable: false,
  cloudStatusMsg: '',
  calHasInitialScroll: false,
  lastRenderedTab: ''
};

initTheme();
if (typeof document !== 'undefined' && document.documentElement) {
  document.documentElement.lang = getLang();
  document.title = `${t('appTitle')} – ${t('appSubtitle')}`;
}
initPublicUsersAndBackend();

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function esc(str) {
  return String(str == null ? '' : str).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  }[c]));
}

function formatDateNice(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  if (getLang() === 'de') {
    return d.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
  }
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

function formatDateLong(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString(getDateLocale(), { weekday: 'long', day: 'numeric', month: 'long' });
}

/* --- Theme (Darkmode / Lightmode) --- */

function initTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}

function getTheme() {
  return document.documentElement.getAttribute('data-theme') || 'light';
}

function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_STORAGE_KEY, next);
  render();
  showToast(next === 'dark' ? t('toastDarkOn') : t('toastLightOn'));
}

/* --- SHA-256 Passwort-Hashing & Benutzer-Datenbank --- */

function cleanUsername(u) {
  return String(u || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
}

async function computePasswordHash(username, password) {
  const cleanUser = cleanUsername(username);
  const salted = `uni_smart_planner_v1_salt::${cleanUser}::${password}`;
  if (window.crypto && window.crypto.subtle) {
    const buf = new TextEncoder().encode(salted);
    const digest = await window.crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let h1 = 0xdeadbeef ^ salted.length, h2 = 0x41c6ce57 ^ salted.length;
  for (let i = 0, ch; i < salted.length; i++) {
    ch = salted.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

function getLocalUsersRegistry() {
  let local = {};
  try {
    local = JSON.parse(localStorage.getItem(USERS_REGISTRY_KEY)) || {};
  } catch (e) {}
  return Object.assign({}, PUBLIC_USERS_FILE.users || {}, local);
}

function saveUserToLocalRegistry(username, passHash, stateObj) {
  const key = cleanUsername(username);
  let local = {};
  try {
    local = JSON.parse(localStorage.getItem(USERS_REGISTRY_KEY)) || {};
  } catch (e) {}
  local[key] = {
    username: String(username).trim(),
    passHash,
    updatedAt: Date.now(),
    state: stateObj || S
  };
  try {
    localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(local));
  } catch (e) {}
}

function deleteUserFromLocalRegistry(usernameKey) {
  const key = cleanUsername(usernameKey);
  try {
    const local = JSON.parse(localStorage.getItem(USERS_REGISTRY_KEY)) || {};
    delete local[key];
    localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(local));
  } catch (e) {}
  if (PUBLIC_USERS_FILE && PUBLIC_USERS_FILE.users) {
    delete PUBLIC_USERS_FILE.users[key];
  }
  try {
    localStorage.removeItem(getUserStorageKey(key));
  } catch (e) {}
}

async function initPublicUsersAndBackend() {
  try {
    const res = await fetch('users.json?t=' + Date.now(), { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.users === 'object') {
        PUBLIC_USERS_FILE = data;
      }
    }
  } catch (e) {}

  try {
    const res = await fetch('/.netlify/functions/api', { method: 'GET' });
    if (res.ok) {
      const info = await res.json();
      if (info && info.ok) {
        UI.netlifyAvailable = true;
        UI.cloudStatusMsg = 'cloudActive';
        await refreshServerUsersList();
        if (SESSION && SESSION.username && SESSION.passHash) {
          await syncWithNetlify('auth');
        }
        render();
      }
    }
  } catch (e) {}
}

async function refreshServerUsersList() {
  if (!UI.netlifyAvailable) return;
  try {
    const res = await fetch('/.netlify/functions/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'list_users' })
    });
    const data = await res.json();
    if (res.ok && data.ok && Array.isArray(data.users)) {
      SERVER_USERS_LIST = data.users;
    }
  } catch (e) {}
}

async function syncWithNetlify(action, extra = {}) {
  if (!UI.netlifyAvailable || !SESSION) return null;
  try {
    const res = await fetch('/.netlify/functions/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action,
        username: SESSION.username,
        passHash: SESSION.passHash,
        state: S,
        ...extra
      })
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      if (data.state && (action === 'auth' || action === 'login')) {
        S = normalizeStateObject(data.state);
        saveState(true);
        render();
      }
      UI.cloudStatusMsg = 'cloudSaved';
      return { ok: true, data };
    }
    return { ok: false, error: data.error || t('errLoginFailed') };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

/* --- Session & State --- */

function loadSession() {
  try {
    const s = JSON.parse(localStorage.getItem(AUTH_SESSION_KEY));
    if (s && s.username && s.passHash) return s;
  } catch (e) {}
  return null;
}

function getUserStorageKey(username) {
  return `uni_smart_planner_user_${cleanUsername(username)}`;
}

function normalizeStateObject(raw) {
  if (!raw || typeof raw !== 'object') {
    return {
      subjects: [],
      tasks: [],
      tests: [],
      lectures: [],
      events: [],
      lectureStatus: {},
      dayOverrides: {},
      settings: Object.assign({}, DEFAULT_SETTINGS),
      updatedAt: Date.now()
    };
  }

  const subjects = (raw.subjects || []).map((s, idx) => ({
    ...s,
    baseRank: s.baseRank || (idx + 1),
    cp: s.cp !== undefined ? Number(s.cp) : 6
  }));

  const lectures = (raw.lectures || []).map(l => {
    const online = isLectureOnline(l);
    return {
      ...l,
      subjectId: l.subjectId || subjects[0]?.id || '',
      isOnline: online
    };
  });

  const tasks = (raw.tasks || []).map(t => {
    const tot = Number(t.totalMinutes) || Number(t.remainingMinutes) || 60;
    const rem = t.done ? 0 : (Number(t.remainingMinutes) ?? tot);
    const worked = typeof t.workedMinutes === 'number'
      ? t.workedMinutes
      : (t.done ? tot : Math.max(0, tot - rem));
    const waitWindow = shouldTaskWaitForLeadWindow(t);
    return {
      ...t,
      totalMinutes: tot,
      remainingMinutes: rem,
      workedMinutes: worked,
      relevance: Number(t.relevance) || 3,
      notBefore: t.notBefore || '',
      notBeforeMin: (t.notBeforeMin !== undefined && t.notBeforeMin !== null && t.notBeforeMin !== '') ? Number(t.notBeforeMin) : null,
      waitForLeadWindow: waitWindow,
      pinnedSlot: (t.pinnedSlot && t.pinnedSlot.dateStr && typeof t.pinnedSlot.startMin === 'number')
        ? { dateStr: String(t.pinnedSlot.dateStr), startMin: Number(t.pinnedSlot.startMin) }
        : null,
      pinnedDurationMin: (t.pinnedDurationMin !== undefined && t.pinnedDurationMin !== null && Number(t.pinnedDurationMin) > 0)
        ? Number(t.pinnedDurationMin)
        : null
    };
  });

  return {
    subjects,
    tasks,
    tests: raw.tests || [],
    lectures,
    events: raw.events || [],
    lectureStatus: raw.lectureStatus || {},
    dayOverrides: raw.dayOverrides || {},
    settings: Object.assign({}, DEFAULT_SETTINGS, raw.settings || {}),
    updatedAt: raw.updatedAt || Date.now()
  };
}

function getDayOverride(dateStr) {
  S.dayOverrides = S.dayOverrides || {};
  if (!S.dayOverrides[dateStr]) {
    S.dayOverrides[dateStr] = {
      isDayOff: false,
      maxStudyMin: null,
      lunchDurationMin: null,
      lunchStartMin: null,
      studyBreakMin: null,
      bufferOverrides: {},
      breakOverrides: {},
      freeBlocks: []
    };
  }
  const d = S.dayOverrides[dateStr];
  d.bufferOverrides = d.bufferOverrides || {};
  d.breakOverrides = d.breakOverrides || {};
  d.freeBlocks = Array.isArray(d.freeBlocks) ? d.freeBlocks : [];
  return d;
}

function loadStateForCurrentUser() {
  if (!SESSION || !SESSION.username) {
    return normalizeStateObject(null);
  }
  const userKey = getUserStorageKey(SESSION.username);
  let raw = null;
  try {
    raw = JSON.parse(localStorage.getItem(userKey));
  } catch (e) {}

  const reg = getLocalUsersRegistry();
  const entry = reg[cleanUsername(SESSION.username)];
  if (entry && entry.state) {
    if (!raw || (entry.updatedAt && (!raw.updatedAt || entry.updatedAt > raw.updatedAt))) {
      raw = entry.state;
    }
  }

  return normalizeStateObject(raw);
}

let netlifySaveTimer = null;
function saveState(skipRemote = false) {
  if (!SESSION || !SESSION.username) return;
  S.updatedAt = Date.now();
  const userKey = getUserStorageKey(SESSION.username);
  try {
    localStorage.setItem(userKey, JSON.stringify(S));
  } catch (e) {}

  saveUserToLocalRegistry(SESSION.username, SESSION.passHash, S);

  if (!skipRemote) {
    if (UI.netlifyAvailable) {
      clearTimeout(netlifySaveTimer);
      netlifySaveTimer = setTimeout(() => syncWithNetlify('save'), 500);
    }
    pushToCloudIfConfigured();
  }
}

/* --- Optionaler Firebase Cloud-Sync --- */

function getCloudBaseUrl() {
  return (SESSION?.cloudUrl || localStorage.getItem(CLOUD_URL_KEY) || '').trim().replace(/\/+$/, '');
}

function getCloudEndpoint() {
  const base = getCloudBaseUrl();
  if (!base || !SESSION || !SESSION.username) return '';
  const userClean = cleanUsername(SESSION.username);
  return `${base}/uni_planner_users/${userClean}_${SESSION.passHash.slice(0, 16)}.json`;
}

let cloudPushTimer = null;
function pushToCloudIfConfigured(immediate = false) {
  const url = getCloudEndpoint();
  if (!url) return;
  clearTimeout(cloudPushTimer);
  const run = async () => {
    try {
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(S)
      });
      if (res.ok) UI.cloudStatusMsg = 'cloudSaved';
    } catch (e) {}
  };
  if (immediate) return run();
  cloudPushTimer = setTimeout(run, 800);
}

/* --- Toast & Hilfsfunktionen --- */

let toastTimer = null;
function showToast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function getSubject(subjectId) {
  return S.subjects.find(s => s.id === subjectId) || S.subjects[0] || { id: '', name: t('noSubject'), color: '#64748b', baseRank: 1, cp: 6 };
}

/* --- Login Screen --- */

function renderLoginScreen() {
  const isDark = getTheme() === 'dark';
  const lang = getLang();

  return `
    <div class="login-wrap">
      <div class="login-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:8px">
          <div class="brand">
            <div class="brand-icon">${icon('logo', 17)}</div>
            <div>
              <h1 style="font-size:18px">${esc(t('appTitle'))}</h1>
              <div style="font-size:12px;color:var(--mu)">${esc(t('loginSub'))}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <button class="btn btn-sm" data-action="set-lang" data-lang="${lang === 'en' ? 'de' : 'en'}" title="${esc(t('settingsLangTitle'))}">
              ${lang === 'en' ? 'DE' : 'EN'}
            </button>
            <button class="btn btn-sm btn-icon" data-action="toggle-theme" title="${esc(t('btnToggleTheme'))}" aria-label="${esc(t('btnToggleTheme'))}">
              ${isDark ? icon('sun', 15) : icon('moon', 15)}
            </button>
          </div>
        </div>

        <p style="font-size:13px;color:var(--mu);margin-top:0;margin-bottom:14px">
          ${esc(t('loginDesc'))}
        </p>

        ${UI.authError ? `
          <div style="padding:10px 12px;margin-bottom:12px;border-radius:8px;background:var(--rd-soft);color:var(--rd);border:1px solid var(--rd);font-size:13px;font-weight:600">
            ${esc(UI.authError)}
          </div>
        ` : ''}

        <form id="auth-form" class="form-stack">
          <div>
            <label>${esc(t('username'))}</label>
            <input type="text" name="username" placeholder="${esc(t('username'))}" required autocomplete="username" autocapitalize="none" autocorrect="off">
          </div>
          <div>
            <label>${esc(t('password'))}</label>
            <input type="password" name="password" placeholder="${esc(t('password'))}" required autocomplete="current-password">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;padding:11px;margin-top:4px;font-size:14.5px">
            ${esc(t('btnLogin'))}
          </button>
        </form>
      </div>
    </div>
  `;
}

/* --- Haupt-Renderfunktion --- */

function render() {
  const $app = document.getElementById('app');
  if (!$app) return;

  if (!SESSION || !SESSION.username) {
    UI.calHasInitialScroll = false;
    UI.lastRenderedTab = '';
    $app.innerHTML = renderLoginScreen();
    return;
  }

  // Aktuelle Scroll-Position merken, damit Re-Renders nicht springen
  const prevCalScrollEl = $app.querySelector('.week-cal-scroll');
  const prevCalXEl = $app.querySelector('.week-cal-x');
  const prevCalScrollTop = prevCalScrollEl ? prevCalScrollEl.scrollTop : null;
  const prevCalScrollLeft = prevCalXEl ? prevCalXEl.scrollLeft : null;
  const prevMainEl = $app.querySelector('main.container');
  const prevMainScrollTop = (prevMainEl && UI.lastRenderedTab === UI.tab) ? prevMainEl.scrollTop : null;
  const prevMasterEl = $app.querySelector('.subjects-master');
  const prevDetailEl = $app.querySelector('.subjects-detail');
  const prevMasterScrollTop = prevMasterEl ? prevMasterEl.scrollTop : null;
  const prevDetailScrollTop = prevDetailEl ? prevDetailEl.scrollTop : null;

  const viewStartStr = getMondayOfWeek(UI.viewStartDate || toDateStr(new Date()));
  const viewEndStr = addDays(viewStartStr, 6);
  UI.viewStartDate = viewStartStr;

  const plan = generateSchedule(S, viewEndStr, viewStartStr);

  if (!UI.selectedDayStr || UI.selectedDayStr < viewStartStr || UI.selectedDayStr > viewEndStr || !plan.daysByDate || !plan.daysByDate[UI.selectedDayStr]) {
    const todayStr = toDateStr(new Date());
    UI.selectedDayStr = (todayStr >= viewStartStr && todayStr <= viewEndStr) ? todayStr : viewStartStr;
  }

  if (document.documentElement) {
    document.documentElement.lang = getLang();
  }

  if (!['plan', 'subjects', 'settings'].includes(UI.tab)) {
    UI.tab = 'plan';
  }

  const isDark = getTheme() === 'dark';
  const cloudLabel = UI.cloudStatusMsg ? ` · ${t(UI.cloudStatusMsg)}` : '';
  const plusTitle = UI.tab === 'subjects' ? t('btnNewSubject') : t('btnNewEntry');

  $app.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="topbar-left">
          <button class="brand-icon" data-action="tab" data-tab="plan"
                  title="${esc(t('appTitle'))} · ${esc(SESSION.username)}${esc(cloudLabel)}"
                  aria-label="${esc(t('navSchedule'))}">${icon('logo', 17)}</button>
          <div class="topbar-prio-pills" aria-label="${esc(t('navSubjects'))}">
            ${renderTopbarPrioPills(plan)}
          </div>
        </div>

        <div class="topbar-right">
          <nav class="nav-tabs" aria-label="Navigation">
            <button class="nav-tab ${UI.tab === 'plan' ? 'active' : ''}" data-action="tab" data-tab="plan">
              <span>${esc(t('navSchedule'))}</span>
            </button>
            <button class="nav-tab ${UI.tab === 'subjects' ? 'active' : ''}" data-action="tab" data-tab="subjects">
              <span>${esc(t('navSubjects'))}</span>
            </button>
          </nav>

          <button class="btn btn-primary btn-icon btn-add-plus" data-action="open-create-modal"
                  title="${esc(plusTitle)}"
                  aria-label="${esc(plusTitle)}">${icon('plus', 17)}</button>
          <button class="btn btn-icon" data-action="recalc-now"
                  title="${esc(t('btnRecalc'))}" aria-label="${esc(t('btnRecalc'))}">${icon('refresh', 16)}</button>
          <button class="btn btn-icon" data-action="toggle-theme"
                  title="${esc(t('btnToggleTheme'))}" aria-label="${esc(t('btnToggleTheme'))}">${isDark ? icon('sun', 16) : icon('moon', 16)}</button>
          <button class="btn btn-icon ${UI.tab === 'settings' ? 'is-active' : ''}" data-action="toggle-settings"
                  title="${esc(t('navSettings'))}" aria-label="${esc(t('navSettings'))}">${icon('settings', 16)}</button>
        </div>
      </div>
    </header>

    <main class="container ${UI.tab === 'plan' ? 'is-plan-view' : ''} ${UI.tab === 'subjects' ? 'is-subjects-view' : ''}">
      ${UI.tab === 'plan' ? renderPlanView(plan, viewStartStr, viewEndStr) : ''}
      ${UI.tab === 'subjects' ? renderSubjectsView(plan) : ''}
      ${UI.tab === 'settings' ? renderSettingsView() : ''}
    </main>

    ${UI.progressModalTaskId ? renderProgressModal() : ''}
    ${UI.editModal ? renderEditModal() : ''}
  `;

  UI.lastRenderedTab = UI.tab;

  // Scroll-Position wiederherstellen oder beim ersten Öffnen des Wochenplans sanft auf 08:00 Uhr scrollen
  if (UI.tab === 'plan') {
    const calScroll = $app.querySelector('.week-cal-scroll');
    const calX = $app.querySelector('.week-cal-x');
    if (calScroll) {
      if (!UI.calHasInitialScroll) {
        UI.calHasInitialScroll = true;
        const eightAmTop = (8 - CAL_START_HOUR) * CAL_PX_PER_HOUR;
        requestAnimationFrame(() => {
          calScroll.scrollTo({ top: eightAmTop, behavior: 'smooth' });
        });
      } else if (prevCalScrollTop !== null) {
        calScroll.scrollTop = prevCalScrollTop;
        if (calX) calX.scrollLeft = prevCalScrollLeft || 0;
      }
    }
  } else if (UI.tab === 'subjects') {
    const mEl = $app.querySelector('.subjects-master');
    const dEl = $app.querySelector('.subjects-detail');
    if (mEl && prevMasterScrollTop !== null) mEl.scrollTop = prevMasterScrollTop;
    if (dEl && prevDetailScrollTop !== null) dEl.scrollTop = prevDetailScrollTop;
  } else if (prevMainScrollTop !== null) {
    const mainEl = $app.querySelector('main.container');
    if (mainEl) mainEl.scrollTop = prevMainScrollTop;
  }
}

/* --- Kompakte Fach-Prioritäten-Pills für die einzeilige Topbar --- */

function renderTopbarPrioPills(plan) {
  const dayObj = (plan.daysByDate && plan.daysByDate[UI.selectedDayStr]) || plan.days[0];
  if (!dayObj || dayObj.rankedSubjects.length === 0) {
    return `<span style="font-size:12px;color:var(--mu);white-space:nowrap">${esc(t('noSubjectsHint'))}</span>`;
  }

  const dayLabel = `${formatDateNice(dayObj.dateStr)}${dayObj.isToday ? ` (${t('today')})` : ''}`;

  return dayObj.rankedSubjects.map((r, idx) => {
    const isBoosted = r.boostScore > 0;
    const tooltip = r.reasons.length
      ? t('prioTooltipBoost', { day: dayLabel, rank: idx + 1, total: r.totalScore, base: r.baseScore, boost: r.boostScore, reasons: r.reasons.join(', ') })
      : t('prioTooltipBase', { day: dayLabel, rank: r.baseRank, total: r.totalScore });

    return `
      <div class="prio-pill ${isBoosted ? 'boosted' : ''}" style="--sc:${r.color}" title="${esc(tooltip)}">
        <span class="rank">${idx + 1}</span>
        <span>${esc(r.subjectName)}</span>
        <span class="prio-score">· ${r.totalScore}</span>
        ${isBoosted ? `<span class="boost-tag">🔥 +${r.boostScore}</span>` : ''}
      </div>
    `;
  }).join('');
}

/* --- TAB 1: Minimalist Weekly Time-Grid Calendar (Apple Calendar Style) --- */

function formatWeekHeading(viewStartStr, viewEndStr) {
  const loc = getDateLocale();
  const d1 = new Date(viewStartStr + 'T12:00:00');
  const d2 = new Date(viewEndStr + 'T12:00:00');
  const m1 = d1.toLocaleDateString(loc, { month: 'long' });
  const m2 = d2.toLocaleDateString(loc, { month: 'long' });
  const y1 = d1.getFullYear();
  const y2 = d2.getFullYear();
  if (m1 === m2 && y1 === y2) return `${m1} ${y1}`;
  if (y1 === y2) {
    const ms1 = d1.toLocaleDateString(loc, { month: 'short' });
    const ms2 = d2.toLocaleDateString(loc, { month: 'short' });
    return `${ms1} – ${ms2} ${y1}`;
  }
  const ms1 = d1.toLocaleDateString(loc, { month: 'short' });
  const ms2 = d2.toLocaleDateString(loc, { month: 'short' });
  return `${ms1} ${y1} – ${ms2} ${y2}`;
}

function layoutForegroundSlots(slots) {
  const positioned = [];
  for (const slot of slots) {
    const rawStart = slot.startMin;
    const rawEnd = slot.isSubmissionDeadline ? (slot.startMin + 22) : slot.endMin;
    if (rawEnd <= CAL_START_MIN || rawStart >= CAL_END_MIN) continue;
    const vStart = Math.max(CAL_START_MIN, rawStart);
    const vEnd = Math.min(CAL_END_MIN, Math.max(vStart + 15, rawEnd));
    positioned.push({ slot, vStart, vEnd, col: 0, totalCols: 1 });
  }

  positioned.sort((a, b) => (a.vStart - b.vStart) || ((b.vEnd - b.vStart) - (a.vEnd - a.vStart)));

  // Überlappende Cluster bestimmen und Spalten zuweisen
  let cluster = [];
  let clusterEnd = -1;

  const flushCluster = () => {
    if (cluster.length === 0) return;
    const colEnds = [];
    for (const item of cluster) {
      let placed = -1;
      for (let c = 0; c < colEnds.length; c++) {
        if (colEnds[c] <= item.vStart) {
          placed = c;
          break;
        }
      }
      if (placed === -1) {
        placed = colEnds.length;
        colEnds.push(item.vEnd);
      } else {
        colEnds[placed] = item.vEnd;
      }
      item.col = placed;
    }
    const total = Math.max(1, colEnds.length);
    for (const item of cluster) {
      item.totalCols = total;
    }
    cluster = [];
    clusterEnd = -1;
  };

  for (const item of positioned) {
    if (cluster.length > 0 && item.vStart >= clusterEnd) {
      flushCluster();
    }
    cluster.push(item);
    clusterEnd = Math.max(clusterEnd, item.vEnd);
  }
  flushCluster();

  return positioned;
}

function formatWeekBadge(startStr, endStr) {
  const kwStart = getIsoWeekNumber(startStr);
  const kwEnd = getIsoWeekNumber(endStr);
  return kwStart === kwEnd
    ? `${t('weekPrefix')}${kwStart}`
    : `${t('weekPrefix')}${kwStart}/${kwEnd}`;
}

function renderPlanView(plan, viewStartStr, viewEndStr) {
  const todayStr = toDateStr(new Date());
  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const dStr = addDays(viewStartStr, i);
    weekDays.push(plan.daysByDate[dStr] || {
      dateStr: dStr,
      weekday: getWeekdayIso(dStr),
      isToday: dStr === todayStr,
      isPast: dStr < todayStr,
      isCrunch: false,
      allDayBlocked: false,
      isDayOff: false,
      rankedSubjects: [],
      timeline: [],
      skippedLecturesToday: [],
      studyMinutesPlanned: 0
    });
  }

  const heading = formatWeekHeading(viewStartStr, viewEndStr);
  const weekBadgeStr = formatWeekBadge(viewStartStr, viewEndStr);

  const hasAllDayStrip = weekDays.some(d =>
    d.timeline.some(s => s.allDay) || (d.skippedLecturesToday && d.skippedLecturesToday.length > 0)
  );

  // Aktuelle Uhrzeit für rote Linie am heutigen Tag
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const showNowLine = nowMin >= CAL_START_MIN && nowMin <= CAL_END_MIN;
  const nowTopPx = (nowMin - CAL_START_MIN) * CAL_PX_PER_MIN;

  // Stunden- & Halbstunden-Rasterlinien
  let gridLinesHtml = '';
  for (let h = CAL_START_HOUR; h < CAL_END_HOUR; h++) {
    const topPx = (h - CAL_START_HOUR) * CAL_PX_PER_HOUR;
    gridLinesHtml += `<div class="cal-line-hour" style="top:${topPx}px"></div>`;
    gridLinesHtml += `<div class="cal-line-half" style="top:${topPx + CAL_PX_PER_HOUR / 2}px"></div>`;
  }

  // Linke Uhrzeiten-Skala (07:00 bis 23:00)
  let timeLabelsHtml = '';
  for (let h = CAL_START_HOUR; h <= CAL_END_HOUR; h++) {
    const topPx = (h - CAL_START_HOUR) * CAL_PX_PER_HOUR;
    const cls = h === CAL_START_HOUR ? 'is-first' : (h === CAL_END_HOUR ? 'is-last' : '');
    timeLabelsHtml += `<div class="cal-time-label ${cls}" style="top:${topPx}px">${String(h).padStart(2, '0')}:00</div>`;
  }

  return `
    <section class="plan-section">
      ${S.subjects.length === 0 ? `
        <div class="panel" style="flex-shrink:0;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div>
            <b>${esc(t('welcomeTitle'))}</b>
            <div style="font-size:13px;color:var(--mu)">${esc(t('welcomeSub'))}</div>
          </div>
          <button class="btn btn-primary" data-action="tab" data-tab="subjects">${esc(t('welcomeBtn'))}</button>
        </div>
      ` : ''}

      <div class="cal-toolbar">
        <div class="cal-toolbar-left">
          <h2 class="cal-month-title">${esc(heading)}</h2>
          <span class="cal-kw-badge">${esc(weekBadgeStr)}</span>
        </div>

        <div class="cal-toolbar-right">
          <div class="cal-nav-group" role="group" aria-label="Week navigation">
            <button class="cal-nav-btn" data-action="week-prev" title="${esc(t('prevWeek'))}" aria-label="${esc(t('prevWeek'))}">${icon('chevronLeft', 15)}</button>
            <button class="cal-nav-btn" data-action="week-today" title="${esc(t('jumpToday'))}">${esc(t('today'))}</button>
            <button class="cal-nav-btn" data-action="week-next" title="${esc(t('nextWeek'))}" aria-label="${esc(t('nextWeek'))}">${icon('chevronRight', 15)}</button>
          </div>
          <input type="date" id="cal-jump-date" class="cal-date-picker" value="${esc(UI.selectedDayStr || viewStartStr)}" title="${esc(t('jumpDate'))}">
        </div>
      </div>

      <div class="week-cal-wrap">
        <div class="week-cal-x">
          <div class="week-cal-frame">
            <div class="cal-static-top">
              <div class="cal-header-row">
                <div class="cal-corner-cell">${esc(weekBadgeStr)}</div>
                ${weekDays.map(day => {
                  const dObj = new Date(day.dateStr + 'T12:00:00');
                  const dayNum = dObj.getDate();
                  const isSelected = UI.selectedDayStr === day.dateStr;
                  const isWeekend = day.weekday === 6 || day.weekday === 7;
                  const dayOvr = (S.dayOverrides && S.dayOverrides[day.dateStr]) || {};
                  const hasCustom = day.isDayOff || (dayOvr.maxStudyMin !== undefined && dayOvr.maxStudyMin !== null && dayOvr.maxStudyMin !== '');

                  return `
                    <div class="cal-day-head ${day.isToday ? 'is-today' : ''} ${day.isPast ? 'is-past' : ''} ${isWeekend ? 'is-weekend' : ''} ${isSelected ? 'is-selected' : ''}"
                         data-action="select-day" data-date="${day.dateStr}">
                      <button class="cal-day-gear ${hasCustom ? 'has-custom' : ''}"
                              data-action="open-day-modal" data-date="${day.dateStr}"
                              title="${esc(t('daySettingsTitle'))}" aria-label="${esc(t('daySettingsTitle'))}">${icon('settings', 13)}</button>
                      <span class="cal-day-wd">${esc(getWeekdayShort(day.weekday))}</span>
                      <span class="cal-day-num">${dayNum}</span>
                      <div class="cal-day-flags">
                        ${day.isDayOff ? `<span class="cal-day-flag flag-off">${esc(t('dayOff'))}</span>` : ''}
                        ${day.isCrunch ? `<span class="cal-day-flag flag-crunch">${esc(t('crunchFlag'))}</span>` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              ${hasAllDayStrip ? `
                <div class="cal-allday-row">
                  <div class="cal-allday-label">${esc(t('allDay'))}</div>
                  ${weekDays.map(day => {
                    const allDayItems = day.timeline.filter(s => s.allDay);
                    const skipped = day.skippedLecturesToday || [];
                    return `
                      <div class="cal-allday-cell">
                        ${allDayItems.map(slot => {
                          if (slot.type === 'event') {
                            return `<div class="cal-allday-pill pill-event" data-action="edit-event" data-id="${slot.eventId}" title="${esc(slot.title)}"><span>${esc(slot.title)}</span></div>`;
                          }
                          if (slot.isFullDayOffBanner) {
                            return `<div class="cal-allday-pill pill-dayoff" data-action="open-day-modal" data-date="${day.dateStr}" title="${esc(t('daySettingsTitle'))}"><span>${esc(t('freeDay'))}</span></div>`;
                          }
                          return '';
                        }).join('')}
                        ${skipped.map(sk => `
                          <div class="cal-allday-pill pill-skipped" data-action="lec-restore" data-lecid="${sk.lectureId}" data-date="${sk.dateStr}" title="${esc(t('skippedRestoreTitle'))}">
                            <span><s>${esc(sk.title)}</s></span>
                            ${icon('undo', 11)}
                          </div>
                        `).join('')}
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>

            <div class="week-cal-scroll">
              <div class="cal-body">
                <div class="cal-grid-lines">${gridLinesHtml}</div>

                <div class="cal-time-axis">
                  ${timeLabelsHtml}
                </div>

                ${weekDays.map(day => {
                  const isWeekend = day.weekday === 6 || day.weekday === 7;
                  const timedSlots = day.timeline.filter(s => !s.allDay);
                  const subtleSlots = timedSlots.filter(s => s.type === 'buffer' || s.type === 'break' || s.type === 'meal');
                  const fgSlots = timedSlots.filter(s => s.type !== 'buffer' && s.type !== 'break' && s.type !== 'meal');
                  const laidOutFg = layoutForegroundSlots(fgSlots);

                  return `
                    <div class="cal-day-col ${day.isToday ? 'is-today' : ''} ${day.isPast ? 'is-past' : ''} ${isWeekend ? 'is-weekend' : ''}"
                         data-cal-date="${day.dateStr}">
                      ${subtleSlots.map(slot => renderSubtleCalendarBlock(slot, day)).join('')}
                      ${laidOutFg.map(item => renderForegroundCalendarBlock(item, day)).join('')}
                      ${day.isToday && showNowLine ? `<div class="cal-now-line" id="cal-now-line" style="top:${nowTopPx}px"></div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderSubtleCalendarBlock(slot, day) {
  if (slot.endMin <= CAL_START_MIN || slot.startMin >= CAL_END_MIN) return '';
  const vStart = Math.max(CAL_START_MIN, slot.startMin);
  const vEnd = Math.min(CAL_END_MIN, slot.endMin);
  const topPx = (vStart - CAL_START_MIN) * CAL_PX_PER_MIN;
  const heightPx = Math.max(12, (vEnd - vStart) * CAL_PX_PER_MIN);
  const dur = slot.endMin - slot.startMin;
  const style = `top:${topPx}px;height:${heightPx}px;left:2px;right:2px`;

  if (slot.type === 'buffer') {
    return `
      <div class="cal-block type-buffer" style="${style}"
           data-action="open-buffer-modal"
           data-date="${day.dateStr}"
           data-bufkey="${esc(slot.bufferKey)}"
           data-bufkey2="${esc(slot.secondaryBufferKey || '')}"
           data-lecid="${esc(slot.lectureId || '')}"
           data-pos="${esc(slot.position || '')}"
           data-cur="${slot.configuredMin || dur}"
           title="${esc(t('transitTooltip', { min: dur }))}">
        ${heightPx >= 15 ? `<span class="cal-subtle-label">${icon('route', 11)} ${dur}m</span>` : ''}
      </div>
    `;
  }

  if (slot.type === 'break') {
    return `
      <div class="cal-block type-break" style="${style}"
           data-action="open-break-modal"
           data-date="${day.dateStr}"
           data-bkey="${esc(slot.breakKey)}"
           data-cur="${dur}"
           title="${esc(t('breakTooltip', { min: dur }))}">
        ${heightPx >= 15 ? `<span class="cal-subtle-label">${icon('coffee', 11)} ${dur}m</span>` : ''}
      </div>
    `;
  }

  if (slot.type === 'meal') {
    const label = slot.mealKey === 'dinner' ? t('dinnerShort') : t('lunchShort');
    return `
      <div class="cal-block type-meal" style="${style}"
           data-action="open-day-modal"
           data-date="${day.dateStr}"
           data-focus="lunch"
           title="${esc(t('mealTooltip', { title: slot.title, min: dur }))}">
        ${heightPx >= 18 ? `<span class="cal-subtle-label">${icon('utensils', 11)} ${esc(label)}</span>` : ''}
      </div>
    `;
  }

  return '';
}

function renderForegroundCalendarBlock(item, day) {
  const { slot, vStart, vEnd, col, totalCols } = item;
  const topPx = (vStart - CAL_START_MIN) * CAL_PX_PER_MIN;
  const heightPx = Math.max(18, (vEnd - vStart) * CAL_PX_PER_MIN);
  const isCompact = heightPx < 30;
  const leftPct = (col / totalCols) * 100;
  const widthPct = (1 / totalCols) * 100;
  const posStyle = `top:${topPx}px;height:${heightPx}px;left:calc(${leftPct}% + 2px);width:calc(${widthPct}% - 4px)`;

  if (slot.type === 'study') {
    return `
      <div class="cal-block type-study ${isCompact ? 'is-compact' : ''}"
           style="${posStyle};--sl-c:${slot.color}"
           data-block-type="study"
           data-task-id="${esc(slot.taskId)}"
           data-date="${day.dateStr}"
           data-start="${slot.startMin}"
           data-end="${slot.endMin}"
           data-dur="${slot.durationMin}"
           data-is-pinned="${slot.isPinned ? '1' : '0'}"
           data-title="${esc(slot.title)}"
           data-color="${esc(slot.color)}"
           title="${esc(t('studyBlockTooltip', { title: slot.title, subject: slot.subjectName }))}">
        <div class="cal-resize-handle cal-resize-top" data-resize-dir="top"></div>
        <span class="cal-block-title">${slot.isPinned ? `<span class="cal-pin-icon">${icon('pin', 11)}</span>` : ''}${esc(slot.title)}</span>
        <button class="cal-check-btn"
                data-action="task-done"
                data-id="${esc(slot.taskId)}"
                title="${esc(t('markDone'))}"
                aria-label="${esc(t('markDone'))}">${icon('check', 10)}</button>
        <div class="cal-resize-handle cal-resize-bottom" data-resize-dir="bottom"></div>
      </div>
    `;
  }

  if (slot.type === 'lecture') {
    const isAttended = slot.attendanceStatus === 'attended';
    return `
      <div class="cal-block type-lecture ${isAttended ? 'is-attended' : ''} ${isCompact ? 'is-compact' : ''}"
           style="${posStyle};--sl-c:${slot.color || '#64748b'}"
           data-action="open-lecture-detail"
           data-id="${esc(slot.lectureId)}"
           data-date="${day.dateStr}"
           title="${esc(t('lectureBlockTooltip', { title: slot.title, subject: slot.subjectName || t('typeLecture') }))}">
        <span class="cal-block-title">${esc(slot.title)}</span>
        <button class="cal-check-btn ${isAttended ? 'is-checked' : ''}"
                data-action="lec-toggle-attend"
                data-lecid="${esc(slot.lectureId)}"
                data-date="${day.dateStr}"
                title="${esc(isAttended ? t('unmarkAttended') : t('markAttended'))}"
                aria-label="${esc(t('markAttended'))}">${icon('check', 10)}</button>
      </div>
    `;
  }

  if (slot.type === 'test') {
    return `
      <div class="cal-block type-test ${slot.isSubmissionDeadline ? 'is-deadline' : ''} ${isCompact ? 'is-compact' : ''}"
           style="${posStyle};--sl-c:${slot.color || '#ef4444'}"
           data-action="edit-test"
           data-id="${esc(slot.testId)}"
           title="${esc(t('testBlockTooltip', { title: slot.title }))}">
        <span class="cal-block-title">${esc(slot.title)}</span>
      </div>
    `;
  }

  if (slot.type === 'event') {
    return `
      <div class="cal-block type-event ${isCompact ? 'is-compact' : ''}"
           style="${posStyle};--sl-c:var(--purple)"
           data-block-type="event"
           data-event-id="${esc(slot.eventId)}"
           data-date="${day.dateStr}"
           data-start="${slot.startMin}"
           data-end="${slot.endMin}"
           data-title="${esc(slot.title)}"
           data-action="edit-event"
           data-id="${esc(slot.eventId)}"
           title="${esc(t('eventBlockTooltip', { title: slot.title }))}">
        <div class="cal-resize-handle cal-resize-top" data-resize-dir="top"></div>
        <span class="cal-block-title">${esc(slot.title)}</span>
        <div class="cal-resize-handle cal-resize-bottom" data-resize-dir="bottom"></div>
      </div>
    `;
  }

  if (slot.type === 'freeblock') {
    return `
      <div class="cal-block type-freeblock ${isCompact ? 'is-compact' : ''}"
           style="${posStyle};--sl-c:var(--teal)"
           data-block-type="freeblock"
           data-fbid="${esc(slot.freeBlockId)}"
           data-date="${day.dateStr}"
           data-start="${slot.startMin}"
           data-end="${slot.endMin}"
           data-title="${esc(slot.title)}"
           data-action="open-freeblock-modal"
           title="${esc(t('freeBlockTooltip', { title: slot.title }))}">
        <div class="cal-resize-handle cal-resize-top" data-resize-dir="top"></div>
        <span class="cal-block-title">${esc(slot.title)}</span>
        <div class="cal-resize-handle cal-resize-bottom" data-resize-dir="bottom"></div>
      </div>
    `;
  }

  return '';
}

/* --- TAB 3: Master-Detail Split-View für „Fächer“ --- */

function renderSubjectsView() {
  const sortedSubjects = [...S.subjects].sort((a, b) => a.baseRank - b.baseRank);
  const todayStr = toDateStr(new Date());

  const formatCountdown = (dateStr) => {
    const diff = daysBetween(todayStr, dateStr);
    if (diff === 0) return t('today');
    if (diff === 1) return t('tomorrow');
    if (diff > 1) return t('inDays', { n: diff });
    return t('daysAgo', { n: Math.abs(diff) });
  };

  if (sortedSubjects.length === 0) {
    UI.selectedSubjectId = null;
    return `
      <section class="empty-box" style="max-width:520px;margin:24px auto">
        ${esc(t('emptySubjects'))}
      </section>
    `;
  }

  let selIdx = sortedSubjects.findIndex(s => s.id === UI.selectedSubjectId);
  if (selIdx < 0) {
    selIdx = 0;
    UI.selectedSubjectId = sortedSubjects[0].id;
  }
  const sel = sortedSubjects[selIdx];
  const selAcc = computeSubjectHoursAccount(sel, S);
  const selWorkedStr = formatHoursDecimal(selAcc.totalMinutes);
  const selLecHrsStr = formatHoursDecimal(selAcc.lectureMinutes);
  const selTaskHrsStr = formatHoursDecimal(selAcc.taskMinutes);
  const selPct = selAcc.requiredHours > 0
    ? Math.min(100, Math.round((selAcc.workedHours / selAcc.requiredHours) * 100))
    : 100;

  const exams = (S.tests || [])
    .filter(x => x.subjectId === sel.id && x.type === 'exam' && x.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date));

  const testsAndSubs = (S.tests || [])
    .filter(x => x.subjectId === sel.id && (x.type === 'bonus' || x.type === 'bonus_submission') && x.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date));

  const openTasks = (S.tasks || [])
    .filter(x => x.subjectId === sel.id && !x.done && (Number(x.remainingMinutes) || 0) > 0)
    .sort((a, b) => (Number(b.relevance) || 3) - (Number(a.relevance) || 3));

  const hasAnyItems = exams.length > 0 || testsAndSubs.length > 0 || openTasks.length > 0;

  return `
    <section class="subjects-split">
      <aside class="subjects-master" aria-label="${esc(t('navSubjects'))}">
        ${sortedSubjects.map((s, idx) => {
          const acc = computeSubjectHoursAccount(s, S);
          const workedStr = formatHoursDecimal(acc.totalMinutes);
          const isSelected = s.id === sel.id;
          return `
            <div class="subj-master-card ${isSelected ? 'is-selected' : ''}"
                 style="--sc:${s.color}"
                 data-action="select-subject"
                 data-id="${esc(s.id)}"
                 role="button"
                 aria-pressed="${isSelected}">
              <div class="subj-master-left">
                <span class="subj-rank-badge">#${idx + 1}</span>
                <span class="subj-master-name">${esc(s.name)}</span>
              </div>
              <div class="subj-master-right">
                <span class="subj-acc-cp">${acc.cp} CP</span>
                <span class="subj-hours-badge ${acc.isGoalMet ? 'is-ok' : 'is-under'}">
                  ${workedStr} / ${acc.requiredHours} ${esc(t('hoursUnit'))}
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </aside>

      <div class="subjects-detail" style="--sc:${sel.color}">
        <div class="subj-detail-head">
          <div class="subj-detail-title-wrap">
            <span class="subj-detail-swatch" style="--sc:${sel.color}"></span>
            <h2 class="subj-detail-title">${esc(sel.name)}</h2>
            <span class="subj-rank-badge">#${selIdx + 1}</span>
            <span class="subj-acc-cp">${selAcc.cp} CP</span>
          </div>
          <div class="subj-detail-btns">
            <button class="btn btn-sm btn-primary"
                    data-action="open-subject-create-modal"
                    data-subject-id="${esc(sel.id)}"
                    title="${esc(t('titleNewForSubject'))}">
              ${icon('plus', 14)} ${esc(t('btnNewForSubject'))}
            </button>
            <button class="btn btn-sm" data-action="subj-up" data-id="${esc(sel.id)}" ${selIdx === 0 ? 'disabled' : ''} title="${esc(t('btnMoveUp'))}">${icon('arrowUp', 13)} ${esc(t('btnMoveUp'))}</button>
            <button class="btn btn-sm" data-action="subj-down" data-id="${esc(sel.id)}" ${selIdx === sortedSubjects.length - 1 ? 'disabled' : ''} title="${esc(t('btnMoveDown'))}">${icon('arrowDown', 13)} ${esc(t('btnMoveDown'))}</button>
            <button class="btn btn-sm" data-action="edit-subject" data-id="${esc(sel.id)}" title="${esc(t('btnEdit'))}">${icon('edit', 13)} ${esc(t('btnEdit'))}</button>
            <button class="btn btn-sm btn-danger" data-action="subj-del" data-id="${esc(sel.id)}" title="${esc(t('btnDelete'))}">${icon('trash', 13)} ${esc(t('btnDelete'))}</button>
          </div>
        </div>

        <div class="subj-progress-card">
          <div class="subj-progress-top">
            <span class="subj-progress-label">${esc(t('hoursAccount'))}</span>
            <div class="subj-progress-val">
              <span style="color:${selAcc.isGoalMet ? 'var(--ok)' : 'var(--rd)'}">${selWorkedStr} / ${selAcc.requiredHours} ${esc(t('hoursUnit'))}</span>
              <span class="badge">${selPct}%</span>
            </div>
          </div>
          <div class="subj-progress-track">
            <div class="subj-progress-fill ${selAcc.isGoalMet ? 'is-ok' : ''}" style="width:${selPct}%;--sc:${sel.color}"></div>
          </div>
          <div class="subj-progress-sub">
            <span>${esc(t('hoursBreakdown', { lec: selLecHrsStr, task: selTaskHrsStr }))}</span>
            <span>${esc(t('hoursGoalInfo', { cp: selAcc.cp, perCp: selAcc.hoursPerCp }))}</span>
          </div>
        </div>

        <div class="subj-detail-groups">
          ${!hasAnyItems ? `
            <div class="subj-empty-hint">${esc(t('emptySubjectItems'))}</div>
          ` : `
            ${exams.length > 0 ? `
              <div class="subj-group">
                <div class="subj-group-title">${esc(t('groupExams'))}</div>
                ${exams.map(item => `
                  <div class="subj-entry-row kind-exam" data-action="edit-test" data-id="${esc(item.id)}" title="${esc(t('clickToEdit'))}">
                    <div class="subj-entry-main">
                      <span class="subj-type-pill pill-exam">${esc(t('badgeExam'))}</span>
                      <span class="subj-entry-title">${esc(item.title)}</span>
                    </div>
                    <div class="subj-entry-meta">
                      <span>${formatDateNice(item.date)}${item.start ? ` · ${esc(item.start)}` : ''}</span>
                      <span class="badge" style="color:var(--rd);border-color:color-mix(in srgb,var(--rd) 40%,transparent)">${esc(formatCountdown(item.date))}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            ${testsAndSubs.length > 0 ? `
              <div class="subj-group">
                <div class="subj-group-title">${esc(t('groupTestsSubs'))}</div>
                ${testsAndSubs.map(item => {
                  const isSub = item.type === 'bonus_submission';
                  return `
                    <div class="subj-entry-row ${isSub ? 'kind-submission' : 'kind-bonus'}" data-action="edit-test" data-id="${esc(item.id)}" title="${esc(t('clickToEdit'))}">
                      <div class="subj-entry-main">
                        <span class="subj-type-pill ${isSub ? 'pill-submission' : 'pill-bonus'}">${esc(isSub ? t('badgeAssignment') : t('badgeBonus'))}</span>
                        <span class="subj-entry-title">${esc(item.title)}</span>
                      </div>
                      <div class="subj-entry-meta">
                        <span>${formatDateNice(item.date)}${item.start ? ` · ${esc(item.start)}` : ''}</span>
                        <span class="badge">${esc(formatCountdown(item.date))}</span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}

            ${openTasks.length > 0 ? `
              <div class="subj-group">
                <div class="subj-group-title">${esc(t('groupOpenTasks'))}</div>
                ${openTasks.map(item => `
                  <div class="subj-entry-row kind-task" style="--sc:${sel.color}" data-action="edit-task" data-id="${esc(item.id)}" title="${esc(t('clickToEdit'))}">
                    <div class="subj-entry-main">
                      <span class="subj-type-pill pill-task" style="--sc:${sel.color}">${esc(t('badgeTask'))}</span>
                      <span class="subj-entry-title">${item.pinnedSlot ? `<span class="cal-pin-icon">${icon('pin', 12)}</span>` : ''}${esc(item.title)}</span>
                    </div>
                    <div class="subj-entry-meta">
                      <span class="badge">${esc(t('relShort', { n: item.relevance || 3 }))}</span>
                      <span class="badge">${formatDuration(item.remainingMinutes)}</span>
                      ${item.due ? `<span>${esc(t('duePrefix', { date: formatDateNice(item.due) }))}</span>` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          `}
        </div>
      </div>
    </section>
  `;
}

/* --- TAB 6: Einstellungen, Pausen, CP-Faktor & Account --- */

function renderSettingsView() {
  const st = S.settings;
  const lang = getLang();
  const localReg = getLocalUsersRegistry();
  const allUserMap = new Map();

  for (const [k, v] of Object.entries(localReg)) {
    allUserMap.set(k, { key: k, username: v.username || k, source: t('sourceLocal') });
  }
  for (const u of SERVER_USERS_LIST) {
    allUserMap.set(u.key, { key: u.key, username: u.username || u.key, source: t('sourceServer') });
  }
  const allAccounts = Array.from(allUserMap.values());

  return `
    <div style="display:flex;flex-direction:column;gap:16px">
      <!-- Sprach-Umschalter ganz oben in den Einstellungen -->
      <section class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:10px">
          ${icon('globe', 18)}
          <div>
            <h2 style="margin:0;font-size:15.5px">${esc(t('settingsLangTitle'))}</h2>
            <div style="font-size:12.5px;color:var(--mu)">${esc(t('settingsLangDesc'))}</div>
          </div>
        </div>
        <div class="lang-switch" role="group" aria-label="${esc(t('settingsLangTitle'))}">
          <button type="button" class="lang-btn ${lang === 'en' ? 'active' : ''}" data-action="set-lang" data-lang="en">English</button>
          <button type="button" class="lang-btn ${lang === 'de' ? 'active' : ''}" data-action="set-lang" data-lang="de">Deutsch</button>
        </div>
      </section>

      <div class="two-col">
        <section class="panel">
          <div class="panel-head">
            <h2>${esc(t('settingsScheduleTitle'))}</h2>
          </div>
          <form id="settings-form" class="form-stack" novalidate>
            <div class="form-grid">
              <div>
                <label>${esc(t('hoursPerCpLbl'))}</label>
                <input type="number" name="hoursPerCp" value="${st.hoursPerCp ?? 30}" min="10" max="60" step="1">
              </div>
              <div>
                <label>${esc(t('examLeadLbl'))}</label>
                <input type="number" name="examPrepLeadDays" value="${st.examPrepLeadDays ?? 14}" min="3" max="90" step="1">
              </div>
              <div>
                <label>${esc(t('bonusLeadLbl'))}</label>
                <input type="number" name="bonusPrepLeadDays" value="${st.bonusPrepLeadDays ?? 7}" min="1" max="30" step="1">
              </div>
            </div>

            <div class="form-grid">
              <div>
                <label>${esc(t('dayStartLbl'))}</label>
                <input type="time" name="dayStart" value="${esc(st.dayStart)}">
              </div>
              <div>
                <label>${esc(t('dayEndLbl'))}</label>
                <input type="time" name="dayEnd" value="${esc(st.dayEnd)}">
              </div>
              <div>
                <label>${esc(t('crunchEndLbl'))}</label>
                <input type="time" name="crunchEnd" value="${esc(st.crunchEnd)}">
              </div>
            </div>

            <div class="form-grid">
              <div>
                <label>${esc(t('maxDailyStudyLbl'))}</label>
                <input type="number" name="maxDailyStudyMin" value="${st.maxDailyStudyMin}" min="60" max="600" step="1">
              </div>
              <div>
                <label>${esc(t('maxBlockMinLbl'))}</label>
                <input type="number" name="maxBlockMin" value="${st.maxBlockMin}" min="25" max="120" step="1">
              </div>
            </div>

            <div class="form-grid">
              <div>
                <label>${esc(t('minBreakLbl'))}</label>
                <input type="number" name="minBreakMin" value="${st.minBreakMin}" min="0" max="45" step="1">
              </div>
              <div>
                <label>${esc(t('longBreakLbl'))}</label>
                <input type="number" name="longBreakMin" value="${st.longBreakMin}" min="0" max="60" step="1">
              </div>
              <div>
                <label>${esc(t('transitDefaultLbl'))}</label>
                <input type="number" name="transitBufferMin" value="${st.transitBufferMin}" min="0" max="60" step="1">
              </div>
            </div>

            <div class="form-grid">
              <div>
                <label>${esc(t('lunchDefaultLbl'))}</label>
                <input type="number" name="afternoonBreakMin" value="${st.afternoonBreakMin}" min="0" max="120" step="1">
              </div>
              <div>
                <label>${esc(t('dinnerDefaultLbl'))}</label>
                <input type="number" name="dinnerBreakMin" value="${st.dinnerBreakMin}" min="0" max="90" step="1">
              </div>
              <div>
                <label>${esc(t('horizonLbl'))}</label>
                <input type="number" name="horizonDays" value="${st.horizonDays}" min="7" max="14" step="1">
              </div>
            </div>

            <button type="submit" class="btn btn-primary">${esc(t('btnSaveSettings'))}</button>
          </form>
        </section>

        <div style="display:flex;flex-direction:column;gap:16px">
          <section class="panel">
            <div class="panel-head">
              <h2>${esc(t('accountTitle'))}</h2>
              <button class="btn btn-sm btn-danger" data-action="logout">${icon('logout', 13)} ${esc(t('btnLogout'))}</button>
            </div>
            <p style="font-size:13px;color:var(--mu);margin-top:0">
              ${esc(t('signedInAs'))} <b>${esc(SESSION.username)}</b><br>
              ${esc(t('syncStatus'))} <b>${esc(UI.netlifyAvailable ? t('syncServerActive') : t('syncLocalMode'))}</b>
            </p>

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              <button class="btn btn-primary" data-action="export-users-json">
                ${icon('download', 14)} ${esc(t('btnExportUsers'))}
              </button>
              <button class="btn" data-action="export-json">
                ${icon('download', 14)} ${esc(t('btnExportJson'))}
              </button>
              <label class="btn" style="margin:0;cursor:pointer">
                ${icon('upload', 14)} ${esc(t('btnImportJson'))}
                <input type="file" id="import-json-inp" accept=".json" style="display:none">
              </label>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <h2>${esc(t('savedAccountsTitle', { n: allAccounts.length }))}</h2>
            </div>
            ${allAccounts.length === 0 ? `<div class="empty-box">${esc(t('noAccounts'))}</div>` : `
              <div class="task-list" style="margin-bottom:14px">
                ${allAccounts.map(acc => `
                  <div class="subj-item" style="--sc:var(--ac)">
                    <div>
                      <b>${esc(acc.username)}</b>
                      <span style="font-size:11.5px;color:var(--mu);margin-left:6px">(${esc(acc.source)})</span>
                    </div>
                    <button class="btn btn-sm btn-danger" data-action="delete-account" data-user="${esc(acc.key)}">
                      ${icon('trash', 13)} ${esc(t('btnDeleteAccount'))}
                    </button>
                  </div>
                `).join('')}
              </div>
            `}

            <button class="btn btn-danger" data-action="reset-all" style="width:100%">
              ${icon('trash', 14)} ${esc(t('btnResetAll'))}
            </button>
          </section>
        </div>
      </div>
    </div>
  `;
}

/* --- Modal für "Teilweise geschafft / Restzeit anpassen" --- */

function renderProgressModal() {
  const task = S.tasks.find(x => x.id === UI.progressModalTaskId);
  if (!task) return '';
  const subj = getSubject(task.subjectId);

  return `
    <div class="modal-backdrop" data-action="close-modal-bg">
      <div class="modal" role="dialog" aria-modal="true">
        <h3>${esc(t('modalProgress'))}</h3>
        <p style="font-size:13.5px;color:var(--mu);margin-top:0">
          ${esc(t('progressMeta', { title: task.title, subject: subj.name, worked: formatDuration(task.workedMinutes || 0), rem: formatDuration(task.remainingMinutes) }))}
        </p>

        <form id="progress-modal-form" class="form-stack" novalidate>
          <div>
            <label>${esc(t('justWorkedLbl'))}</label>
            <input type="number" name="justWorkedMinutes" id="modal-worked-inp" value="0" min="0" max="600" step="1">
          </div>

          <div>
            <label>${esc(t('remNowLbl'))}</label>
            <input type="number" name="remainingMinutes" id="modal-rem-inp" value="${task.remainingMinutes}" min="0" max="6000" step="1">
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" data-action="quick-sub-min" data-min="30">${esc(t('btnQuickWork', { min: 30 }))}</button>
            <button type="button" class="btn btn-sm" data-action="quick-sub-min" data-min="45">${esc(t('btnQuickWork', { min: 45 }))}</button>
            <button type="button" class="btn btn-sm" data-action="quick-sub-min" data-min="60">${esc(t('btnQuickWork', { min: 60 }))}</button>
            <button type="button" class="btn btn-sm" data-action="quick-add-rem" data-min="30">${esc(t('btnQuickAddRem', { min: 30 }))}</button>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
            <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
            <button type="submit" class="btn btn-primary">${esc(t('btnSaveRecalc'))}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

/* --- Universal Edit & Create Modals --- */

function renderEditModal() {
  const m = UI.editModal;
  if (!m) return '';

  // 1. Edit Task
  if (m.type === 'task') {
    const task = S.tasks.find(x => x.id === m.id);
    if (!task) return '';
    const waitWin = shouldTaskWaitForLeadWindow(task);
    const hasSlotContext = !!(m.dateStr && typeof m.startMin === 'number' && typeof m.endMin === 'number');
    const pinDateVal = task.pinnedSlot ? task.pinnedSlot.dateStr : '';
    const pinTimeVal = task.pinnedSlot ? minToTime(task.pinnedSlot.startMin) : '';
    const slotRangeStr = hasSlotContext ? `${formatDateNice(m.dateStr)}, ${minToTime(m.startMin)}–${minToTime(m.endMin)}` : '';

    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
            <h3 style="margin:0;display:flex;align-items:center;gap:6px">${task.pinnedSlot ? icon('pin', 16) : ''}${esc(t('modalEditTask'))}</h3>
            ${hasSlotContext ? `<span class="badge">${esc(slotRangeStr)}</span>` : ''}
          </div>

          <form id="edit-task-form" class="form-stack" novalidate>
            <input type="hidden" name="id" value="${esc(task.id)}">
            <div>
              <label>${esc(t('title'))}</label>
              <input type="text" name="title" value="${esc(task.title)}">
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('subject'))}</label>
                <select name="subjectId">
                  ${S.subjects.map(s => `<option value="${s.id}" ${s.id === task.subjectId ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label>${esc(t('relevance'))}</label>
                <select name="relevance">
                  ${[1, 2, 3, 4, 5].map(r => `<option value="${r}" ${(Number(task.relevance) || 3) === r ? 'selected' : ''}>${esc(getRelevanceLabel(r))}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="modal-section-box">
              <div class="form-grid">
                <div>
                  <label>${esc(t('workedMin'))}</label>
                  <input type="number" name="workedMinutes" id="edit-task-worked-inp" value="${task.workedMinutes || 0}" min="0" max="6000" step="1">
                </div>
                <div>
                  <label>${esc(t('remainingMin'))}</label>
                  <input type="number" name="remainingMinutes" id="edit-task-rem-inp" value="${task.remainingMinutes}" min="0" max="6000" step="1">
                </div>
              </div>
              <div style="display:flex;gap:5px;flex-wrap:wrap">
                ${hasSlotContext && m.durationMin ? `
                  <button type="button" class="btn btn-xs btn-ok" data-action="edit-quick-work" data-min="${m.durationMin}">${icon('check', 12)} ${esc(t('btnBlockDone', { min: m.durationMin }))}</button>
                ` : ''}
                <button type="button" class="btn btn-xs" data-action="edit-quick-work" data-min="30">${esc(t('btnQuickWork', { min: 30 }))}</button>
                <button type="button" class="btn btn-xs" data-action="edit-quick-work" data-min="45">${esc(t('btnQuickWork', { min: 45 }))}</button>
                <button type="button" class="btn btn-xs" data-action="edit-quick-work" data-min="60">${esc(t('btnQuickWork', { min: 60 }))}</button>
                <button type="button" class="btn btn-xs" data-action="edit-quick-add-rem" data-min="30">${esc(t('btnQuickAddRem', { min: 30 }))}</button>
              </div>
            </div>

            <div class="modal-section-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <label style="margin:0;color:var(--tx);display:flex;align-items:center;gap:5px">${icon('pin', 13)} ${esc(t('pinSectionTitle'))}</label>
                ${task.pinnedSlot ? `<button type="button" class="btn btn-xs btn-warn" data-action="task-unpin" data-id="${esc(task.id)}">${icon('unpin', 12)} ${esc(t('btnUnpin'))}</button>` : ''}
              </div>
              <div class="form-grid">
                <div>
                  <label>${esc(t('pinDate'))}</label>
                  <input type="date" name="pinDate" id="edit-task-pin-date" value="${esc(pinDateVal)}">
                </div>
                <div>
                  <label>${esc(t('pinStart'))}</label>
                  <input type="time" name="pinStart" id="edit-task-pin-time" value="${esc(pinTimeVal)}">
                </div>
              </div>
              <div style="font-size:11.5px;color:var(--mu)">
                ${esc(t('pinHint'))}
              </div>
            </div>

            <div class="form-grid">
              <div>
                <label>${esc(t('dueDateOpt'))}</label>
                <input type="date" name="due" value="${esc(task.due || '')}">
              </div>
              <div>
                <label>${esc(t('linkedTestOpt'))}</label>
                <select name="testId">
                  <option value="">${esc(t('generalTaskOpt'))}</option>
                  ${S.tests.map(x => `<option value="${x.id}" ${x.id === task.testId ? 'selected' : ''}>${esc(x.title)} (${formatDateNice(x.date)})</option>`).join('')}
                </select>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;background:var(--bg);border:1px solid var(--ln)">
              <input type="checkbox" id="edit-task-wait-chk" name="waitForLeadWindow" ${waitWin ? 'checked' : ''} style="width:16px;height:16px">
              <label for="edit-task-wait-chk" style="margin:0;cursor:pointer;color:var(--tx);font-weight:500;font-size:12px">
                ${esc(t('waitLeadWindow'))}
              </label>
            </div>

            <div class="modal-action-bar">
              <button type="button" class="btn btn-sm" data-action="modal-task-postpone-day" data-id="${esc(task.id)}" data-date="${esc(m.dateStr || '')}">
                ${icon('arrowRight', 12)} ${esc(t('btnTomorrow'))}
              </button>
              <button type="button" class="btn btn-sm" data-action="modal-task-postpone-week" data-id="${esc(task.id)}">
                ${icon('calendar', 12)} ${esc(t('btnNextWeek'))}
              </button>
              ${hasSlotContext ? `
                <button type="button" class="btn btn-sm btn-teal"
                        data-action="modal-slot-keep-free"
                        data-date="${esc(m.dateStr)}"
                        data-start="${m.startMin}"
                        data-end="${m.endMin}">
                  ${icon('clock', 12)} ${esc(t('btnKeepSlotFree'))}
                </button>
              ` : ''}
              <button type="button" class="btn btn-sm btn-danger" data-action="modal-task-del" data-id="${esc(task.id)}" style="margin-left:auto">
                ${icon('trash', 12)} ${esc(t('btnDeleteTask'))}
              </button>
            </div>

            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px">
              <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
              <button type="submit" class="btn btn-primary">${esc(t('save'))}</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 2. Edit Exam / Quiz / Assignment
  if (m.type === 'test') {
    const test = S.tests.find(x => x.id === m.id);
    if (!test) return '';
    const linkedPrepTask = S.tasks.find(x => x.testId === test.id && shouldTaskWaitForLeadWindow(x)) || S.tasks.find(x => x.testId === test.id && x.isTestPrep);
    const prepHours = linkedPrepTask ? Math.round((linkedPrepTask.remainingMinutes / 60) * 10) / 10 : 0;
    const leadDays = getTestLeadDays(test, S.settings);

    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${esc(t('modalEditTest'))}</h3>
          <form id="edit-test-form" class="form-stack" novalidate>
            <input type="hidden" name="id" value="${esc(test.id)}">
            <div class="form-grid">
              <div>
                <label>${esc(t('kind'))}</label>
                <select name="type">
                  <option value="bonus" ${test.type === 'bonus' ? 'selected' : ''}>${esc(t('typeBonusTestFull'))}</option>
                  <option value="bonus_submission" ${test.type === 'bonus_submission' ? 'selected' : ''}>${esc(t('typeAssignment'))}</option>
                  <option value="exam" ${test.type === 'exam' ? 'selected' : ''}>${esc(t('typeExam'))}</option>
                </select>
              </div>
              <div>
                <label>${esc(t('subject'))}</label>
                <select name="subjectId">
                  ${S.subjects.map(s => `<option value="${s.id}" ${s.id === test.subjectId ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div>
              <label>${esc(t('title'))}</label>
              <input type="text" name="title" value="${esc(test.title)}">
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('date'))}</label>
                <input type="date" name="date" value="${esc(test.date)}">
              </div>
              <div>
                <label>${esc(t('time'))}</label>
                <input type="time" name="start" value="${esc(test.start || '10:00')}">
              </div>
              <div>
                <label>${esc(t('durationOnSite'))}</label>
                <input type="number" name="durationMin" value="${test.durationMin ?? 45}" min="0" max="600" step="1">
              </div>
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('relevance'))}</label>
                <select name="relevance">
                  ${[1, 2, 3, 4, 5].map(r => `<option value="${r}" ${Number(test.relevance) === r ? 'selected' : ''}>${r}/5</option>`).join('')}
                </select>
              </div>
              <div>
                <label>${esc(t('difficulty'))}</label>
                <select name="difficulty">
                  ${[1, 2, 3, 4, 5].map(d => `<option value="${d}" ${Number(test.difficulty) === d ? 'selected' : ''}>${d}/5</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('prepHoursOpen'))}</label>
                <input type="number" name="prepHours" value="${prepHours}" min="0" max="300" step="any">
              </div>
              <div>
                <label>${esc(t('leadDays'))}</label>
                <input type="number" name="leadDays" value="${leadDays}" min="1" max="120" step="1">
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-danger" data-action="modal-test-del" data-id="${esc(test.id)}">${icon('trash', 13)} ${esc(t('btnDelete'))}</button>
              <div style="display:flex;gap:8px">
                <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
                <button type="submit" class="btn btn-primary">${esc(t('saveChanges'))}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 3. Lecture Detail & Edit
  if (m.type === 'lecture') {
    const l = S.lectures.find(x => x.id === m.id);
    if (!l) return '';
    const online = isLectureOnline(l);
    const defTransit = S.settings.transitBufferMin ?? 20;
    const tBefore = online ? 0 : (l.transitBeforeMin ?? defTransit);
    const tAfter  = online ? 0 : (l.transitAfterMin ?? defTransit);
    const durMin = Math.max(0, timeToMin(l.end) - timeToMin(l.start));
    const hrsStr = formatHoursDecimal(durMin);
    const dayKey = m.dateStr ? `${l.id}__${m.dateStr}` : '';
    const isAttended = dayKey ? (S.lectureStatus?.[dayKey] === 'attended') : false;

    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
            <h3 style="margin:0">${esc(l.title)}</h3>
            ${m.dateStr ? `<span class="badge">${formatDateNice(m.dateStr)} · ${esc(l.start)}–${esc(l.end)}</span>` : ''}
          </div>

          ${m.dateStr ? `
            <div class="modal-section-box" style="margin-bottom:12px">
              <div style="font-size:12px;font-weight:700;color:var(--mu)">${esc(t('quickActionsFor', { date: formatDateNice(m.dateStr) }))}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button type="button"
                        class="btn btn-sm ${isAttended ? '' : 'btn-ok'}"
                        style="flex:1"
                        data-action="modal-lec-toggle-attend"
                        data-lecid="${esc(l.id)}"
                        data-date="${esc(m.dateStr)}">
                  ${isAttended ? `${icon('undo', 13)} ${esc(t('btnUndoAttendedHrs', { hrs: hrsStr }))}` : `${icon('check', 13)} ${esc(t('btnMarkAttendedHrs', { hrs: hrsStr }))}`}
                </button>
                <button type="button"
                        class="btn btn-sm btn-danger"
                        style="flex:1"
                        data-action="modal-lec-skip"
                        data-lecid="${esc(l.id)}"
                        data-date="${esc(m.dateStr)}">
                  ${icon('skip', 13)} ${esc(t('btnSkipToday'))}
                </button>
              </div>
            </div>
          ` : ''}

          <form id="edit-lecture-form" class="form-stack" novalidate>
            <input type="hidden" name="id" value="${esc(l.id)}">
            <div class="form-grid">
              <div>
                <label>${esc(t('subject'))}</label>
                <select name="subjectId">
                  ${S.subjects.map(s => `<option value="${s.id}" ${s.id === l.subjectId ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label>${esc(t('title'))}</label>
                <input type="text" name="title" value="${esc(l.title)}">
              </div>
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('weekday'))}</label>
                <select name="weekday">
                  ${[1, 2, 3, 4, 5, 6, 7].map(w => `<option value="${w}" ${Number(l.weekday) === w ? 'selected' : ''}>${esc(getWeekdayName(w))}</option>`).join('')}
                </select>
              </div>
              <div>
                <label>${esc(t('startTime'))}</label>
                <input type="time" name="start" value="${esc(l.start)}">
              </div>
              <div>
                <label>${esc(t('endTime'))}</label>
                <input type="time" name="end" value="${esc(l.end)}">
              </div>
            </div>
            <div>
              <label>${esc(t('roomOpt'))}</label>
              <input type="text" name="room" value="${esc(l.room || '')}" placeholder="${esc(t('roomPlaceholder'))}">
            </div>
            <div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;background:var(--bg);border:1px solid var(--ln)">
              <input type="checkbox" id="edit-lec-online-chk" name="isOnline" ${online ? 'checked' : ''} style="width:17px;height:17px">
              <label for="edit-lec-online-chk" style="margin:0;cursor:pointer;color:var(--tx);font-weight:600">
                ${esc(t('onlineCheck'))}
              </label>
            </div>
            <div class="form-grid" id="edit-lec-transit-row" style="${online ? 'opacity:0.45' : ''}">
              <div>
                <label>${esc(t('transitBeforeLbl'))}</label>
                <input type="number" name="transitBeforeMin" value="${tBefore}" min="0" max="120" step="1">
              </div>
              <div>
                <label>${esc(t('transitAfterLbl'))}</label>
                <input type="number" name="transitAfterMin" value="${tAfter}" min="0" max="120" step="1">
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-danger" data-action="modal-lec-del" data-id="${esc(l.id)}">${icon('trash', 13)} ${esc(t('btnDeleteLecture'))}</button>
              <div style="display:flex;gap:8px">
                <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
                <button type="submit" class="btn btn-primary">${esc(t('saveChanges'))}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 4. Edit Event
  if (m.type === 'event') {
    const ev = S.events.find(x => x.id === m.id);
    if (!ev) return '';
    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${esc(t('modalEditEvent'))}</h3>
          <form id="edit-event-form" class="form-stack" novalidate>
            <input type="hidden" name="id" value="${esc(ev.id)}">
            <div>
              <label>${esc(t('title'))}</label>
              <input type="text" name="title" value="${esc(ev.title)}">
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('dateFrom'))}</label>
                <input type="date" name="startDate" value="${esc(ev.startDate)}">
              </div>
              <div>
                <label>${esc(t('dateTo'))}</label>
                <input type="date" name="endDate" value="${esc(ev.endDate || ev.startDate)}">
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <input type="checkbox" id="edit-ev-allday" name="allDay" ${ev.allDay ? 'checked' : ''} style="width:17px;height:17px">
              <label for="edit-ev-allday" style="margin:0;cursor:pointer;color:var(--tx)">${esc(t('allDayCheck'))}</label>
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('startTime'))}</label>
                <input type="time" name="start" value="${esc(ev.start || '17:00')}">
              </div>
              <div>
                <label>${esc(t('endTime'))}</label>
                <input type="time" name="end" value="${esc(ev.end || '19:00')}">
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <input type="checkbox" id="edit-ev-notransit" name="noTransit" ${ev.needsTransit === false ? 'checked' : ''} style="width:17px;height:17px">
              <label for="edit-ev-notransit" style="margin:0;cursor:pointer;color:var(--tx)">${esc(t('noTransitCheck'))}</label>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-danger" data-action="modal-ev-del" data-id="${esc(ev.id)}">${icon('trash', 13)} ${esc(t('btnDelete'))}</button>
              <div style="display:flex;gap:8px">
                <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
                <button type="submit" class="btn btn-primary">${esc(t('saveChanges'))}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 4b. Edit Free Block
  if (m.type === 'freeblock') {
    const dOvr = getDayOverride(m.dateStr);
    const fb = dOvr.freeBlocks.find(x => x.id === m.fbId);
    if (!fb) return '';
    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${esc(t('modalFreeBlock', { date: formatDateNice(m.dateStr) }))}</h3>
          <form id="edit-freeblock-form" class="form-stack" novalidate>
            <input type="hidden" name="dateStr" value="${esc(m.dateStr)}">
            <input type="hidden" name="fbId" value="${esc(fb.id)}">
            <div>
              <label>${esc(t('title'))}</label>
              <input type="text" name="title" value="${esc(fb.title || t('freeTime'))}">
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('startTime'))}</label>
                <input type="time" name="start" value="${minToTime(fb.startMin)}">
              </div>
              <div>
                <label>${esc(t('endTime'))}</label>
                <input type="time" name="end" value="${minToTime(fb.endMin)}">
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-danger" data-action="modal-del-freeblock" data-date="${esc(m.dateStr)}" data-fbid="${esc(fb.id)}">${icon('trash', 13)} ${esc(t('btnRemoveFreeBlock'))}</button>
              <div style="display:flex;gap:8px">
                <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
                <button type="submit" class="btn btn-primary">${esc(t('save'))}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 4c. Create Modal
  if (m.type === 'create') {
    const tab = m.createTab || 'task';
    const dateStr = m.dateStr || toDateStr(new Date());
    const startMin = typeof m.startMin === 'number' ? m.startMin : 600;
    const endMin = typeof m.endMin === 'number' ? m.endMin : Math.min(CAL_END_MIN, startMin + 60);
    const durMin = Math.max(15, endMin - startMin);
    const startTimeStr = minToTime(startMin);
    const endTimeStr = minToTime(endMin);
    const weekday = getWeekdayIso(dateStr);
    const preSubjId = m.subjectId || (S.subjects[0] ? S.subjects[0].id : '');

    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
            <h3 style="margin:0">${esc(t('modalCreate'))}</h3>
            <span class="badge">${formatDateNice(dateStr)} · ${startTimeStr}–${endTimeStr}</span>
          </div>

          <div class="modal-tabs" role="tablist">
            <button type="button" class="modal-tab ${tab === 'task' ? 'active' : ''}" data-action="create-switch-tab" data-tab="task">${esc(t('typeTask'))}</button>
            <button type="button" class="modal-tab ${tab === 'lecture' ? 'active' : ''}" data-action="create-switch-tab" data-tab="lecture">${esc(t('typeLecture'))}</button>
            <button type="button" class="modal-tab ${tab === 'test' ? 'active' : ''}" data-action="create-switch-tab" data-tab="test">${esc(t('typeTestExamTab'))}</button>
            <button type="button" class="modal-tab ${tab === 'event' ? 'active' : ''}" data-action="create-switch-tab" data-tab="event">${esc(t('typeEventFreeTab'))}</button>
          </div>

          <form id="create-modal-form" class="form-stack" novalidate>
            <input type="hidden" name="createTab" value="${esc(tab)}">

            ${tab === 'task' ? (S.subjects.length === 0 ? `
              <div class="empty-box">${esc(t('needSubjectTask'))}</div>
            ` : `
              <div>
                <label>${esc(t('title'))}</label>
                <input type="text" name="title" placeholder="${esc(t('phTask'))}" autofocus autocomplete="off">
              </div>
              <div class="form-grid">
                <div>
                  <label>${esc(t('subject'))}</label>
                  <select name="subjectId">
                    ${S.subjects.map(s => `<option value="${s.id}" ${s.id === preSubjId ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label>${esc(t('effortMin'))}</label>
                  <input type="number" name="minutes" value="${durMin}" min="5" max="6000" step="1">
                </div>
              </div>
              <div class="form-grid">
                <div>
                  <label>${esc(t('relevance'))}</label>
                  <select name="relevance">
                    ${[1, 2, 3, 4, 5].map(r => `<option value="${r}" ${r === 3 ? 'selected' : ''}>${esc(getRelevanceLabel(r))}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label>${esc(t('dueDateOpt'))}</label>
                  <input type="date" name="due">
                </div>
              </div>
              <div class="modal-section-box">
                <div style="display:flex;align-items:center;gap:8px">
                  <input type="checkbox" id="create-pin-chk" name="pinToSlot" checked style="width:16px;height:16px">
                  <label for="create-pin-chk" style="margin:0;cursor:pointer;color:var(--tx);font-weight:600;display:flex;align-items:center;gap:5px">
                    ${icon('pin', 13)} ${esc(t('pinToSlotCheck'))}
                  </label>
                </div>
                <div class="form-grid">
                  <div>
                    <label>${esc(t('date'))}</label>
                    <input type="date" name="date" id="create-task-date" value="${esc(dateStr)}">
                  </div>
                  <div>
                    <label>${esc(t('startTime'))}</label>
                    <input type="time" name="start" id="create-task-start" value="${esc(startTimeStr)}">
                  </div>
                  <div>
                    <label>${esc(t('endTime'))}</label>
                    <input type="time" name="end" id="create-task-end" value="${esc(endTimeStr)}">
                  </div>
                </div>
              </div>
            `) : ''}

            ${tab === 'lecture' ? (S.subjects.length === 0 ? `
              <div class="empty-box">${esc(t('needSubjectLecture'))}</div>
            ` : `
              <div class="form-grid">
                <div>
                  <label>${esc(t('subject'))}</label>
                  <select name="subjectId">
                    ${S.subjects.map(s => `<option value="${s.id}" ${s.id === preSubjId ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label>${esc(t('title'))}</label>
                  <input type="text" name="title" placeholder="${esc(t('phLecture'))}" autofocus>
                </div>
              </div>
              <div class="form-grid">
                <div>
                  <label>${esc(t('weekdayWeekly'))}</label>
                  <select name="weekday">
                    ${[1, 2, 3, 4, 5, 6, 7].map(w => `<option value="${w}" ${w === weekday ? 'selected' : ''}>${esc(getWeekdayName(w))}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label>${esc(t('startTime'))}</label>
                  <input type="time" name="start" value="${esc(startTimeStr)}">
                </div>
                <div>
                  <label>${esc(t('endTime'))}</label>
                  <input type="time" name="end" value="${esc(endTimeStr)}">
                </div>
              </div>
              <div>
                <label>${esc(t('roomOpt'))}</label>
                <input type="text" name="room" placeholder="${esc(t('roomPlaceholder'))}">
              </div>
              <div style="display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;background:var(--bg);border:1px solid var(--ln)">
                <input type="checkbox" id="create-lec-online" name="isOnline" style="width:16px;height:16px">
                <label for="create-lec-online" style="margin:0;cursor:pointer;color:var(--tx);font-weight:600">
                  ${esc(t('onlineCheck'))}
                </label>
              </div>
            `) : ''}

            ${tab === 'test' ? (S.subjects.length === 0 ? `
              <div class="empty-box">${esc(t('needSubjectTest'))}</div>
            ` : `
              <div class="form-grid">
                <div>
                  <label>${esc(t('kind'))}</label>
                  <select name="testType">
                    <option value="bonus">${esc(t('typeBonusTestFull'))}</option>
                    <option value="bonus_submission">${esc(t('typeAssignment'))}</option>
                    <option value="exam">${esc(t('typeExam'))}</option>
                  </select>
                </div>
                <div>
                  <label>${esc(t('subject'))}</label>
                  <select name="subjectId">
                    ${S.subjects.map(s => `<option value="${s.id}" ${s.id === preSubjId ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div>
                <label>${esc(t('title'))}</label>
                <input type="text" name="title" placeholder="${esc(t('phTest'))}" autofocus>
              </div>
              <div class="form-grid">
                <div>
                  <label>${esc(t('date'))}</label>
                  <input type="date" name="date" value="${esc(dateStr)}">
                </div>
                <div>
                  <label>${esc(t('startOrDueTime'))}</label>
                  <input type="time" name="start" value="${esc(startTimeStr)}">
                </div>
                <div>
                  <label>${esc(t('durationOnSite'))}</label>
                  <input type="number" name="durationMin" value="${durMin}" min="0" max="600" step="1">
                </div>
              </div>
              <div class="form-grid">
                <div>
                  <label>${esc(t('relevance'))}</label>
                  <select name="relevance">
                    ${[1, 2, 3, 4, 5].map(r => `<option value="${r}" ${r === 3 ? 'selected' : ''}>${r}/5</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label>${esc(t('difficulty'))}</label>
                  <select name="difficulty">
                    ${[1, 2, 3, 4, 5].map(d => `<option value="${d}" ${d === 3 ? 'selected' : ''}>${d}/5</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="form-grid">
                <div>
                  <label>${esc(t('prepHours'))}</label>
                  <input type="number" name="prepHours" value="3" min="0" max="300" step="any">
                </div>
                <div>
                  <label>${esc(t('leadDays'))}</label>
                  <input type="number" name="leadDays" value="${S.settings.bonusPrepLeadDays || 7}" min="1" max="120" step="1">
                </div>
              </div>
            `) : ''}

            ${tab === 'event' ? `
              <div>
                <label>${esc(t('title'))}</label>
                <input type="text" name="title" placeholder="${esc(t('phEvent'))}" autofocus>
              </div>
              <div class="form-grid">
                <div>
                  <label>${esc(t('date'))}</label>
                  <input type="date" name="date" value="${esc(dateStr)}">
                </div>
                <div>
                  <label>${esc(t('startTime'))}</label>
                  <input type="time" name="start" value="${esc(startTimeStr)}">
                </div>
                <div>
                  <label>${esc(t('endTime'))}</label>
                  <input type="time" name="end" value="${esc(endTimeStr)}">
                </div>
              </div>
              <div style="display:flex;gap:12px;flex-wrap:wrap;padding:8px 10px;border-radius:8px;background:var(--bg);border:1px solid var(--ln)">
                <label style="display:flex;align-items:center;gap:6px;margin:0;cursor:pointer;color:var(--tx);font-weight:600">
                  <input type="radio" name="eventKind" value="freeblock" checked style="width:auto">
                  ${esc(t('freeTimeNoTransitOpt'))}
                </label>
                <label style="display:flex;align-items:center;gap:6px;margin:0;cursor:pointer;color:var(--tx);font-weight:600">
                  <input type="radio" name="eventKind" value="event" style="width:auto">
                  ${esc(t('eventKindOpt'))}
                </label>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <input type="checkbox" id="create-ev-allday" name="allDay" style="width:16px;height:16px">
                <label for="create-ev-allday" style="margin:0;cursor:pointer;color:var(--tx)">${esc(t('allDayEventOnly'))}</label>
              </div>
            ` : ''}

            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
              <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
              ${(tab === 'event' || S.subjects.length > 0) ? `<button type="submit" class="btn btn-primary">${esc(t('create'))}</button>` : ''}
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 5b. Create Subject
  if (m.type === 'create-subject') {
    const palette = ['#3b82f6', '#10b981', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6', '#ef4444', '#6366f1'];
    const defaultColor = palette[S.subjects.length % palette.length];
    const hoursPerCp = Number(S.settings.hoursPerCp) || 30;
    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${esc(t('modalCreateSubject'))}</h3>
          <form id="create-subject-form" class="form-stack" novalidate>
            <div>
              <label>${esc(t('name'))}</label>
              <input type="text" name="name" placeholder="${esc(t('phSubject'))}" autofocus autocomplete="off">
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('cpLabelWithHours', { h: hoursPerCp }))}</label>
                <input type="number" name="cp" value="6" min="0.5" max="30" step="any">
              </div>
              <div>
                <label>${esc(t('color'))}</label>
                <input type="color" name="color" value="${defaultColor}" style="height:38px;padding:2px;cursor:pointer">
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
              <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
              <button type="submit" class="btn btn-primary">${esc(t('btnCreateSubject'))}</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 5. Edit Subject
  if (m.type === 'subject') {
    const subj = S.subjects.find(x => x.id === m.id);
    if (!subj) return '';
    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${esc(t('modalEditSubject'))}</h3>
          <form id="edit-subject-form" class="form-stack" novalidate>
            <input type="hidden" name="id" value="${esc(subj.id)}">
            <div>
              <label>${esc(t('name'))}</label>
              <input type="text" name="name" value="${esc(subj.name)}">
            </div>
            <div class="form-grid">
              <div>
                <label>${esc(t('cpLabel'))}</label>
                <input type="number" name="cp" value="${subj.cp ?? 6}" min="0.5" max="30" step="any">
              </div>
              <div>
                <label>${esc(t('color'))}</label>
                <input type="color" name="color" value="${esc(subj.color || '#3b82f6')}" style="height:38px;padding:2px">
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
              <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
              <button type="submit" class="btn btn-primary">${esc(t('save'))}</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 6. Transit Buffer Modal
  if (m.type === 'buffer') {
    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${esc(t('modalTransit', { date: formatDateNice(m.dateStr) }))}</h3>
          <p style="font-size:13px;color:var(--mu);margin-top:0">
            ${esc(t('modalTransitDesc'))}
          </p>
          <form id="edit-buffer-form" class="form-stack" novalidate>
            <input type="hidden" name="dateStr" value="${esc(m.dateStr)}">
            <input type="hidden" name="bufferKey" value="${esc(m.bufferKey)}">
            <input type="hidden" name="secondaryBufferKey" value="${esc(m.secondaryBufferKey || '')}">
            <input type="hidden" name="lectureId" value="${esc(m.lectureId || '')}">
            <input type="hidden" name="position" value="${esc(m.position || '')}">

            <div>
              <label>${esc(t('transitDurLbl'))}</label>
              <input type="number" name="minutes" id="buf-modal-min" value="${m.currentMin}" min="0" max="120" step="1">
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-danger" onclick="document.getElementById('buf-modal-min').value=0">${esc(t('btnZeroTransit'))}</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('buf-modal-min').value=10">10m</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('buf-modal-min').value=15">15m</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('buf-modal-min').value=20">20m</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('buf-modal-min').value=30">30m</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('buf-modal-min').value=45">45m</button>
            </div>

            ${m.lectureId ? `
              <div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;background:var(--bg);border:1px solid var(--ln)">
                <input type="checkbox" id="buf-apply-always" name="applyToLectureAlways" style="width:16px;height:16px">
                <label for="buf-apply-always" style="margin:0;cursor:pointer;color:var(--tx);font-weight:500">
                  ${esc(t('applyLectureWeekly'))}
                </label>
              </div>
            ` : ''}

            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
              <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
              <button type="submit" class="btn btn-primary">${esc(t('save'))}</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 7. Break Modal
  if (m.type === 'break') {
    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${esc(t('modalBreak', { date: formatDateNice(m.dateStr) }))}</h3>
          <form id="edit-break-form" class="form-stack" novalidate>
            <input type="hidden" name="dateStr" value="${esc(m.dateStr)}">
            <input type="hidden" name="breakKey" value="${esc(m.breakKey)}">

            <div>
              <label>${esc(t('breakDurLbl'))}</label>
              <input type="number" name="minutes" id="brk-modal-min" value="${m.currentMin}" min="0" max="90" step="1">
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-danger" onclick="document.getElementById('brk-modal-min').value=0">${esc(t('btnZeroBreak'))}</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('brk-modal-min').value=10">10m</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('brk-modal-min').value=15">15m</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('brk-modal-min').value=30">30m</button>
              <button type="button" class="btn btn-sm" onclick="document.getElementById('brk-modal-min').value=45">45m</button>
            </div>

            <div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;background:var(--bg);border:1px solid var(--ln)">
              <input type="checkbox" id="brk-apply-day" name="applyAllDayBreaks" style="width:16px;height:16px">
              <label for="brk-apply-day" style="margin:0;cursor:pointer;color:var(--tx);font-weight:500">
                ${esc(t('applyDayBreaks'))}
              </label>
            </div>

            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
              <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
              <button type="submit" class="btn btn-primary">${esc(t('save'))}</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 8. Day Settings Modal
  if (m.type === 'day') {
    const dayOvr = getDayOverride(m.dateStr);
    const defaultMax = S.settings.maxDailyStudyMin ?? 300;
    const defaultLunch = S.settings.afternoonBreakMin ?? 75;
    const curLunch = dayOvr.lunchDurationMin !== null && dayOvr.lunchDurationMin !== undefined ? dayOvr.lunchDurationMin : defaultLunch;
    const curLunchStart = dayOvr.lunchStartMin ? minToTime(dayOvr.lunchStartMin) : '';

    return `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal" role="dialog" aria-modal="true">
          <h3>${esc(t('modalDay', { date: formatDateLong(m.dateStr) }))}</h3>

          <div style="padding:12px;border-radius:10px;background:var(--bg);border:1px solid var(--ln);margin-bottom:14px">
            <h4 style="margin:0 0 8px;font-size:13.5px">${esc(t('dayFreeBlockHead'))}</h4>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
              <button type="button" class="btn btn-xs btn-teal" data-action="quick-freeblock" data-date="${m.dateStr}" data-start="08:30" data-end="13:00" data-title="${esc(t('morningTitle'))}">${esc(t('quickMorning'))}</button>
              <button type="button" class="btn btn-xs btn-teal" data-action="quick-freeblock" data-date="${m.dateStr}" data-start="13:00" data-end="17:30" data-title="${esc(t('afternoonTitle'))}">${esc(t('quickAfternoon'))}</button>
              <button type="button" class="btn btn-xs btn-teal" data-action="quick-freeblock" data-date="${m.dateStr}" data-start="17:00" data-end="20:30" data-title="${esc(t('eveningTitle'))}">${esc(t('quickEvening'))}</button>
            </div>
            <form id="add-freeblock-form" class="form-grid" style="align-items:end" novalidate>
              <input type="hidden" name="dateStr" value="${esc(m.dateStr)}">
              <div>
                <label>${esc(t('startTime'))}</label>
                <input type="time" name="start" value="14:00">
              </div>
              <div>
                <label>${esc(t('endTime'))}</label>
                <input type="time" name="end" value="17:00">
              </div>
              <div>
                <label>${esc(t('noteOpt'))}</label>
                <input type="text" name="title" placeholder="${esc(t('freeTime'))}">
              </div>
              <button type="submit" class="btn btn-teal">${icon('plus', 13)} ${esc(t('btnAddFreeBlock'))}</button>
            </form>

            ${dayOvr.freeBlocks.length > 0 ? `
              <div style="margin-top:10px;display:flex;flex-direction:column;gap:5px">
                ${dayOvr.freeBlocks.map(fb => `
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;padding:5px 8px;background:var(--sf);border-radius:7px;border:1px solid var(--ln)">
                    <span><b>${minToTime(fb.startMin)}–${minToTime(fb.endMin)}</b> · ${esc(fb.title || t('freeTime'))}</span>
                    <button type="button" class="btn btn-xs btn-danger" data-action="del-freeblock" data-date="${m.dateStr}" data-fbid="${fb.id}" aria-label="${esc(t('btnDelete'))}">${icon('x', 12)}</button>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <form id="edit-day-settings-form" class="form-stack" novalidate>
            <input type="hidden" name="dateStr" value="${esc(m.dateStr)}">

            <div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;background:var(--bg);border:1px solid var(--ln)">
              <input type="checkbox" id="day-modal-off-chk" name="isDayOff" ${dayOvr.isDayOff ? 'checked' : ''} style="width:17px;height:17px">
              <label for="day-modal-off-chk" style="margin:0;cursor:pointer;color:var(--tx);font-weight:600">
                ${esc(t('dayOffCheck'))}
              </label>
            </div>

            <div>
              <label>${esc(t('maxStudyLbl', { def: defaultMax, fmt: formatDuration(defaultMax) }))}</label>
              <input type="number" name="maxStudyMin" id="day-modal-max-inp" value="${dayOvr.maxStudyMin ?? ''}" placeholder="${esc(t('maxStudyPh', { def: defaultMax }))}" min="0" max="600" step="1">
              <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px">
                <button type="button" class="btn btn-xs" onclick="document.getElementById('day-modal-max-inp').value=60">${esc(t('onlyHrs', { h: 1, m: 60 }))}</button>
                <button type="button" class="btn btn-xs" onclick="document.getElementById('day-modal-max-inp').value=120">${esc(t('onlyHrs', { h: 2, m: 120 }))}</button>
                <button type="button" class="btn btn-xs" onclick="document.getElementById('day-modal-max-inp').value=180">${esc(t('onlyHrs', { h: 3, m: 180 }))}</button>
                <button type="button" class="btn btn-xs" onclick="document.getElementById('day-modal-max-inp').value=''">${esc(t('defaultLbl', { fmt: formatDuration(defaultMax) }))}</button>
              </div>
            </div>

            <div class="form-grid">
              <div>
                <label>${esc(t('lunchTodayLbl'))}</label>
                <input type="number" name="lunchDurationMin" id="day-modal-lunch-inp" value="${curLunch}" min="0" max="180" step="1">
                <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px">
                  <button type="button" class="btn btn-xs btn-danger" onclick="document.getElementById('day-modal-lunch-inp').value=0">0m</button>
                  <button type="button" class="btn btn-xs" onclick="document.getElementById('day-modal-lunch-inp').value=30">30m</button>
                  <button type="button" class="btn btn-xs" onclick="document.getElementById('day-modal-lunch-inp').value=45">45m</button>
                  <button type="button" class="btn btn-xs" onclick="document.getElementById('day-modal-lunch-inp').value=60">60m</button>
                  <button type="button" class="btn btn-xs" onclick="document.getElementById('day-modal-lunch-inp').value=90">90m</button>
                </div>
              </div>
              <div>
                <label>${esc(t('lunchFixedLbl'))}</label>
                <input type="time" name="lunchStartTime" value="${esc(curLunchStart)}">
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-danger" data-action="reset-day-overrides" data-date="${m.dateStr}">${esc(t('btnResetDay'))}</button>
              <div style="display:flex;gap:8px">
                <button type="button" class="btn" data-action="close-modal">${esc(t('close'))}</button>
                <button type="submit" class="btn btn-primary">${esc(t('btnSaveDay'))}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  return '';
}

/* --- Event-Listener --- */

let modalBackdropMouseDown = false;
let SUPPRESS_NEXT_CLICK = false;

document.addEventListener('mousedown', e => {
  modalBackdropMouseDown = !!(e.target && e.target.classList && e.target.classList.contains('modal-backdrop'));
});

function stepCalendarWeek(dir) {
  const cur = getMondayOfWeek(UI.viewStartDate || toDateStr(new Date()));
  const nextStart = addDays(cur, dir < 0 ? -7 : 7);
  UI.viewStartDate = nextStart;
  UI.selectedDayStr = nextStart;
  render();
}

document.addEventListener('click', async e => {
  if (SUPPRESS_NEXT_CLICK) {
    SUPPRESS_NEXT_CLICK = false;
    return;
  }
  const targetEl = e.target instanceof Element ? e.target : e.target?.parentElement;
  const btn = targetEl ? targetEl.closest('[data-action]') : null;
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === 'toggle-theme') {
    toggleTheme();
    return;
  }

  if (action === 'set-lang') {
    e.preventDefault();
    const nextLang = btn.dataset.lang;
    if (nextLang === 'en' || nextLang === 'de') {
      setLang(nextLang);
      render();
      showToast(t('toastLangChanged'));
    }
    return;
  }

  if (action === 'toggle-mobile-menu') {
    UI.mobileMenuOpen = !UI.mobileMenuOpen;
    render();
    return;
  }

  if (action === 'toggle-settings') {
    if (UI.tab === 'settings') {
      UI.tab = 'plan';
      UI.calHasInitialScroll = false;
    } else {
      UI.tab = 'settings';
      if (UI.netlifyAvailable) {
        refreshServerUsersList().then(() => render());
      }
    }
    render();
    return;
  }

  if (action === 'week-prev') {
    stepCalendarWeek(-1);
    return;
  }

  if (action === 'week-next') {
    stepCalendarWeek(1);
    return;
  }

  if (action === 'week-today') {
    const today = toDateStr(new Date());
    UI.viewStartDate = getMondayOfWeek(today);
    UI.selectedDayStr = today;
    render();
    return;
  }

  if (action === 'open-create-modal') {
    if (UI.tab === 'subjects') {
      UI.editModal = { type: 'create-subject' };
      render();
      return;
    }
    const baseDate = UI.selectedDayStr || toDateStr(new Date());
    const now = new Date();
    let sMin = Math.ceil((now.getHours() * 60 + now.getMinutes()) / 15) * 15;
    if (sMin < CAL_START_MIN || sMin > CAL_END_MIN - 60) sMin = 600;
    UI.editModal = {
      type: 'create',
      createTab: S.subjects.length > 0 ? 'task' : 'event',
      dateStr: baseDate,
      startMin: sMin,
      endMin: Math.min(CAL_END_MIN, sMin + 60)
    };
    render();
    return;
  }

  if (action === 'open-subject-create-modal') {
    const subjId = btn.dataset.subjectId || UI.selectedSubjectId || '';
    const baseDate = toDateStr(new Date());
    const now = new Date();
    let sMin = Math.ceil((now.getHours() * 60 + now.getMinutes()) / 15) * 15;
    if (sMin < CAL_START_MIN || sMin > CAL_END_MIN - 60) sMin = 600;
    UI.editModal = {
      type: 'create',
      createTab: 'task',
      subjectId: subjId,
      dateStr: baseDate,
      startMin: sMin,
      endMin: Math.min(CAL_END_MIN, sMin + 60)
    };
    render();
    return;
  }

  if (action === 'select-subject') {
    const id = btn.dataset.id;
    if (id && UI.selectedSubjectId !== id) {
      UI.selectedSubjectId = id;
      render();
    }
    return;
  }

  if (action === 'create-switch-tab') {
    if (UI.editModal && UI.editModal.type === 'create') {
      const form = document.getElementById('create-modal-form');
      if (form) {
        const f = form.elements;
        if (f.subjectId && f.subjectId.value) UI.editModal.subjectId = f.subjectId.value;
        if (f.date && f.date.value) UI.editModal.dateStr = f.date.value;
        if (f.start && f.start.value) UI.editModal.startMin = timeToMin(f.start.value);
        if (f.end && f.end.value) {
          const eM = timeToMin(f.end.value);
          if (eM > UI.editModal.startMin) UI.editModal.endMin = eM;
        }
      }
      UI.editModal.createTab = btn.dataset.tab;
      render();
    }
    return;
  }

  if (action === 'logout') {
    localStorage.removeItem(AUTH_SESSION_KEY);
    SESSION = null;
    UI.mobileMenuOpen = false;
    UI.authError = '';
    render();
    showToast(t('toastLoggedOut'));
    return;
  }

  if (action === 'delete-account') {
    const targetKey = btn.dataset.user;
    if (!targetKey) return;
    if (!confirm(t('confirmDeleteAccount', { user: targetKey }))) return;

    deleteUserFromLocalRegistry(targetKey);
    if (UI.netlifyAvailable) {
      await syncWithNetlify('delete_user', { targetUser: targetKey });
      await refreshServerUsersList();
    }

    if (SESSION && cleanUsername(SESSION.username) === cleanUsername(targetKey)) {
      localStorage.removeItem(AUTH_SESSION_KEY);
      SESSION = null;
    }
    render();
    showToast(t('toastAccountDeleted', { user: targetKey }));
    return;
  }

  if (action === 'export-users-json') {
    const reg = getLocalUsersRegistry();
    const blob = new Blob([JSON.stringify({ users: reg }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'users.json';
    a.click();
    showToast(t('toastUsersExported'));
    return;
  }

  if (action === 'export-json') {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `uni-planer-${SESSION?.username || 'backup'}-${toDateStr(new Date())}.json`;
    a.click();
    showToast(t('toastBackupExported'));
    return;
  }

  if (action === 'tab') {
    const nextTab = btn.dataset.tab;
    if (nextTab === 'plan' && UI.tab !== 'plan') {
      UI.calHasInitialScroll = false;
    }
    UI.tab = nextTab;
    UI.mobileMenuOpen = false;
    if (UI.tab === 'settings' && UI.netlifyAvailable) {
      refreshServerUsersList().then(() => render());
    }
    render();
    return;
  }

  if (action === 'select-day') {
    if (e.target.closest('button') || e.target.closest('select') || e.target.closest('input') || e.target.closest('.slot-clickable')) return;
    UI.selectedDayStr = btn.dataset.date;
    render();
    return;
  }

  if (action === 'recalc-now') {
    S.settings.todayStartOverride = '';
    saveState();
    render();
    showToast(t('toastRecalc'));
    return;
  }

  /* --- Edit-Modals öffnen (Punkt 2, 3, 4) --- */
  if (action === 'edit-task') {
    UI.editModal = { type: 'task', id: btn.dataset.id };
    render();
    return;
  }
  if (action === 'edit-test') {
    UI.editModal = { type: 'test', id: btn.dataset.id };
    render();
    return;
  }
  if (action === 'edit-lecture') {
    UI.editModal = { type: 'lecture', id: btn.dataset.id };
    render();
    return;
  }
  if (action === 'open-lecture-detail') {
    UI.editModal = { type: 'lecture', id: btn.dataset.id, dateStr: btn.dataset.date || '' };
    render();
    return;
  }
  if (action === 'open-freeblock-modal') {
    UI.editModal = { type: 'freeblock', dateStr: btn.dataset.date, fbId: btn.dataset.fbid };
    render();
    return;
  }
  if (action === 'edit-event') {
    UI.editModal = { type: 'event', id: btn.dataset.id };
    render();
    return;
  }
  if (action === 'edit-subject') {
    UI.editModal = { type: 'subject', id: btn.dataset.id };
    render();
    return;
  }
  if (action === 'open-day-modal') {
    UI.editModal = { type: 'day', dateStr: btn.dataset.date, focus: btn.dataset.focus || '' };
    render();
    return;
  }
  if (action === 'open-buffer-modal') {
    UI.editModal = {
      type: 'buffer',
      dateStr: btn.dataset.date,
      bufferKey: btn.dataset.bufkey,
      secondaryBufferKey: btn.dataset.bufkey2 || '',
      lectureId: btn.dataset.lecid || '',
      position: btn.dataset.pos || '',
      currentMin: Number(btn.dataset.cur) || 20
    };
    render();
    return;
  }
  if (action === 'open-break-modal') {
    UI.editModal = {
      type: 'break',
      dateStr: btn.dataset.date,
      breakKey: btn.dataset.bkey,
      currentMin: Number(btn.dataset.cur) || 15
    };
    render();
    return;
  }

  /* --- Transit & Breaks quick actions --- */
  if (action === 'buffer-delete') {
    const dOvr = getDayOverride(btn.dataset.date);
    dOvr.bufferOverrides[btn.dataset.bufkey] = 0;
    saveState();
    render();
    showToast(t('toastTransitDeleted'));
    return;
  }

  if (action === 'buffer-adjust') {
    const dOvr = getDayOverride(btn.dataset.date);
    const cur = Number(btn.dataset.cur) || 20;
    const delta = Number(btn.dataset.delta) || 0;
    const next = Math.max(0, cur + delta);
    dOvr.bufferOverrides[btn.dataset.bufkey] = next;
    saveState();
    render();
    showToast(next === 0 ? t('toastTransitDeleted') : t('toastTransitSet', { min: next }));
    return;
  }

  if (action === 'lunch-delete') {
    const dOvr = getDayOverride(btn.dataset.date);
    dOvr.lunchDurationMin = 0;
    saveState();
    render();
    showToast(t('toastBreakDeleted'));
    return;
  }

  if (action === 'lunch-adjust') {
    const dOvr = getDayOverride(btn.dataset.date);
    const cur = dOvr.lunchDurationMin !== null && dOvr.lunchDurationMin !== undefined
      ? Number(dOvr.lunchDurationMin)
      : (Number(S.settings.afternoonBreakMin) || 75);
    const delta = Number(btn.dataset.delta) || 0;
    const next = Math.max(0, cur + delta);
    dOvr.lunchDurationMin = next;
    saveState();
    render();
    showToast(next === 0 ? t('toastBreakDeleted') : t('toastBreakSet', { min: next }));
    return;
  }

  if (action === 'break-delete') {
    const dOvr = getDayOverride(btn.dataset.date);
    dOvr.breakOverrides[btn.dataset.bkey] = 0;
    saveState();
    render();
    showToast(t('toastBreakDeleted'));
    return;
  }

  if (action === 'break-adjust') {
    const dOvr = getDayOverride(btn.dataset.date);
    const cur = Number(btn.dataset.cur) || 15;
    const delta = Number(btn.dataset.delta) || 0;
    const next = Math.max(0, cur + delta);
    dOvr.breakOverrides[btn.dataset.bkey] = next;
    saveState();
    render();
    showToast(next === 0 ? t('toastBreakDeleted') : t('toastBreakSet', { min: next }));
    return;
  }

  /* --- Free time & Day off actions --- */
  if (action === 'day-toggle-off') {
    const dateStr = btn.dataset.date;
    const dOvr = getDayOverride(dateStr);
    dOvr.isDayOff = !dOvr.isDayOff;
    saveState();
    render();
    showToast(dOvr.isDayOff
      ? t('toastDayOff', { date: formatDateNice(dateStr) })
      : t('toastDayOn', { date: formatDateNice(dateStr) }));
    return;
  }

  if (action === 'slot-keep-free') {
    const dateStr = btn.dataset.date;
    const startMin = Number(btn.dataset.start);
    const endMin = Number(btn.dataset.end);
    const dOvr = getDayOverride(dateStr);
    dOvr.freeBlocks.push({
      id: uid(),
      startMin,
      endMin,
      title: t('freeTime')
    });
    saveState();
    render();
    showToast(t('toastSlotKeptFree', { start: minToTime(startMin), end: minToTime(endMin) }));
    return;
  }

  if (action === 'quick-freeblock') {
    const dateStr = btn.dataset.date;
    const startMin = timeToMin(btn.dataset.start);
    const endMin = timeToMin(btn.dataset.end);
    const dOvr = getDayOverride(dateStr);
    dOvr.freeBlocks.push({
      id: uid(),
      startMin,
      endMin,
      title: btn.dataset.title || t('freeTime')
    });
    saveState();
    render();
    showToast(t('toastSlotKeptFree', { start: btn.dataset.start, end: btn.dataset.end }));
    return;
  }

  if (action === 'del-freeblock') {
    const dateStr = btn.dataset.date;
    const fbId = btn.dataset.fbid;
    const dOvr = getDayOverride(dateStr);
    dOvr.freeBlocks = dOvr.freeBlocks.filter(x => x.id !== fbId);
    saveState();
    render();
    showToast(t('toastFreeRemoved'));
    return;
  }

  if (action === 'reset-day-overrides') {
    const dateStr = btn.dataset.date;
    if (S.dayOverrides) delete S.dayOverrides[dateStr];
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastDayReset', { date: formatDateNice(dateStr) }));
    return;
  }

  /* --- Modal quick actions --- */
  if (action === 'edit-quick-work') {
    const delta = Number(btn.dataset.min) || 0;
    const remInp = document.getElementById('edit-task-rem-inp');
    const wrkInp = document.getElementById('edit-task-worked-inp');
    if (remInp && wrkInp) {
      wrkInp.value = (Number(wrkInp.value) || 0) + delta;
      remInp.value = Math.max(0, (Number(remInp.value) || 0) - delta);
    }
    return;
  }

  if (action === 'edit-quick-add-rem') {
    const delta = Number(btn.dataset.min) || 30;
    const remInp = document.getElementById('edit-task-rem-inp');
    if (remInp) {
      remInp.value = (Number(remInp.value) || 0) + delta;
    }
    return;
  }

  if (action === 'task-unpin') {
    const task = S.tasks.find(x => x.id === btn.dataset.id);
    if (task) {
      task.pinnedSlot = null;
      task.pinnedDurationMin = null;
      task.notBefore = '';
      task.notBeforeMin = null;
      const dInp = document.getElementById('edit-task-pin-date');
      const tInp = document.getElementById('edit-task-pin-time');
      if (dInp) dInp.value = '';
      if (tInp) tInp.value = '';
      saveState();
      render();
      showToast(t('toastTaskUnpinned', { title: task.title }));
    }
    return;
  }

  if (action === 'modal-task-postpone-day') {
    const task = S.tasks.find(x => x.id === btn.dataset.id);
    if (task) {
      const baseDate = btn.dataset.date || toDateStr(new Date());
      task.pinnedSlot = null;
      task.pinnedDurationMin = null;
      task.notBefore = addDays(baseDate, 1);
      task.notBeforeMin = null;
      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastTaskPostponed', { title: task.title, date: formatDateNice(task.notBefore) }));
    }
    return;
  }

  if (action === 'modal-task-postpone-week') {
    const task = S.tasks.find(x => x.id === btn.dataset.id);
    if (task) {
      const todayStr = toDateStr(new Date());
      const base = task.notBefore && task.notBefore > todayStr ? task.notBefore : todayStr;
      task.pinnedSlot = null;
      task.pinnedDurationMin = null;
      task.notBefore = getNextMondayStr(base);
      task.notBeforeMin = null;
      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastTaskNextWeek', { title: task.title, date: formatDateNice(task.notBefore) }));
    }
    return;
  }

  if (action === 'modal-slot-keep-free') {
    const dateStr = btn.dataset.date;
    const startMin = Number(btn.dataset.start);
    const endMin = Number(btn.dataset.end);
    const dOvr = getDayOverride(dateStr);
    dOvr.freeBlocks.push({
      id: uid(),
      startMin,
      endMin,
      title: t('freeTime')
    });
    if (UI.editModal && UI.editModal.id) {
      const task = S.tasks.find(x => x.id === UI.editModal.id);
      if (task && task.pinnedSlot && task.pinnedSlot.dateStr === dateStr && task.pinnedSlot.startMin === startMin) {
        task.pinnedSlot = null;
      }
    }
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastSlotKeptFree', { start: minToTime(startMin), end: minToTime(endMin) }));
    return;
  }

  if (action === 'modal-task-del') {
    S.tasks = S.tasks.filter(x => x.id !== btn.dataset.id);
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastTaskDeleted'));
    return;
  }

  if (action === 'modal-lec-toggle-attend') {
    const lecId = btn.dataset.lecid;
    const dateStr = btn.dataset.date;
    const key = `${lecId}__${dateStr}`;
    S.lectureStatus = S.lectureStatus || {};
    if (S.lectureStatus[key] === 'attended') {
      delete S.lectureStatus[key];
      showToast(t('toastLecUnattended'));
    } else {
      S.lectureStatus[key] = 'attended';
      const lec = S.lectures.find(l => l.id === lecId);
      const subj = lec ? getSubject(lec.subjectId) : null;
      const dur = lec ? Math.max(0, timeToMin(lec.end) - timeToMin(lec.start)) : 90;
      showToast(t('toastLecAttended', { dur: formatDuration(dur), subject: subj ? subj.name : t('subjectFallback') }));
    }
    UI.editModal = null;
    saveState();
    render();
    return;
  }

  if (action === 'modal-lec-skip') {
    const lecId = btn.dataset.lecid;
    const dateStr = btn.dataset.date;
    const key = `${lecId}__${dateStr}`;
    S.lectureStatus = S.lectureStatus || {};
    S.lectureStatus[key] = 'skipped';
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastLecSkipped'));
    return;
  }

  if (action === 'modal-lec-del') {
    S.lectures = S.lectures.filter(x => x.id !== btn.dataset.id);
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastLecDeleted'));
    return;
  }

  if (action === 'modal-test-del') {
    const testId = btn.dataset.id;
    S.tests = S.tests.filter(x => x.id !== testId);
    S.tasks = S.tasks.filter(x => !(x.testId === testId && x.isTestPrep));
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastTestDeleted'));
    return;
  }

  if (action === 'modal-ev-del') {
    S.events = S.events.filter(x => x.id !== btn.dataset.id);
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastEventDeleted'));
    return;
  }

  if (action === 'modal-del-freeblock') {
    const dateStr = btn.dataset.date;
    const fbId = btn.dataset.fbid;
    const dOvr = getDayOverride(dateStr);
    dOvr.freeBlocks = dOvr.freeBlocks.filter(x => x.id !== fbId);
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastFreeRemoved'));
    return;
  }

  if (action === 'task-done') {
    const task = S.tasks.find(x => x.id === btn.dataset.id);
    if (task) {
      const addedMin = Number(task.remainingMinutes) || 0;
      task.workedMinutes = (Number(task.workedMinutes) || 0) + addedMin;
      task.done = true;
      task.remainingMinutes = 0;
      task.pinnedSlot = null;
      task.pinnedDurationMin = null;
      task.notBefore = '';
      task.notBeforeMin = null;
      saveState();
      render();
      const subj = getSubject(task.subjectId);
      showToast(t('toastTaskDone', { title: task.title, dur: formatDuration(addedMin), subject: subj.name }));
    }
    return;
  }

  if (action === 'block-complete') {
    const task = S.tasks.find(x => x.id === btn.dataset.id);
    const min = Number(btn.dataset.min) || 30;
    if (task) {
      const actualDone = Math.min(task.remainingMinutes, min);
      task.workedMinutes = (Number(task.workedMinutes) || 0) + actualDone;
      task.remainingMinutes = Math.max(0, task.remainingMinutes - actualDone);
      const subj = getSubject(task.subjectId);
      if (task.remainingMinutes === 0) {
        task.done = true;
        showToast(t('toastTaskDone', { title: task.title, dur: formatDuration(actualDone), subject: subj.name }));
      } else {
        showToast(t('toastProgressSavedWorked', { min: actualDone, subject: subj.name, rem: formatDuration(task.remainingMinutes) }));
      }
      saveState();
      render();
    }
    return;
  }

  if (action === 'task-partial') {
    UI.progressModalTaskId = btn.dataset.id;
    render();
    return;
  }

  if (action === 'task-postpone-day' || action === 'slot-postpone-day') {
    const task = S.tasks.find(x => x.id === btn.dataset.id);
    if (task) {
      const baseDate = btn.dataset.date || (task.notBefore && task.notBefore > toDateStr(new Date()) ? task.notBefore : toDateStr(new Date()));
      task.pinnedSlot = null;
      task.notBefore = addDays(baseDate, 1);
      saveState();
      render();
      showToast(t('toastTaskPostponed', { title: task.title, date: formatDateNice(task.notBefore) }));
    }
    return;
  }

  if (action === 'task-postpone-week') {
    const task = S.tasks.find(x => x.id === btn.dataset.id);
    if (task) {
      const todayStr = toDateStr(new Date());
      const base = task.notBefore && task.notBefore > todayStr ? task.notBefore : todayStr;
      task.pinnedSlot = null;
      task.notBefore = getNextMondayStr(base);
      saveState();
      render();
      showToast(t('toastTaskNextWeek', { title: task.title, date: formatDateNice(task.notBefore) }));
    }
    return;
  }

  if (action === 'lec-toggle-attend') {
    const lecId = btn.dataset.lecid;
    const dateStr = btn.dataset.date;
    const key = `${lecId}__${dateStr}`;
    S.lectureStatus = S.lectureStatus || {};
    if (S.lectureStatus[key] === 'attended') {
      delete S.lectureStatus[key];
      showToast(t('toastLecUnattended'));
    } else {
      S.lectureStatus[key] = 'attended';
      const lec = S.lectures.find(l => l.id === lecId);
      const subj = lec ? getSubject(lec.subjectId) : null;
      const dur = lec ? Math.max(0, timeToMin(lec.end) - timeToMin(lec.start)) : 90;
      showToast(t('toastLecAttended', { dur: formatDuration(dur), subject: subj ? subj.name : t('subjectFallback') }));
    }
    saveState();
    render();
    return;
  }

  if (action === 'lec-skip') {
    const lecId = btn.dataset.lecid;
    const dateStr = btn.dataset.date;
    const key = `${lecId}__${dateStr}`;
    S.lectureStatus = S.lectureStatus || {};
    S.lectureStatus[key] = 'skipped';
    saveState();
    render();
    showToast(t('toastLecSkipped'));
    return;
  }

  if (action === 'lec-restore') {
    const lecId = btn.dataset.lecid;
    const dateStr = btn.dataset.date;
    const key = `${lecId}__${dateStr}`;
    if (S.lectureStatus) delete S.lectureStatus[key];
    saveState();
    render();
    showToast(t('toastLecRestored'));
    return;
  }

  if (action === 'close-modal') {
    UI.progressModalTaskId = null;
    UI.editModal = null;
    render();
    return;
  }

  if (action === 'close-modal-bg') {
    const startedOnBackdrop = modalBackdropMouseDown;
    modalBackdropMouseDown = false;
    if (!startedOnBackdrop || e.target !== btn) return;
    UI.progressModalTaskId = null;
    UI.editModal = null;
    render();
    return;
  }

  if (action === 'quick-sub-min') {
    const delta = Number(btn.dataset.min) || 0;
    const remInp = document.getElementById('modal-rem-inp');
    const wrkInp = document.getElementById('modal-worked-inp');
    if (remInp && wrkInp) {
      const curRem = Number(remInp.value) || 0;
      const curWrk = Number(wrkInp.value) || 0;
      wrkInp.value = curWrk + delta;
      remInp.value = Math.max(0, curRem - delta);
    }
    return;
  }

  if (action === 'quick-add-rem') {
    const delta = Number(btn.dataset.min) || 30;
    const remInp = document.getElementById('modal-rem-inp');
    if (remInp) {
      remInp.value = (Number(remInp.value) || 0) + delta;
    }
    return;
  }

  if (action === 'task-del') {
    S.tasks = S.tasks.filter(x => x.id !== btn.dataset.id);
    saveState();
    render();
    showToast(t('toastTaskDeleted'));
    return;
  }

  if (action === 'subj-up' || action === 'subj-down') {
    const sorted = [...S.subjects].sort((a, b) => a.baseRank - b.baseRank);
    const idx = sorted.findIndex(s => s.id === btn.dataset.id);
    const swapIdx = action === 'subj-up' ? idx - 1 : idx + 1;
    if (idx >= 0 && swapIdx >= 0 && swapIdx < sorted.length) {
      const tmp = sorted[idx];
      sorted[idx] = sorted[swapIdx];
      sorted[swapIdx] = tmp;
      sorted.forEach((s, i) => { s.baseRank = i + 1; });
      saveState();
      render();
      showToast(t('toastSubjRankChanged'));
    }
    return;
  }

  if (action === 'subj-del') {
    const id = btn.dataset.id;
    S.subjects = S.subjects.filter(s => s.id !== id);
    S.subjects.sort((a, b) => a.baseRank - b.baseRank).forEach((s, i) => { s.baseRank = i + 1; });
    S.tasks = S.tasks.filter(x => x.subjectId !== id);
    S.tests = S.tests.filter(x => x.subjectId !== id);
    S.lectures = S.lectures.filter(l => l.subjectId !== id);
    saveState();
    render();
    showToast(t('toastSubjDeleted'));
    return;
  }

  if (action === 'test-del') {
    const testId = btn.dataset.id;
    S.tests = S.tests.filter(x => x.id !== testId);
    S.tasks = S.tasks.filter(x => !(x.testId === testId && x.isTestPrep));
    saveState();
    render();
    showToast(t('toastTestDeleted'));
    return;
  }

  if (action === 'lec-del') {
    S.lectures = S.lectures.filter(x => x.id !== btn.dataset.id);
    saveState();
    render();
    showToast(t('toastLecDeleted'));
    return;
  }

  if (action === 'ev-del') {
    S.events = S.events.filter(x => x.id !== btn.dataset.id);
    saveState();
    render();
    showToast(t('toastEventDeleted'));
    return;
  }

  if (action === 'reset-all') {
    if (confirm(t('confirmResetAll'))) {
      S = normalizeStateObject(null);
      saveState();
      render();
      showToast(t('toastResetAll'));
    }
    return;
  }
});

document.addEventListener('change', e => {
  const el = e.target;
  if (el.id === 'cal-jump-date') {
    if (el.value) {
      UI.viewStartDate = getMondayOfWeek(el.value);
      UI.selectedDayStr = el.value;
      render();
    }
  } else if (el.id === 'create-task-start' || el.id === 'create-task-end') {
    const form = document.getElementById('create-modal-form');
    if (form && form.elements.start && form.elements.end && form.elements.minutes) {
      const sMin = timeToMin(form.elements.start.value);
      const eMin = timeToMin(form.elements.end.value);
      if (eMin > sMin) {
        form.elements.minutes.value = eMin - sMin;
      }
    }
  } else if (el.id === 'edit-lec-online-chk') {
    const row = document.getElementById('edit-lec-transit-row');
    if (row) row.style.opacity = el.checked ? '0.45' : '1';
  } else if (el.dataset.action === 'subj-color') {
    const subj = S.subjects.find(s => s.id === el.dataset.id);
    if (subj) {
      subj.color = el.value;
      saveState();
      render();
    }
  } else if (el.id === 'import-json-inp') {
    const file = el.files && el.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        S = normalizeStateObject(parsed);
        saveState();
        render();
        showToast(t('toastBackupImported'));
      } catch (err) {
        showToast(t('toastInvalidJson'));
      }
    };
    reader.readAsText(file);
  }
});

document.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;

  if (form.id === 'auth-form') {
    const f = form.elements;
    const username = f.username.value.trim();
    const password = f.password.value;
    if (!username || !password) return;

    const uKey = cleanUsername(username);
    const passHash = await computePasswordHash(username, password);
    UI.authError = '';

    if (UI.netlifyAvailable) {
      SESSION = { username, passHash };
      const resp = await syncWithNetlify('auth');
      if (!resp || !resp.ok) {
        SESSION = null;
        UI.authError = resp?.error || t('errLoginFailed');
        render();
        return;
      }
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(SESSION));
      S = resp.data?.state ? normalizeStateObject(resp.data.state) : loadStateForCurrentUser();
      saveState(true);
      await refreshServerUsersList();
      render();
      showToast(t('toastSignedIn', { user: username }));
      return;
    }

    const reg = getLocalUsersRegistry();
    const existingLocal = reg[uKey];

    if (existingLocal && existingLocal.passHash && existingLocal.passHash !== passHash) {
      UI.authError = t('errWrongPassword');
      render();
      return;
    }

    SESSION = { username, passHash };
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(SESSION));
    S = loadStateForCurrentUser();
    saveState();
    render();
    showToast(t('toastSignedIn', { user: username }));
    return;
  }

  if (form.id === 'add-subject-form' || form.id === 'create-subject-form') {
    const f = form.elements;
    const name = f.name ? f.name.value.trim() : '';
    if (!name) {
      showToast(t('valNeedName'));
      if (f.name) f.name.focus();
      return;
    }
    const cpVal = Number(String(f.cp?.value || '6').replace(',', '.'));
    const newId = 'subj_' + uid();
    S.subjects.push({
      id: newId,
      name,
      color: f.color?.value || '#3b82f6',
      cp: (cpVal > 0 && !isNaN(cpVal)) ? cpVal : 6,
      baseRank: S.subjects.length + 1
    });
    UI.selectedSubjectId = newId;
    if (form.id === 'create-subject-form') {
      UI.editModal = null;
    }
    saveState();
    render();
    showToast(t('toastSubjCreated', { name }));
    return;
  }

  if (form.id === 'settings-form') {
    const f = form.elements;
    S.settings.hoursPerCp = Number(f.hoursPerCp.value) || 30;
    S.settings.examPrepLeadDays = Number(f.examPrepLeadDays.value) || 14;
    S.settings.bonusPrepLeadDays = Number(f.bonusPrepLeadDays.value) || 7;
    S.settings.dayStart = f.dayStart.value || '08:30';
    S.settings.dayEnd = f.dayEnd.value || '20:00';
    S.settings.crunchEnd = f.crunchEnd.value || '23:00';
    S.settings.maxDailyStudyMin = Number(f.maxDailyStudyMin.value) || 300;
    S.settings.maxBlockMin = Number(f.maxBlockMin.value) || 60;
    S.settings.minBreakMin = Math.max(0, Number(f.minBreakMin.value) ?? 15);
    S.settings.longBreakMin = Math.max(0, Number(f.longBreakMin.value) ?? 30);
    S.settings.transitBufferMin = Math.max(0, Number(f.transitBufferMin.value) ?? 20);
    S.settings.afternoonBreakMin = Math.max(0, Number(f.afternoonBreakMin.value) ?? 75);
    S.settings.dinnerBreakMin = Math.max(0, Number(f.dinnerBreakMin.value) ?? 45);
    S.settings.horizonDays = Number(f.horizonDays.value) || 10;
    saveState();
    render();
    showToast(t('toastSettingsSaved'));
    return;
  }

  if (form.id === 'progress-modal-form') {
    const task = S.tasks.find(x => x.id === UI.progressModalTaskId);
    const justWorked = Math.max(0, Number(form.elements.justWorkedMinutes.value) || 0);
    const rem = Math.max(0, Number(form.elements.remainingMinutes.value) || 0);
    if (task) {
      task.workedMinutes = (Number(task.workedMinutes) || 0) + justWorked;
      task.remainingMinutes = rem;
      if (rem === 0) {
        task.done = true;
      }
      UI.progressModalTaskId = null;
      saveState();
      render();
      const subj = getSubject(task.subjectId);
      showToast(justWorked > 0
        ? t('toastProgressSavedWorked', { min: justWorked, subject: subj.name, rem: formatDuration(rem) })
        : t('toastProgressSaved', { rem: formatDuration(rem) }));
    }
    return;
  }

  /* --- Save edit modals --- */
  if (form.id === 'edit-task-form') {
    const f = form.elements;
    const task = S.tasks.find(x => x.id === f.id.value);
    if (task) {
      const title = f.title ? f.title.value.trim() : '';
      if (!title) {
        showToast(t('valNeedTitle'));
        if (f.title) f.title.focus();
        return;
      }
      task.title = title;
      task.subjectId = f.subjectId.value;
      task.relevance = Number(f.relevance.value) || 3;
      task.remainingMinutes = Math.max(0, Number(f.remainingMinutes.value) || 0);
      task.workedMinutes = Math.max(0, Number(f.workedMinutes.value) || 0);
      task.totalMinutes = Math.max(task.totalMinutes || 60, task.remainingMinutes + task.workedMinutes);
      task.due = f.due.value || '';
      task.testId = f.testId.value || '';
      task.waitForLeadWindow = !!(task.testId && f.waitForLeadWindow.checked);
      if (!task.waitForLeadWindow) task.forceActiveNow = true;

      const pinDate = f.pinDate ? f.pinDate.value : '';
      const pinStart = f.pinStart ? f.pinStart.value : '';
      if (pinDate && pinStart) {
        const pStartMin = timeToMin(pinStart);
        task.pinnedSlot = { dateStr: pinDate, startMin: pStartMin };
        task.notBefore = pinDate;
        task.notBeforeMin = pStartMin;
      } else {
        if (task.pinnedSlot) {
          task.notBefore = '';
          task.notBeforeMin = null;
        }
        task.pinnedSlot = null;
        task.pinnedDurationMin = null;
      }

      task.done = task.remainingMinutes === 0;
      if (task.done) {
        task.pinnedSlot = null;
        task.pinnedDurationMin = null;
        task.notBefore = '';
        task.notBeforeMin = null;
      }

      UI.editModal = null;
      saveState();
      render();
      showToast(task.pinnedSlot
        ? t('toastTaskPinnedSave', { title: task.title, date: formatDateNice(task.pinnedSlot.dateStr), time: minToTime(task.pinnedSlot.startMin) })
        : t('toastTaskUpdated', { title: task.title }));
    }
    return;
  }

  if (form.id === 'edit-freeblock-form') {
    const f = form.elements;
    const dateStr = f.dateStr.value;
    const fbId = f.fbId.value;
    const sMin = timeToMin(f.start.value);
    const eMin = timeToMin(f.end.value);
    if (eMin <= sMin) {
      showToast(t('valEndAfterStart'));
      return;
    }
    const dOvr = getDayOverride(dateStr);
    const fb = dOvr.freeBlocks.find(x => x.id === fbId);
    if (fb) {
      fb.title = f.title.value.trim() || t('freeTime');
      fb.startMin = sMin;
      fb.endMin = eMin;
    }
    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastFreeUpdated'));
    return;
  }

  if (form.id === 'create-modal-form') {
    const f = form.elements;
    const tab = f.createTab.value;

    if (tab === 'task') {
      if (!f.subjectId || !f.subjectId.value) {
        showToast(t('valNeedSubject'));
        return;
      }
      const title = f.title ? f.title.value.trim() : '';
      if (!title) {
        showToast(t('valNeedTitle'));
        if (f.title) f.title.focus();
        return;
      }
      const min = Math.max(5, Number(f.minutes?.value) || 60);
      const rel = Number(f.relevance?.value) || 3;
      const pinChecked = !!(f.pinToSlot && f.pinToSlot.checked);
      const pinDate = f.date ? f.date.value : '';
      const pinStart = f.start ? f.start.value : '';
      const isPinned = !!(pinChecked && pinDate && pinStart);
      const pStartMin = isPinned ? timeToMin(pinStart) : null;

      S.tasks.push({
        id: uid(),
        title,
        subjectId: f.subjectId.value,
        relevance: rel,
        totalMinutes: min,
        remainingMinutes: min,
        workedMinutes: 0,
        notBefore: isPinned ? pinDate : '',
        notBeforeMin: isPinned ? pStartMin : null,
        due: f.due ? (f.due.value || '') : '',
        testId: '',
        isTestPrep: false,
        waitForLeadWindow: false,
        pinnedSlot: isPinned ? { dateStr: pinDate, startMin: pStartMin } : null,
        pinnedDurationMin: null,
        done: false
      });
      UI.editModal = null;
      saveState();
      render();
      showToast(isPinned ? t('toastTaskCreatedPinned', { title }) : t('toastTaskCreated', { title }));
      return;
    }

    if (tab === 'lecture') {
      if (!f.subjectId || !f.subjectId.value) {
        showToast(t('valNeedSubject'));
        return;
      }
      const title = f.title ? f.title.value.trim() : '';
      if (!title) {
        showToast(t('valNeedTitle'));
        if (f.title) f.title.focus();
        return;
      }
      if (timeToMin(f.end?.value) <= timeToMin(f.start?.value)) {
        showToast(t('valEndAfterStart'));
        return;
      }
      const roomStr = f.room ? f.room.value.trim() : '';
      const online = (f.isOnline && f.isOnline.checked) || /online|zoom|teams/i.test(roomStr);
      S.lectures.push({
        id: uid(),
        subjectId: f.subjectId.value,
        title,
        weekday: Number(f.weekday.value),
        start: f.start.value,
        end: f.end.value,
        room: roomStr,
        isOnline: online,
        transitBeforeMin: online ? 0 : (S.settings.transitBufferMin ?? 20),
        transitAfterMin: online ? 0 : (S.settings.transitBufferMin ?? 20)
      });
      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastLecCreated', { title }));
      return;
    }

    if (tab === 'test') {
      if (!f.subjectId || !f.subjectId.value) {
        showToast(t('valNeedSubject'));
        return;
      }
      const title = f.title ? f.title.value.trim() : '';
      if (!title) {
        showToast(t('valNeedTitle'));
        if (f.title) f.title.focus();
        return;
      }
      const dateVal = f.date?.value || toDateStr(new Date());
      const testId = uid();
      const type = f.testType.value;
      const prepHours = Math.max(0, Number(String(f.prepHours?.value || '0').replace(',', '.')) || 0);
      const prepMin = Math.round(prepHours * 60);
      const leadDays = Math.max(1, Number(f.leadDays?.value) || (type === 'exam' ? 14 : 7));

      const newTest = {
        id: testId,
        type,
        subjectId: f.subjectId.value,
        title,
        date: dateVal,
        start: f.start?.value || '10:00',
        durationMin: type === 'bonus_submission' ? 0 : (Number(f.durationMin?.value) || 45),
        relevance: Number(f.relevance?.value) || 3,
        difficulty: Number(f.difficulty?.value) || 3,
        leadDays
      };
      S.tests.push(newTest);

      if (prepMin > 0) {
        S.tasks.push({
          id: uid(),
          title: type === 'bonus_submission' ? `${t('workPrefix')}: ${title}` : `${t('prepPrefix')}: ${title}`,
          subjectId: newTest.subjectId,
          relevance: newTest.relevance,
          totalMinutes: prepMin,
          remainingMinutes: prepMin,
          workedMinutes: 0,
          notBefore: '',
          notBeforeMin: null,
          due: newTest.date,
          testId,
          isTestPrep: true,
          waitForLeadWindow: true,
          pinnedSlot: null,
          pinnedDurationMin: null,
          done: false
        });
      }
      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastTestCreated', { title }));
      return;
    }

    if (tab === 'event') {
      const title = f.title?.value.trim() || t('freeTime');
      const dateStr = f.date?.value || toDateStr(new Date());
      const kind = f.eventKind ? f.eventKind.value : 'freeblock';
      const isAllDay = !!(f.allDay && f.allDay.checked);
      const sMin = timeToMin(f.start?.value || '14:00');
      const eMin = timeToMin(f.end?.value || '15:00');

      if (!isAllDay && eMin <= sMin) {
        showToast(t('valEndAfterStart'));
        return;
      }

      if (kind === 'freeblock' && !isAllDay) {
        const dOvr = getDayOverride(dateStr);
        dOvr.freeBlocks.push({
          id: uid(),
          startMin: sMin,
          endMin: eMin,
          title
        });
        UI.editModal = null;
        saveState();
        render();
        showToast(t('toastFreeCreated', { title }));
        return;
      }

      S.events.push({
        id: uid(),
        title,
        startDate: dateStr,
        endDate: dateStr,
        allDay: isAllDay,
        start: f.start?.value || '17:00',
        end: f.end?.value || '19:00',
        needsTransit: kind !== 'freeblock'
      });
      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastEventCreated', { title }));
      return;
    }
    return;
  }

  if (form.id === 'edit-test-form') {
    const f = form.elements;
    const test = S.tests.find(x => x.id === f.id.value);
    if (test) {
      const title = f.title ? f.title.value.trim() : '';
      if (!title) {
        showToast(t('valNeedTitle'));
        if (f.title) f.title.focus();
        return;
      }
      test.type = f.type.value;
      test.subjectId = f.subjectId.value;
      test.title = title;
      test.date = f.date.value || test.date;
      test.start = f.start.value || '10:00';
      test.durationMin = test.type === 'bonus_submission' ? 0 : (Number(f.durationMin.value) || 45);
      test.relevance = Number(f.relevance.value) || 3;
      test.difficulty = Number(f.difficulty.value) || 3;
      test.leadDays = Math.max(1, Number(f.leadDays.value) || 14);

      const prepHoursNum = Number(String(f.prepHours?.value || '0').replace(',', '.')) || 0;
      const prepMin = Math.round(Math.max(0, prepHoursNum) * 60);
      let linkedTask = S.tasks.find(x => x.testId === test.id && shouldTaskWaitForLeadWindow(x)) || S.tasks.find(x => x.testId === test.id && x.isTestPrep);

      if (linkedTask) {
        linkedTask.title = test.type === 'bonus_submission' ? `${t('workPrefix')}: ${test.title}` : `${t('prepPrefix')}: ${test.title}`;
        linkedTask.subjectId = test.subjectId;
        linkedTask.relevance = test.relevance;
        linkedTask.due = test.date;
        linkedTask.remainingMinutes = prepMin;
        linkedTask.totalMinutes = Math.max(prepMin, (linkedTask.workedMinutes || 0) + prepMin);
        linkedTask.done = prepMin === 0;
      } else if (prepMin > 0) {
        S.tasks.push({
          id: uid(),
          title: test.type === 'bonus_submission' ? `${t('workPrefix')}: ${test.title}` : `${t('prepPrefix')}: ${test.title}`,
          subjectId: test.subjectId,
          relevance: test.relevance,
          totalMinutes: prepMin,
          remainingMinutes: prepMin,
          workedMinutes: 0,
          notBefore: '',
          notBeforeMin: null,
          due: test.date,
          testId: test.id,
          isTestPrep: true,
          waitForLeadWindow: true,
          pinnedSlot: null,
          pinnedDurationMin: null,
          done: false
        });
      }

      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastTestUpdated', { title: test.title }));
    }
    return;
  }

  if (form.id === 'edit-lecture-form') {
    const f = form.elements;
    const lec = S.lectures.find(x => x.id === f.id.value);
    if (lec) {
      const title = f.title ? f.title.value.trim() : '';
      if (!title) {
        showToast(t('valNeedTitle'));
        if (f.title) f.title.focus();
        return;
      }
      if (timeToMin(f.end.value) <= timeToMin(f.start.value)) {
        showToast(t('valEndAfterStart'));
        return;
      }
      lec.subjectId = f.subjectId.value;
      lec.title = title;
      lec.weekday = Number(f.weekday.value);
      lec.start = f.start.value;
      lec.end = f.end.value;
      lec.room = f.room.value.trim();
      lec.isOnline = f.isOnline.checked;
      lec.transitBeforeMin = lec.isOnline ? 0 : Math.max(0, Number(f.transitBeforeMin.value) || 0);
      lec.transitAfterMin = lec.isOnline ? 0 : Math.max(0, Number(f.transitAfterMin.value) || 0);
      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastLecUpdated', { title: lec.title }));
    }
    return;
  }

  if (form.id === 'edit-event-form') {
    const f = form.elements;
    const ev = S.events.find(x => x.id === f.id.value);
    if (ev) {
      const title = f.title ? f.title.value.trim() : '';
      if (!title) {
        showToast(t('valNeedTitle'));
        if (f.title) f.title.focus();
        return;
      }
      if (!f.allDay.checked && timeToMin(f.end.value) <= timeToMin(f.start.value)) {
        showToast(t('valEndAfterStart'));
        return;
      }
      ev.title = title;
      ev.startDate = f.startDate.value || ev.startDate;
      ev.endDate = f.endDate.value && f.endDate.value >= ev.startDate ? f.endDate.value : ev.startDate;
      ev.allDay = f.allDay.checked;
      ev.start = f.start.value || '17:00';
      ev.end = f.end.value || '19:00';
      ev.needsTransit = !f.noTransit.checked;
      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastEventUpdated', { title: ev.title }));
    }
    return;
  }

  if (form.id === 'edit-subject-form') {
    const f = form.elements;
    const subj = S.subjects.find(x => x.id === f.id.value);
    if (subj) {
      const name = f.name ? f.name.value.trim() : '';
      if (!name) {
        showToast(t('valNeedName'));
        if (f.name) f.name.focus();
        return;
      }
      const cpVal = Number(String(f.cp?.value || '6').replace(',', '.'));
      subj.name = name;
      subj.cp = (cpVal >= 0 && !isNaN(cpVal)) ? cpVal : 6;
      subj.color = f.color.value || subj.color;
      UI.editModal = null;
      saveState();
      render();
      showToast(t('toastSubjUpdated', { name: subj.name }));
    }
    return;
  }

  if (form.id === 'edit-buffer-form') {
    const f = form.elements;
    const dateStr = f.dateStr.value;
    const bufKey = f.bufferKey.value;
    const secBufKey = f.secondaryBufferKey ? f.secondaryBufferKey.value : '';
    const lecId = f.lectureId.value;
    const pos = f.position.value;
    const min = Math.max(0, Number(f.minutes.value) || 0);

    const dOvr = getDayOverride(dateStr);
    dOvr.bufferOverrides[bufKey] = min;
    if (secBufKey) {
      dOvr.bufferOverrides[secBufKey] = 0;
    }

    if (lecId && f.applyToLectureAlways && f.applyToLectureAlways.checked) {
      const lec = S.lectures.find(x => x.id === lecId);
      if (lec) {
        if (pos === 'before') lec.transitBeforeMin = min;
        if (pos === 'after') lec.transitAfterMin = min;
      }
    }

    UI.editModal = null;
    saveState();
    render();
    showToast(min === 0 ? t('toastTransitDeleted') : t('toastTransitSet', { min }));
    return;
  }

  if (form.id === 'edit-break-form') {
    const f = form.elements;
    const dateStr = f.dateStr.value;
    const brkKey = f.breakKey.value;
    const min = Math.max(0, Number(f.minutes.value) || 0);

    const dOvr = getDayOverride(dateStr);
    dOvr.breakOverrides[brkKey] = min;
    if (f.applyAllDayBreaks && f.applyAllDayBreaks.checked) {
      dOvr.studyBreakMin = min;
    }

    UI.editModal = null;
    saveState();
    render();
    showToast(min === 0 ? t('toastBreakDeleted') : t('toastBreakSet', { min }));
    return;
  }

  if (form.id === 'add-freeblock-form') {
    const f = form.elements;
    const dateStr = f.dateStr.value;
    const sMin = timeToMin(f.start.value);
    const eMin = timeToMin(f.end.value);
    if (eMin <= sMin) {
      showToast(t('valEndAfterStart'));
      return;
    }
    const dOvr = getDayOverride(dateStr);
    dOvr.freeBlocks.push({
      id: uid(),
      startMin: sMin,
      endMin: eMin,
      title: f.title.value.trim() || t('freeTime')
    });
    saveState();
    render();
    showToast(t('toastSlotKeptFree', { start: f.start.value, end: f.end.value }));
    return;
  }

  if (form.id === 'edit-day-settings-form') {
    const f = form.elements;
    const dateStr = f.dateStr.value;
    const dOvr = getDayOverride(dateStr);
    dOvr.isDayOff = f.isDayOff.checked;
    dOvr.maxStudyMin = f.maxStudyMin.value !== '' ? Math.max(0, Number(f.maxStudyMin.value)) : null;
    dOvr.lunchDurationMin = f.lunchDurationMin.value !== '' ? Math.max(0, Number(f.lunchDurationMin.value)) : null;
    dOvr.lunchStartMin = f.lunchStartTime.value ? timeToMin(f.lunchStartTime.value) : null;

    UI.editModal = null;
    saveState();
    render();
    showToast(t('toastDaySaved', { date: formatDateNice(dateStr) }));
    return;
  }
});

// Escape-Taste schließt offene Modals
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && (UI.editModal || UI.progressModalTaskId)) {
    UI.editModal = null;
    UI.progressModalTaskId = null;
    render();
  }
});

/* ==========================================================================
   Kalender-Interaktionen: Drag & Drop (Lernblöcke) + Click/Drag (Neu erstellen)
   ========================================================================== */

let CAL_INTERACT = null;

function snapTo15(min) {
  return Math.round(min / 15) * 15;
}

function findDayColAtX(clientX) {
  const cols = document.querySelectorAll('.cal-day-col');
  for (const col of cols) {
    const r = col.getBoundingClientRect();
    if (clientX >= r.left && clientX <= r.right) {
      return { col, rect: r };
    }
  }
  return null;
}

function cleanupCalInteract() {
  if (!CAL_INTERACT) return;
  if (CAL_INTERACT.sourceEl) {
    CAL_INTERACT.sourceEl.classList.remove('is-dragging-source');
    CAL_INTERACT.sourceEl.classList.remove('is-resizing');
  }
  if (CAL_INTERACT.ghostEl && CAL_INTERACT.ghostEl.parentNode) {
    CAL_INTERACT.ghostEl.parentNode.removeChild(CAL_INTERACT.ghostEl);
  }
  if (CAL_INTERACT.badgeEl && CAL_INTERACT.badgeEl.parentNode) {
    CAL_INTERACT.badgeEl.parentNode.removeChild(CAL_INTERACT.badgeEl);
  }
  CAL_INTERACT = null;
}

document.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  if (UI.tab !== 'plan' || UI.editModal || UI.progressModalTaskId) return;
  if (e.target.closest('button') || e.target.closest('input') || e.target.closest('select')) return;

  // Fall 0: Resize-Handle (unterer oder oberer Rand von Lernblock, Event oder Freizeitblock)
  const resizeHandle = e.target.closest('.cal-resize-handle');
  if (resizeHandle) {
    const blockEl = resizeHandle.closest('.cal-block');
    const colEl = blockEl ? blockEl.closest('.cal-day-col') : null;
    if (blockEl && colEl) {
      e.preventDefault();
      e.stopPropagation();
      const dir = resizeHandle.dataset.resizeDir === 'top' ? 'top' : 'bottom';
      const origStartMin = Number(blockEl.dataset.start);
      const origEndMin = Number(blockEl.dataset.end);
      blockEl.classList.add('is-resizing');

      const badge = document.createElement('div');
      badge.className = 'cal-resize-badge';
      badge.textContent = `${minToTime(origStartMin)} – ${minToTime(origEndMin)} (${origEndMin - origStartMin}m)`;
      blockEl.appendChild(badge);

      CAL_INTERACT = {
        mode: 'resize',
        pointerId: e.pointerId,
        dir,
        blockType: blockEl.dataset.blockType,
        sourceEl: blockEl,
        colEl,
        dateStr: blockEl.dataset.date,
        taskId: blockEl.dataset.taskId || '',
        eventId: blockEl.dataset.eventId || '',
        fbId: blockEl.dataset.fbid || '',
        isPinned: blockEl.dataset.isPinned === '1',
        title: blockEl.dataset.title || '',
        origStartMin,
        origEndMin,
        newStartMin: origStartMin,
        newEndMin: origEndMin,
        badgeEl: badge
      };
      return;
    }
  }

  // Fall 1: Lernblock (Study) -> Klick öffnet Detail-Modal, Ziehen verschiebt & pinnt gesamte Aufgabe ab dort an (15-Min.-Takt)
  const studyEl = e.target.closest('.cal-block.type-study');
  if (studyEl) {
    const rect = studyEl.getBoundingClientRect();
    CAL_INTERACT = {
      mode: 'study-pending',
      pointerId: e.pointerId,
      sourceEl: studyEl,
      taskId: studyEl.dataset.taskId,
      origDate: studyEl.dataset.date,
      origStartMin: Number(studyEl.dataset.start),
      origEndMin: Number(studyEl.dataset.end),
      durationMin: Math.max(15, Number(studyEl.dataset.dur) || 60),
      title: studyEl.dataset.title || '',
      color: studyEl.dataset.color || '#3b82f6',
      startX: e.clientX,
      startY: e.clientY,
      grabOffsetY: e.clientY - rect.top,
      targetDate: studyEl.dataset.date,
      targetStartMin: Number(studyEl.dataset.start),
      ghostEl: null
    };
    return;
  }

  // Fall 2: Leerer Bereich in einer Tagesspalte -> Klick (60 Min.) oder Ziehen öffnet „Neu erstellen“-Modal
  if (e.target.closest('.cal-block')) return;
  const colEl = e.target.closest('.cal-day-col');
  if (!colEl) return;

  const colRect = colEl.getBoundingClientRect();
  const relY = e.clientY - colRect.top;
  const rawMin = CAL_START_MIN + relY / CAL_PX_PER_MIN;
  const anchorMin = Math.max(CAL_START_MIN, Math.min(CAL_END_MIN - 15, Math.floor(rawMin / 15) * 15));

  CAL_INTERACT = {
    mode: 'create-pending',
    pointerId: e.pointerId,
    dateStr: colEl.dataset.calDate,
    colEl,
    colRect,
    startX: e.clientX,
    startY: e.clientY,
    anchorMin,
    curStartMin: anchorMin,
    curEndMin: Math.min(CAL_END_MIN, anchorMin + 60),
    ghostEl: null
  };
});

document.addEventListener('pointermove', e => {
  if (!CAL_INTERACT || e.pointerId !== CAL_INTERACT.pointerId) return;

  // 0. Block-Resize (15-Minuten-Takt, Mindestdauer 15 Min.)
  if (CAL_INTERACT.mode === 'resize') {
    e.preventDefault();
    const rect = CAL_INTERACT.colEl.getBoundingClientRect();
    const rawMin = CAL_START_MIN + (e.clientY - rect.top) / CAL_PX_PER_MIN;
    const snapped = snapTo15(rawMin);

    let newStart = CAL_INTERACT.origStartMin;
    let newEnd = CAL_INTERACT.origEndMin;

    if (CAL_INTERACT.dir === 'bottom') {
      newEnd = Math.max(CAL_INTERACT.origStartMin + 15, Math.min(CAL_END_MIN, snapped));
    } else {
      newStart = Math.min(CAL_INTERACT.origEndMin - 15, Math.max(CAL_START_MIN, snapped));
    }

    CAL_INTERACT.newStartMin = newStart;
    CAL_INTERACT.newEndMin = newEnd;

    const topPx = (newStart - CAL_START_MIN) * CAL_PX_PER_MIN;
    const heightPx = Math.max(15, (newEnd - newStart) * CAL_PX_PER_MIN);
    CAL_INTERACT.sourceEl.style.top = `${topPx}px`;
    CAL_INTERACT.sourceEl.style.height = `${heightPx}px`;
    CAL_INTERACT.sourceEl.classList.toggle('is-compact', heightPx < 30);

    if (CAL_INTERACT.badgeEl) {
      CAL_INTERACT.badgeEl.textContent = `${minToTime(newStart)} – ${minToTime(newEnd)} (${newEnd - newStart}m)`;
    }
    return;
  }

  // A. Lernblock ziehen
  if (CAL_INTERACT.mode === 'study-pending' || CAL_INTERACT.mode === 'study-drag') {
    const dist = Math.hypot(e.clientX - CAL_INTERACT.startX, e.clientY - CAL_INTERACT.startY);
    if (CAL_INTERACT.mode === 'study-pending') {
      if (dist < 6) return;
      CAL_INTERACT.mode = 'study-drag';
      CAL_INTERACT.sourceEl.classList.add('is-dragging-source');
      const ghost = document.createElement('div');
      ghost.className = 'cal-drag-ghost';
      ghost.style.setProperty('--sl-c', CAL_INTERACT.color);
      ghost.innerHTML = `<span class="cal-drag-ghost-time"></span><span class="cal-drag-ghost-title">${icon('pin', 11)} ${esc(CAL_INTERACT.title)}</span>`;
      CAL_INTERACT.ghostEl = ghost;
    }

    e.preventDefault();
    const hit = findDayColAtX(e.clientX);
    if (!hit) return;

    const { col, rect } = hit;
    const rawStart = CAL_START_MIN + (e.clientY - rect.top - CAL_INTERACT.grabOffsetY) / CAL_PX_PER_MIN;
    const maxStart = CAL_END_MIN - CAL_INTERACT.durationMin;
    const snapped = Math.max(CAL_START_MIN, Math.min(maxStart, snapTo15(rawStart)));

    CAL_INTERACT.targetDate = col.dataset.calDate;
    CAL_INTERACT.targetStartMin = snapped;

    const ghost = CAL_INTERACT.ghostEl;
    if (ghost.parentNode !== col) {
      col.appendChild(ghost);
    }
    ghost.style.top = `${(snapped - CAL_START_MIN) * CAL_PX_PER_MIN}px`;
    ghost.style.height = `${Math.max(20, CAL_INTERACT.durationMin * CAL_PX_PER_MIN)}px`;
    ghost.querySelector('.cal-drag-ghost-time').textContent =
      `${minToTime(snapped)} – ${minToTime(snapped + CAL_INTERACT.durationMin)}`;
    return;
  }

  // B. Leeren Bereich ziehen zum Neu-Erstellen
  if (CAL_INTERACT.mode === 'create-pending' || CAL_INTERACT.mode === 'create-drag') {
    const dy = Math.abs(e.clientY - CAL_INTERACT.startY);
    const dx = Math.abs(e.clientX - CAL_INTERACT.startX);

    if (CAL_INTERACT.mode === 'create-pending') {
      // Auf Touch: horizontales Wischen als Scrollen behandeln
      if (e.pointerType !== 'mouse' && dx > 12) {
        cleanupCalInteract();
        return;
      }
      if (dy < 8) return;
      CAL_INTERACT.mode = 'create-drag';
      const ghost = document.createElement('div');
      ghost.className = 'cal-create-ghost';
      CAL_INTERACT.colEl.appendChild(ghost);
      CAL_INTERACT.ghostEl = ghost;
    }

    e.preventDefault();
    const rect = CAL_INTERACT.colEl.getBoundingClientRect();
    const rawMin = CAL_START_MIN + (e.clientY - rect.top) / CAL_PX_PER_MIN;
    const curMin = Math.max(CAL_START_MIN, Math.min(CAL_END_MIN, snapTo15(rawMin)));

    let sMin, eMin;
    if (curMin >= CAL_INTERACT.anchorMin) {
      sMin = CAL_INTERACT.anchorMin;
      eMin = Math.min(CAL_END_MIN, Math.max(sMin + 15, curMin));
    } else {
      sMin = Math.max(CAL_START_MIN, curMin);
      eMin = Math.min(CAL_END_MIN, Math.max(sMin + 15, CAL_INTERACT.anchorMin + 15));
    }

    CAL_INTERACT.curStartMin = sMin;
    CAL_INTERACT.curEndMin = eMin;

    const ghost = CAL_INTERACT.ghostEl;
    ghost.style.top = `${(sMin - CAL_START_MIN) * CAL_PX_PER_MIN}px`;
    ghost.style.height = `${Math.max(15, (eMin - sMin) * CAL_PX_PER_MIN)}px`;
    ghost.textContent = `${minToTime(sMin)} – ${minToTime(eMin)}`;
  }
});

document.addEventListener('pointerup', e => {
  if (!CAL_INTERACT || e.pointerId !== CAL_INTERACT.pointerId) return;
  const st = CAL_INTERACT;
  cleanupCalInteract();

  if (st.mode === 'resize') {
    // Verhindern, dass das anschließende click-Event das Detail-Modal öffnet
    SUPPRESS_NEXT_CLICK = true;
    setTimeout(() => { SUPPRESS_NEXT_CLICK = false; }, 140);

    const changed = (st.newStartMin !== st.origStartMin || st.newEndMin !== st.origEndMin);
    if (!changed) {
      render();
      return;
    }

    const origDur = st.origEndMin - st.origStartMin;
    const newDur = Math.max(15, st.newEndMin - st.newStartMin);
    const delta = newDur - origDur;

    if (st.blockType === 'study') {
      const task = S.tasks.find(x => x.id === st.taskId);
      if (task) {
        task.remainingMinutes = Math.max(15, (Number(task.remainingMinutes) || origDur) + delta);
        task.totalMinutes = Math.max(Number(task.totalMinutes) || 0, (Number(task.workedMinutes) || 0) + task.remainingMinutes);
        const maxBlock = Number(S.settings.maxBlockMin) || 60;
        if (st.dir === 'top' || st.isPinned || newDur !== maxBlock) {
          task.pinnedSlot = { dateStr: st.dateStr, startMin: st.newStartMin };
          task.pinnedDurationMin = newDur;
          task.notBefore = st.dateStr;
          task.notBeforeMin = st.newStartMin;
        }
        saveState();
        render();
        showToast(t('toastTaskResized', { title: task.title, dur: formatDuration(newDur), rem: formatDuration(task.remainingMinutes) }));
      }
      return;
    }

    if (st.blockType === 'event') {
      const ev = S.events.find(x => x.id === st.eventId);
      if (ev) {
        ev.start = minToTime(st.newStartMin);
        ev.end = minToTime(st.newEndMin);
        saveState();
        render();
        showToast(t('toastEventResized', { title: ev.title, start: ev.start, end: ev.end }));
      }
      return;
    }

    if (st.blockType === 'freeblock') {
      const dOvr = getDayOverride(st.dateStr);
      const fb = dOvr.freeBlocks.find(x => x.id === st.fbId);
      if (fb) {
        fb.startMin = st.newStartMin;
        fb.endMin = st.newEndMin;
        saveState();
        render();
        showToast(t('toastFreeResized', { start: minToTime(fb.startMin), end: minToTime(fb.endMin) }));
      }
      return;
    }
    return;
  }

  if (st.mode === 'study-pending') {
    UI.selectedDayStr = st.origDate;
    UI.editModal = {
      type: 'task',
      id: st.taskId,
      dateStr: st.origDate,
      startMin: st.origStartMin,
      endMin: st.origEndMin,
      durationMin: st.durationMin
    };
    render();
    return;
  }

  if (st.mode === 'study-drag') {
    const task = S.tasks.find(x => x.id === st.taskId);
    if (task && st.targetDate) {
      task.pinnedSlot = {
        dateStr: st.targetDate,
        startMin: st.targetStartMin
      };
      // Earliest start point for the entire task (prevents earlier blocks on multi-block tasks)
      task.notBefore = st.targetDate;
      task.notBeforeMin = st.targetStartMin;
      UI.selectedDayStr = st.targetDate;
      saveState();
      render();
      showToast(t('toastTaskDragged', { title: task.title, date: formatDateNice(st.targetDate), time: minToTime(st.targetStartMin) }));
    }
    return;
  }

  if (st.mode === 'create-pending' || st.mode === 'create-drag') {
    const startMin = st.mode === 'create-pending' ? st.anchorMin : st.curStartMin;
    const endMin = st.mode === 'create-pending'
      ? Math.min(CAL_END_MIN, st.anchorMin + 60)
      : Math.max(startMin + 15, st.curEndMin);

    UI.selectedDayStr = st.dateStr;
    UI.editModal = {
      type: 'create',
      createTab: S.subjects.length > 0 ? 'task' : 'event',
      dateStr: st.dateStr,
      startMin,
      endMin
    };
    render();
  }
});

document.addEventListener('pointercancel', () => {
  cleanupCalInteract();
});

// Rote Aktuelle-Uhrzeit-Linie jede Minute sanft aktualisieren
setInterval(() => {
  const line = document.getElementById('cal-now-line');
  if (!line) return;
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  if (nowMin >= CAL_START_MIN && nowMin <= CAL_END_MIN) {
    line.style.display = '';
    line.style.top = `${(nowMin - CAL_START_MIN) * CAL_PX_PER_MIN}px`;
  } else {
    line.style.display = 'none';
  }
}, 60000);

// Initialer Start
render();
