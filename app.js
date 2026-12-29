// ==========================================================================
// Hashevaynu Web App — UI & Router
// ==========================================================================

import {
  LINKS,
  SPEAKERS,
  TOPICS,
  SHAS_ORG_BY_SEFARIA,
  speakerOwnsSeries,
  getLastDaf,
  extractDafNumber,
  parseDafRef,
  formatDuration,
  formatDurationShort,
  formatDate,
  isSecureHttps,
  escapeHtml,
  badgeForSeries,
  splitDescriptionRows,
} from './data.js';
import { AppStore, AudioPlayer } from './store.js';

// ---------- Inline SVG Icons ----------
const ICONS = {
  shiurim: `<svg viewBox="0 0 24 24" class="icon"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  daf: `<svg viewBox="0 0 24 24" class="icon"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H3.5A1.5 1.5 0 0 1 2 16V5.5ZM22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6A1.5 1.5 0 0 0 22 16V5.5Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
  textDoc: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 2v6h6M8 13h8M8 17h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  printPage: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H3.5A1.5 1.5 0 0 1 2 16V5.5ZM22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6A1.5 1.5 0 0 0 22 16V5.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  video: `<svg viewBox="0 0 24 24" class="icon icon-sm"><rect x="2" y="5" width="15" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m17 10 5-3v10l-5-3v-4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  series: `<svg viewBox="0 0 24 24" class="icon"><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Zm-9 9 9 4.5 9-4.5M3 16.5 12 21l9-4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  saved: `<svg viewBox="0 0 24 24" class="icon"><path d="M6 4h12v17l-6-4-6 4V4Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  savedFilled: `<svg viewBox="0 0 24 24" class="icon"><path d="M6 4h12v17l-6-4-6 4V4Z" fill="currentColor"/></svg>`,
  more: `<svg viewBox="0 0 24 24" class="icon"><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/></svg>`,
  search: `<svg viewBox="0 0 24 24" class="icon"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  play: `<svg viewBox="0 0 24 24" class="icon"><path d="M7 5v14l12-7L7 5Z" fill="currentColor"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" class="icon"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>`,
  back: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M9 18l6-6-6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" class="icon"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  share: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M12 16V4M8 8l4-4 4 4M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  download: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M12 4v12M8 12l4 4 4-4M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" class="icon"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" class="icon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" class="icon"><path d="M12 21s-7-4.5-9.5-8.5C.5 9 2.5 5 6.5 5c2.2 0 3.7 1.2 5.5 3.1C13.8 6.2 15.3 5 17.5 5 21.5 5 23.5 9 21.5 12.5 19 16.5 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" class="icon"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
  users: `<svg viewBox="0 0 24 24" class="icon"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" class="icon"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`,
  info: `<svg viewBox="0 0 24 24" class="icon"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  external: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M14 4h6v6M10 14L20 4M20 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" class="icon icon-sm"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8M21 3v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" class="icon icon-sm"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  expand: `<svg viewBox="0 0 24 24" class="icon"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  collapse: `<svg viewBox="0 0 24 24" class="icon"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

const TABS = [
  { id: 'shiurim', label: 'Shiurim', icon: ICONS.shiurim },
  { id: 'daf', label: 'Daf Yomi', icon: ICONS.daf },
  { id: 'series', label: 'Series', icon: ICONS.series },
  { id: 'saved', label: 'Saved', icon: ICONS.saved },
  { id: 'donate', label: 'Donate', icon: ICONS.heart, desktopOnly: true },
  { id: 'more', label: 'More', icon: ICONS.more },
];

// ---------- App State ----------
const store = new AppStore();
store.applyTheme();

const audioEl = document.getElementById('audio-element');
const player = new AudioPlayer(audioEl, store, showToast);

const ui = {
  tab: 'shiurim',
  route: null, // { name, ...params }
  history: [],
  seriesFilter: 'all',
  savedTab: 'saved', // saved | progress | history
  searchOpen: false,
  searchQuery: '',
  playerOpen: false,
  playerTab: 'controls', // controls | daf
  mediaMode: 'audio', // audio | video
  studioFullscreen: false,
  dafMode: 'text', // text | printed
  dafPageIndex: 0,
  dafTextState: { key: null, loading: false, pages: [], error: null },
};

// DOM references
const mainContent = document.getElementById('main-content');
const mobileAppBannerSlot = document.getElementById('mobile-app-banner-slot');
const sidebarNav = document.getElementById('sidebar-nav');
const mobileTabBar = document.getElementById('mobile-tab-bar');
const miniPlayerSlot = document.getElementById('mini-player-slot');
const sidebarEl = document.querySelector('.sidebar');
const searchOverlay = document.getElementById('search-overlay');
const playerOverlay = document.getElementById('player-overlay');
const modalOverlay = document.getElementById('modal-overlay');
const toastContainer = document.getElementById('toast-container');

// ---------- Helpers ----------
function showToast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

// ---------- Hash URL Router (Unique shareable URLs for GitHub Pages) ----------
let _syncingUrl = false;
let _initialHashApplied = false;

function buildCurrentHash() {
  if (ui.searchOpen) {
    return '#/search';
  }
  if (ui.playerOpen && player.current) {
    return `#/track/${encodeURIComponent(player.current.id)}`;
  }
  if (ui.route) {
    switch (ui.route.name) {
      case 'series': return `#/series/${encodeURIComponent(ui.route.id)}`;
      case 'masechta-map': return `#/series/${encodeURIComponent(ui.route.id)}/map`;
      case 'speaker': return `#/speaker/${encodeURIComponent(ui.route.id)}`;
      case 'topic': return `#/topic/${encodeURIComponent(ui.route.id)}`;
      case 'settings': return '#/settings';
      case 'donate': return '#/donate';
      case 'disclosures': return '#/disclosures';
    }
  }
  if (ui.tab && ui.tab !== 'shiurim') return `#/${ui.tab}`;
  return '#/';
}

function buildTrackUrl(epId) {
  return `${window.location.origin}${window.location.pathname}#/track/${encodeURIComponent(epId)}`;
}

function syncUrl(replace = false) {
  const next = buildCurrentHash();
  if (window.location.hash === next) return;
  _syncingUrl = true;
  if (replace) {
    history.replaceState(null, '', next);
  } else {
    window.location.hash = next;
  }
  setTimeout(() => { _syncingUrl = false; }, 0);
}

function applyHashRoute() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
  if (!raw) {
    ui.tab = 'shiurim';
    ui.route = null;
    ui.playerOpen = false;
    ui.searchOpen = false;
    renderAll();
    return;
  }
  const parts = raw.split('/').map((p) => decodeURIComponent(p));
  const [head, id, sub] = parts;

  if (head === 'search') {
    ui.searchOpen = true;
    renderSearchOverlay();
    return;
  }
  ui.searchOpen = false;

  if (head === 'track' && id) {
    const ep = store.episodesById.get(id);
    if (ep) {
      const series = store.seriesById.get(ep.seriesId);
      if (series) {
        ui.tab = 'series';
        ui.route = { name: 'series', id: series.id };
      }
      if (player.current?.id !== ep.id) {
        player.current = ep;
        player.queue = series?.tracks || [];
        player.currentTime = store.isFinished(ep.id) ? 0 : store.getPosition(ep.id);
        player.duration = Number(ep.duration || 0);
        player.audio.src = ep.audio;
        player.audio.playbackRate = player.speed;
      }
      ui.playerOpen = true;
      renderAll();
      return;
    }
  }

  ui.playerOpen = false;
  if (head === 'series' && id) {
    ui.tab = 'series';
    ui.route = sub === 'map' ? { name: 'masechta-map', id } : { name: 'series', id };
  } else if (head === 'speaker' && id) {
    ui.tab = 'more';
    ui.route = { name: 'speaker', id };
  } else if (head === 'topic' && id) {
    ui.tab = 'more';
    ui.route = { name: 'topic', id };
  } else if (['settings', 'donate', 'disclosures'].includes(head)) {
    ui.tab = head === 'donate' ? 'donate' : 'more';
    ui.route = head === 'donate' ? null : { name: head };
  } else if (['shiurim', 'daf', 'series', 'saved', 'donate', 'more'].includes(head)) {
    ui.tab = head;
    ui.route = null;
  }
  renderAll();
}

function navigateTab(tab) {
  ui.tab = tab;
  ui.route = null;
  ui.history = [];
  renderAll();
  syncUrl();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function pushRoute(route) {
  if (ui.route) ui.history.push(ui.route);
  ui.route = route;
  renderMain();
  syncUrl();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function popRoute() {
  ui.route = ui.history.pop() || null;
  renderMain();
  syncUrl();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function getEffectiveTheme() {
  const t = store.prefs.theme || 'system';
  if (t === 'dark' || t === 'light') return t;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function renderThemeButton() {
  const isDark = getEffectiveTheme() === 'dark';
  const iconEl = document.getElementById('sidebar-theme-icon');
  const labelEl = document.getElementById('sidebar-theme-label');
  if (iconEl) iconEl.innerHTML = isDark ? ICONS.sun : ICONS.moon;
  if (labelEl) labelEl.textContent = isDark ? 'Light mode' : 'Dark mode';
}

// ---------- Navigation Rendering ----------
function renderNav() {
  sidebarNav.innerHTML = TABS.map((t) => `
    <button class="nav-item ${ui.tab === t.id ? 'active' : ''}" data-action="tab" data-tab="${t.id}">
      ${t.icon}
      <span>${t.label}</span>
    </button>
  `).join('');

  mobileTabBar.innerHTML = TABS.filter((t) => !t.desktopOnly).map((t) => `
    <button class="tab-btn ${ui.tab === t.id ? 'active' : ''}" data-action="tab" data-tab="${t.id}">
      <span class="icon-wrap">${t.icon}</span>
      <span>${t.label}</span>
    </button>
  `).join('');

  renderThemeButton();
}

// ---------- Reusable Components ----------
function renderArtworkHtml(series, sizeClass = 'tile-art') {
  const bg = series?.color || '#0062E4';
  const badge = escapeHtml(badgeForSeries(series));
  const art = series?.artwork;
  if (art && isSecureHttps(art)) {
    return `<div class="${sizeClass}" style="background:${escapeHtml(bg)}">
      <img src="${escapeHtml(art)}" alt="${escapeHtml(series.short || series.title)}" loading="lazy" onerror="this.remove()" />
    </div>`;
  }
  return `<div class="${sizeClass}" style="background:linear-gradient(135deg, ${escapeHtml(bg)}, #101828)">
    <span>${badge}</span>
  </div>`;
}

function renderPlaylistTile(series) {
  return `<button class="playlist-tile" data-action="open-series" data-id="${escapeHtml(series.id)}">
    ${renderArtworkHtml(series)}
    <div class="tile-title">${escapeHtml(series.short || series.title)}</div>
    <div class="tile-sub">${series.tracks?.length || 0} shiurim</div>
  </button>`;
}

function renderContinueCard(ep, queueIds = 'inprogress') {
  const isCurrent = player.current?.id === ep.id;
  const isPlaying = isCurrent && player.isPlaying;
  const progress = Math.max(0.02, Math.min(0.99, store.getProgress(ep)));
  const pct = Math.round(progress * 100);
  const art = ep.artwork || ep.seriesArtwork;
  const bg = ep.seriesColor || '#0062E4';
  const remainingSec = Math.max(0, Number(ep.duration || 0) - store.getPosition(ep.id));
  const remLabel = remainingSec > 60 ? `${formatDurationShort(remainingSec)} left` : `${pct}%`;

  return `<div class="continue-card ${isCurrent ? 'playing' : ''}" data-action="play-ep" data-id="${escapeHtml(ep.id)}" data-queue="${escapeHtml(queueIds)}">
    <div class="continue-card-top">
      <div class="ep-art" style="background:${escapeHtml(bg)}; width:44px; height:44px;">
        ${art && isSecureHttps(art)
          ? `<img src="${escapeHtml(art)}" alt="" loading="lazy" onerror="this.remove()" />`
          : escapeHtml((ep.seriesTitle || 'HS').slice(0, 2).toUpperCase())}
      </div>
      <div class="continue-card-info">
        <div class="continue-card-title">${escapeHtml(ep.title)}</div>
        <div class="continue-card-meta">${escapeHtml(ep.seriesTitle || '')}</div>
      </div>
      <button class="play-circle-btn ${isCurrent ? 'active' : ''}" data-action="play-ep" data-id="${escapeHtml(ep.id)}" data-queue="${escapeHtml(queueIds)}" aria-label="${isPlaying ? 'Pause' : 'Play'}" style="width:34px; height:34px; flex-shrink:0;">
        ${isPlaying ? ICONS.pause : ICONS.play}
      </button>
    </div>
    <div class="continue-card-bottom">
      <div class="ep-progress"><div class="ep-progress-fill" style="width:${pct}%"></div></div>
      <span class="continue-card-pct">${escapeHtml(remLabel)}</span>
    </div>
  </div>`;
}

function renderEpisodeRow(ep, queueIds = null) {
  const isCurrent = player.current?.id === ep.id;
  const isPlaying = isCurrent && player.isPlaying;
  const progress = store.getProgress(ep);
  const done = progress >= 1;
  const saved = store.isSaved(ep.id);
  const art = ep.artwork || ep.seriesArtwork;
  const bg = ep.seriesColor || '#0062E4';
  const hasDaf = Boolean(parseDafRef(ep.title));
  const desc = store.getDescription(ep);
  const queueAttr = queueIds ? `data-queue="${escapeHtml(queueIds)}"` : '';

  return `<div class="episode-row ${isCurrent ? 'playing' : ''}" data-action="play-ep" data-id="${escapeHtml(ep.id)}" ${queueAttr}>
    <div class="ep-art" style="background:${escapeHtml(bg)}">
      ${art && isSecureHttps(art)
        ? `<img src="${escapeHtml(art)}" alt="" loading="lazy" onerror="this.remove()" />`
        : escapeHtml((ep.seriesTitle || 'HS').slice(0, 2).toUpperCase())}
    </div>
    <div class="ep-info">
      <div class="ep-title">${escapeHtml(ep.title)}</div>
      <div class="ep-meta">
        ${ep.date ? `<span>${escapeHtml(formatDate(ep.date))}</span>` : ''}
        ${ep.duration ? `<span>${ep.date ? '· ' : ''}${escapeHtml(formatDurationShort(ep.duration))}</span>` : ''}
        ${done ? `<span class="ep-badge done">${ICONS.check} Done</span>` : ''}
        ${hasDaf ? `<span class="ep-badge">Daf</span>` : ''}
      </div>
      ${desc ? `<div class="ep-desc-preview">${escapeHtml(desc)}</div>` : ''}
      ${progress > 0 && progress < 1 ? `
        <div class="ep-progress"><div class="ep-progress-fill" style="width:${Math.round(progress * 100)}%"></div></div>
      ` : ''}
    </div>
    <div class="ep-actions">
      <button class="play-circle-btn ${isCurrent ? 'active' : ''}" data-action="play-ep" data-id="${escapeHtml(ep.id)}" ${queueAttr} aria-label="${isPlaying ? 'Pause' : 'Play'}">
        ${progress > 0 && progress < 1 ? (() => {
          const r = 19;
          const circ = 2 * Math.PI * r;
          const dash = Math.max(4, Math.round(circ * progress * 10) / 10);
          return `<svg class="play-ring" viewBox="0 0 42 42" aria-hidden="true">
            <circle class="ring-track" cx="21" cy="21" r="${r}" />
            <circle class="ring-fill" cx="21" cy="21" r="${r}" stroke-dasharray="${dash} ${circ.toFixed(1)}" />
          </svg>`;
        })() : ''}
        ${isPlaying ? ICONS.pause : ICONS.play}
      </button>
    </div>
  </div>`;
}

// ---------- Screens ----------
function renderHomeScreen() {
  const announcements = store.getHomeAnnouncements();
  const todays = store.getTodaysDaf();
  const featured = store.getFeaturedPlaylists(10);
  const inProgress = store.getInProgressEpisodes(6);
  const recent = store.getRecentEpisodes(15);
  const heroSeries = store.playlists.filter((p) => p.category !== 'daf')
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.created || '').localeCompare(a.created || ''))[0] || featured[0];
  const recentQueueKey = 'recent';

  if (store.loading && store.playlists.length === 0) {
    return `<div class="empty-state"><div class="spinner"></div><p>Loading shiurim…</p></div>`;
  }

  return `
    <div class="page-header">
      <div class="page-header-left">
        <div>
          <h1 class="page-title"><span class="home-title-desktop">Hashevaynu Shiurim</span><span class="home-title-mobile">Hashevaynu</span></h1>
          <p class="page-subtitle">${store.episodesById.size.toLocaleString()} shiurim</p>
        </div>
      </div>
      <div class="header-actions">
        <button class="icon-btn desktop-only" data-action="refresh-live" title="Refresh catalog" aria-label="Refresh">${ICONS.refresh}</button>
        <button class="icon-btn mobile-only" data-action="open-search" aria-label="Search">${ICONS.search}</button>
      </div>
    </div>

    ${announcements.map((a) => `
      <div class="announcement-banner" data-action="open-announcement" data-id="${escapeHtml(a.id)}">
        <span class="announcement-badge">${escapeHtml(a.badge || 'Notice')}</span>
        <span class="announcement-text">${escapeHtml(a.title || a.body || '')}</span>
        ${ICONS.chevronRight}
      </div>
    `).join('')}

    <div class="hero-grid ${heroSeries ? 'two-col' : ''}">
      ${todays ? (() => {
        const dafArt = todays.episode.artwork || todays.episode.seriesArtwork || todays.series.artwork;
        const dafBadge = escapeHtml(badgeForSeries(todays.series));
        return `
        <div class="hero-card blue">
          <div class="hero-card-top">
            <div class="hero-card-copy">
              <div class="hero-eyebrow">Today's Daf Yomi</div>
              <h2 class="hero-title">${escapeHtml(todays.episode.title)}</h2>
              <p class="hero-meta">Rabbi Avi Zakutinsky · ${escapeHtml(formatDate(todays.episode.date))}${todays.episode.duration ? ' · ' + formatDurationShort(todays.episode.duration) : ''}</p>
            </div>
            <div class="hero-thumb">
              ${dafArt && isSecureHttps(dafArt)
                ? `<img src="${escapeHtml(dafArt)}" alt="${escapeHtml(todays.series.short || todays.series.title)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${dafBadge}'}))" />`
                : `<span>${dafBadge}</span>`}
            </div>
          </div>
          <div class="hero-actions">
            <button class="btn btn-white" data-action="play-ep" data-id="${escapeHtml(todays.episode.id)}" data-queue="series:${escapeHtml(todays.series.id)}">
              ${player.current?.id === todays.episode.id && player.isPlaying ? ICONS.pause + ' Pause' : ICONS.play + ' Play Daf'}
            </button>
            <button class="btn btn-white-outline" data-action="open-series" data-id="${escapeHtml(todays.series.id)}">Open Masechta</button>
          </div>
        </div>
      `; })() : ''}

      ${heroSeries ? (() => {
        const heroArt = heroSeries.artwork || heroSeries.tracks?.[0]?.artwork;
        const heroBadge = escapeHtml(badgeForSeries(heroSeries));
        const heroBg = escapeHtml(heroSeries.color || '#0062E4');
        return `
        <div class="hero-card surface">
          <div class="hero-card-top">
            <div class="hero-card-copy">
              <div class="hero-eyebrow">${heroSeries.pinned ? 'Pinned Series' : 'Featured Series'}</div>
              <h2 class="hero-title">${escapeHtml(heroSeries.short || heroSeries.title)}</h2>
              <p class="hero-meta">${heroSeries.tracks?.length || 0} shiurim · Updated ${escapeHtml(formatDate(heroSeries.lastModified || heroSeries.created))}</p>
            </div>
            <div class="hero-thumb" style="background:linear-gradient(135deg, ${heroBg}, #101828)">
              ${heroArt && isSecureHttps(heroArt)
                ? `<img src="${escapeHtml(heroArt)}" alt="${escapeHtml(heroSeries.short || heroSeries.title)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${heroBadge}'}))" />`
                : `<span>${heroBadge}</span>`}
            </div>
          </div>
          <div class="hero-actions">
            <button class="btn btn-primary" data-action="open-series" data-id="${escapeHtml(heroSeries.id)}">Browse Series</button>
            <button class="btn btn-secondary" data-action="tab" data-tab="series">All Series</button>
          </div>
        </div>
      `; })() : ''}
    </div>

    ${inProgress.length > 0 ? `
      <section class="section">
        <div class="section-header">
          <h2 class="section-title">Continue Listening</h2>
          <button class="section-action" data-action="open-saved-tab" data-sub="progress">See all ${ICONS.chevronRight}</button>
        </div>
        <div class="continue-grid">
          ${inProgress.slice(0, 6).map((ep) => renderContinueCard(ep, 'inprogress')).join('')}
        </div>
      </section>
    ` : ''}

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Featured Playlists</h2>
        <button class="section-action" data-action="tab" data-tab="series">See all ${ICONS.chevronRight}</button>
      </div>
      <div class="h-scroll">
        ${featured.map(renderPlaylistTile).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Latest Shiurim</h2>
        <button class="section-action" data-action="open-search">Search all ${ICONS.chevronRight}</button>
      </div>
      <div class="card">
        ${recent.map((ep) => renderEpisodeRow(ep, recentQueueKey)).join('')}
      </div>
    </section>
  `;
}

function renderDafScreen() {
  const masechtos = store.getDafSeries();
  const current = masechtos[0];
  const todays = store.getTodaysDaf();

  const learnedCount = current
    ? (current.tracks || []).filter((ep) => store.isFinished(ep.id)).length
    : 0;
  const totalCount = current?.tracks?.length || 0;
  const pct = totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0;

  return `
    <div class="page-header">
      <div class="page-header-left">
        <div>
          <h1 class="page-title">Daf Yomi</h1>
          <p class="page-subtitle">Rabbi Avi Zakutinsky</p>
        </div>
      </div>
      <div class="header-actions">
        <button class="icon-btn mobile-only" data-action="open-search" aria-label="Search">${ICONS.search}</button>
      </div>
    </div>

    ${todays ? `
      <div class="hero-card blue" style="margin-bottom:20px;">
        <div>
          <div class="hero-eyebrow">Today's Daf</div>
          <h2 class="hero-title">${escapeHtml(todays.episode.title)}</h2>
          <p class="hero-meta">${escapeHtml(formatDate(todays.episode.date))}${todays.episode.duration ? ' · ' + formatDurationShort(todays.episode.duration) : ''}</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-white" data-action="play-ep" data-id="${escapeHtml(todays.episode.id)}" data-queue="series:${escapeHtml(todays.series.id)}">
            ${player.current?.id === todays.episode.id && player.isPlaying ? ICONS.pause + ' Pause' : ICONS.play + ' Listen'}
          </button>
          <button class="btn btn-white-outline" data-action="open-daf-text" data-id="${escapeHtml(todays.episode.id)}">Read Daf Text</button>
        </div>
      </div>
    ` : ''}

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">All Masechtos (${masechtos.length})</h2>
      </div>
      <div class="series-grid">
        ${masechtos.map(renderPlaylistTile).join('')}
      </div>
    </section>
  `;
}

function renderMasechtaMapScreen(seriesId) {
  const series = store.seriesById.get(seriesId);
  if (!series) return `<div class="empty-state"><h3>Masechta not found</h3></div>`;

  const lastDaf = getLastDaf(series.short || series.title) || 100;
  const byDaf = new Map();
  for (const ep of series.tracks || []) {
    const n = extractDafNumber(ep.title);
    if (n && !byDaf.has(n)) byDaf.set(n, ep);
  }

  let cells = '';
  for (let d = 2; d <= lastDaf; d++) {
    const ep = byDaf.get(d);
    if (!ep) {
      cells += `<div class="daf-cell">${d}</div>`;
      continue;
    }
    const p = store.getProgress(ep);
    const cls = p >= 1 ? 'done' : p > 0 ? 'in-progress' : 'available';
    cells += `<button class="daf-cell ${cls}" data-action="play-ep" data-id="${escapeHtml(ep.id)}" data-queue="series:${escapeHtml(series.id)}" title="${escapeHtml(ep.title)}">${d}</button>`;
  }

  const doneCount = (series.tracks || []).filter((e) => store.isFinished(e.id)).length;

  return `
    <button class="back-btn" data-action="back">${ICONS.back} Back</button>
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(series.short || series.title)}</h1>
        <p class="page-subtitle">Daf Map · ${doneCount} of ${series.tracks?.length || 0} completed</p>
      </div>
      <button class="btn btn-secondary btn-sm" data-action="open-series" data-id="${escapeHtml(series.id)}">List View</button>
    </div>

    <div class="card">
      <div class="daf-grid">${cells}</div>
    </div>
    <p class="helper-text">Tap any available daf to play. Blue = completed, light blue = in progress.</p>
  `;
}

function renderSpeakersAndTopicsHtml() {
  const rankedTopics = TOPICS
    .map((t) => ({ ...t, count: (store.topicIndex.get(t.id) || []).length }))
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count);

  return `
    <section class="section">
      <div class="section-header"><h2 class="section-title">Speakers</h2></div>
      <div class="speaker-grid">
        ${SPEAKERS.map((s) => `
          <button class="speaker-card" data-action="open-speaker" data-id="${escapeHtml(s.id)}">
            <img src="${escapeHtml(s.photoUrl)}" alt="${escapeHtml(s.name)}" class="speaker-avatar" loading="lazy" />
            <div>
              <div style="font-size:15px; font-weight:700;">${escapeHtml(s.name)}</div>
              <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${escapeHtml(s.role)}</div>
            </div>
          </button>
        `).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header"><h2 class="section-title">Browse by Topic</h2></div>
      <div class="topic-grid">
        ${rankedTopics.map((t) => `
          <button class="topic-chip" data-action="open-topic" data-id="${escapeHtml(t.id)}">
            <span>${escapeHtml(t.name)}</span>
            <span class="topic-count">${t.count}</span>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

function isAssortedHalachosSeries(series) {
  if (!series) return false;
  return String(series.id) === '1521512398' ||
    /assorted halachos/i.test(series.title || '') ||
    /assorted halachos/i.test(series.short || '');
}

function renderAssortedHalachosCard(series) {
  if (!series) return '';
  const bg = escapeHtml(series.color || '#0F6B5C');
  const art = series.artwork || series.tracks?.[0]?.artwork;
  const badge = escapeHtml(badgeForSeries(series));
  return `
    <div class="hero-card" style="background:${bg}; color:#FFFFFF; margin-bottom:18px;">
      <div class="hero-card-top">
        <div class="hero-card-copy">
          <div class="hero-eyebrow">Halacha Q&amp;A</div>
          <h2 class="hero-title">${escapeHtml(series.short || series.title)}</h2>
          <p class="hero-meta" style="opacity:0.92;">Practical halacha questions answered by Rabbi Avi Zakutinsky</p>
        </div>
        <div class="hero-thumb">
          ${art && isSecureHttps(art)
            ? `<img src="${escapeHtml(art)}" alt="${escapeHtml(series.short || series.title)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${badge}'}))" />`
            : `<span>${badge}</span>`}
        </div>
      </div>
      <div class="hero-actions">
        <button class="btn btn-white" data-action="open-series" data-id="${escapeHtml(series.id)}">View</button>
        <a class="btn btn-white-outline" href="${LINKS.assortedHalachosEmail}">Ask a Question</a>
      </div>
    </div>
  `;
}

function renderSeriesListScreen() {
  const categories = (store.categories || []).filter((c) => {
    if (c.id === 'more') return false;
    return store.playlists.some((p) => p.category === c.id);
  });
  const activeCat = ui.seriesFilter === 'more' ? 'all' : ui.seriesFilter;
  const filtered = activeCat === 'all'
    ? store.playlists
    : store.playlists.filter((p) => p.category === activeCat);
  const assortedSeries = store.playlists.find(isAssortedHalachosSeries);

  return `
    <div class="page-header">
      <div class="page-header-left">
        <div>
          <h1 class="page-title">Series</h1>
          <p class="page-subtitle desktop-only">${store.playlists.length} playlists across Halacha, Daf Yomi, Machshava &amp; more</p>
        </div>
      </div>
      <div class="header-actions">
        <button class="icon-btn mobile-only" data-action="open-search" aria-label="Search">${ICONS.search}</button>
      </div>
    </div>

    ${(activeCat === 'all' || activeCat === 'halacha') && assortedSeries ? renderAssortedHalachosCard(assortedSeries) : ''}

    <div class="pill-row">
      <button class="pill-btn ${activeCat === 'all' ? 'active' : ''}" data-action="series-filter" data-cat="all">All (${store.playlists.length})</button>
      ${categories.map((c) => {
        const count = store.playlists.filter((p) => p.category === c.id).length;
        return `<button class="pill-btn ${activeCat === c.id ? 'active' : ''}" data-action="series-filter" data-cat="${escapeHtml(c.id)}">${escapeHtml(c.title)} (${count})</button>`;
      }).join('')}
    </div>

    <div class="series-grid">
      ${filtered.map(renderPlaylistTile).join('')}
    </div>

    ${renderSpeakersAndTopicsHtml()}
  `;
}

function renderSeriesDetailScreen(seriesId) {
  const series = store.seriesById.get(seriesId);
  if (!series) return `<div class="empty-state"><h3>Series not found</h3></div>`;

  const tracks = series.tracks || [];
  const isDaf = series.category === 'daf';
  const isAssorted = isAssortedHalachosSeries(series);

  let dafMapHtml = '';
  if (isDaf) {
    const lastDaf = getLastDaf(series.short || series.title) || 100;
    const byDaf = new Map();
    for (const ep of tracks) {
      const n = extractDafNumber(ep.title);
      if (n && !byDaf.has(n)) byDaf.set(n, ep);
    }
    let cells = '';
    for (let d = 2; d <= lastDaf; d++) {
      const ep = byDaf.get(d);
      if (!ep) {
        cells += `<div class="daf-cell">${d}</div>`;
        continue;
      }
      const p = store.getProgress(ep);
      const cls = p >= 1 ? 'done' : p > 0 ? 'in-progress' : 'available';
      cells += `<button class="daf-cell ${cls}" data-action="play-ep" data-id="${escapeHtml(ep.id)}" data-queue="series:${escapeHtml(series.id)}" title="${escapeHtml(ep.title)}">${d}</button>`;
    }
    dafMapHtml = `
      <details class="daf-map-accordion">
        <summary class="daf-map-summary">
          <span>Daf Map</span>
          <span class="daf-map-summary-chevron">${ICONS.chevronRight}</span>
        </summary>
        <div class="daf-grid">${cells}</div>
      </details>
    `;
  }

  return `
    <button class="back-btn" data-action="back">${ICONS.back} Back</button>

    <div class="hero-card surface desktop-only" style="margin-bottom:16px;">
      <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap;">
        <div style="width:96px; flex-shrink:0;">${renderArtworkHtml(series, 'tile-art')}</div>
        <div style="flex:1; min-width:200px;">
          <div class="hero-eyebrow">${escapeHtml(series.category || 'Series')}</div>
          <h1 class="hero-title" style="margin-top:4px;">${escapeHtml(series.short || series.title)}</h1>
          <p class="hero-meta">${tracks.length} shiurim</p>
          <div class="hero-actions" style="margin-top:12px;">
            ${tracks[0] ? `<button class="btn btn-primary btn-sm" data-action="play-ep" data-id="${escapeHtml(tracks[0].id)}" data-queue="series:${escapeHtml(series.id)}">${ICONS.play} Play Latest</button>` : ''}
            ${isAssorted ? `<a class="btn btn-secondary btn-sm" href="${LINKS.assortedHalachosEmail}">Ask a Question</a>` : ''}
          </div>
        </div>
      </div>
    </div>

    <div class="page-header mobile-only" style="margin-bottom:14px;">
      <div>
        <h1 class="page-title">${escapeHtml(series.short || series.title)}</h1>
        <p class="page-subtitle">${tracks.length} shiurim</p>
      </div>
      ${isAssorted ? `<a class="btn btn-primary btn-sm" href="${LINKS.assortedHalachosEmail}">Ask</a>` : ''}
    </div>

    ${dafMapHtml}

    <div class="card">
      ${tracks.map((ep) => renderEpisodeRow(ep, `series:${series.id}`)).join('')}
    </div>
  `;
}

function renderSavedScreen() {
  const savedEps = [...store.savedIds].map((id) => store.episodesById.get(id)).filter(Boolean);
  const inProgressEps = store.getInProgressEpisodes(30);
  const historyEps = store.recentIds.map((id) => store.episodesById.get(id)).filter(Boolean);

  const active = ui.savedTab;
  const list = active === 'saved' ? savedEps : active === 'progress' ? inProgressEps : historyEps;

  return `
    <div class="page-header">
      <div class="page-header-left">
        <div>
          <h1 class="page-title">Saved</h1>
          <p class="page-subtitle desktop-only">Bookmarks, in-progress &amp; listening history</p>
        </div>
      </div>
      ${historyEps.length > 0 || inProgressEps.length > 0 ? `
        <button class="btn btn-secondary btn-sm" data-action="clear-history">Clear</button>
      ` : ''}
    </div>

    <div class="pill-row">
      <button class="pill-btn ${active === 'saved' ? 'active' : ''}" data-action="saved-tab" data-sub="saved">Bookmarks (${savedEps.length})</button>
      <button class="pill-btn ${active === 'progress' ? 'active' : ''}" data-action="saved-tab" data-sub="progress">In Progress (${inProgressEps.length})</button>
      <button class="pill-btn ${active === 'history' ? 'active' : ''}" data-action="saved-tab" data-sub="history">History (${historyEps.length})</button>
    </div>

    ${list.length > 0 ? `
      <div class="card">
        ${list.map((ep) => renderEpisodeRow(ep, `saved:${active}`)).join('')}
      </div>
    ` : `
      <div class="card empty-state">
        <h3>${active === 'saved' ? 'No bookmarked shiurim yet' : active === 'progress' ? 'Nothing in progress' : 'No listening history yet'}</h3>
        <p>${active === 'saved' ? 'Tap the bookmark icon on any shiur to save it here.' : 'Start listening to any shiur and your progress will be saved automatically.'}</p>
        <button class="btn btn-primary btn-sm" data-action="tab" data-tab="shiurim" style="margin-top:8px;">Browse Shiurim</button>
      </div>
    `}
  `;
}

function renderMoreScreen() {
  const rankedTopics = TOPICS
    .map((t) => ({ ...t, count: (store.topicIndex.get(t.id) || []).length }))
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count);

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">More</h1>
        <p class="page-subtitle desktop-only">Speakers, topics, settings &amp; Yeshivas Hashevaynu</p>
      </div>
    </div>

    <section class="section">
      <div class="section-header"><h2 class="section-title">Speakers</h2></div>
      <div class="speaker-grid">
        ${SPEAKERS.map((s) => `
          <button class="speaker-card" data-action="open-speaker" data-id="${escapeHtml(s.id)}">
            <img src="${escapeHtml(s.photoUrl)}" alt="${escapeHtml(s.name)}" class="speaker-avatar" loading="lazy" />
            <div>
              <div style="font-size:15px; font-weight:700;">${escapeHtml(s.name)}</div>
              <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${escapeHtml(s.role)}</div>
            </div>
          </button>
        `).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header"><h2 class="section-title">Browse by Topic</h2></div>
      <div class="topic-grid">
        ${rankedTopics.map((t) => `
          <button class="topic-chip" data-action="open-topic" data-id="${escapeHtml(t.id)}">
            <span>${escapeHtml(t.name)}</span>
            <span class="topic-count">${t.count}</span>
          </button>
        `).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header"><h2 class="section-title">App &amp; Support</h2></div>
      <div class="card">
        <button class="menu-row" data-action="open-route" data-route="settings">
          <span class="menu-icon">${ICONS.settings}</span>
          <span class="menu-label"><div class="menu-title">Playback &amp; Appearance</div><div class="menu-sub">Theme, autoplay, default speed</div></span>
          ${ICONS.chevronRight}
        </button>
        <button class="menu-row" data-action="open-route" data-route="donate">
          <span class="menu-icon">${ICONS.heart}</span>
          <span class="menu-label"><div class="menu-title">Support Hashevaynu</div><div class="menu-sub">Donate, sponsor a shiur, Zelle &amp; PayPal</div></span>
          ${ICONS.chevronRight}
        </button>
        <a class="menu-row" href="${LINKS.feedbackMailto}">
          <span class="menu-icon"><svg viewBox="0 0 24 24" class="icon"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>
          <span class="menu-label"><div class="menu-title">Send us feedback</div><div class="menu-sub">${escapeHtml(LINKS.feedbackEmail)}</div></span>
          ${ICONS.chevronRight}
        </a>
        <button class="menu-row" data-action="open-route" data-route="disclosures">
          <span class="menu-icon">${ICONS.info}</span>
          <span class="menu-label"><div class="menu-title">Disclosures</div><div class="menu-sub">Contact, data sources &amp; links</div></span>
          ${ICONS.chevronRight}
        </button>
      </div>
    </section>

    <section class="section">
      <div class="section-header"><h2 class="section-title">Get the App</h2></div>
      <div class="card">
        <a class="menu-row" href="${LINKS.androidApp}" target="_blank" rel="noopener noreferrer">
          <span class="menu-icon"><svg viewBox="0 0 24 24" class="icon"><path d="M5.5 4.2v15.6c0 .8.87 1.3 1.56.88l12.4-7.8c.64-.4.64-1.36 0-1.76L7.06 3.32c-.69-.42-1.56.08-1.56.88Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6.2 4.1 15 12l-8.8 7.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <span class="menu-label"><div class="menu-title">Android App</div><div class="menu-sub">Download on Google Play</div></span>
          ${ICONS.external}
        </a>
        <a class="menu-row" href="${LINKS.iosApp}" target="_blank" rel="noopener noreferrer">
          <span class="menu-icon"><svg viewBox="0 0 24 24" class="icon"><path d="M16.92 12.7c-.02-2.26 1.85-3.35 1.93-3.4-1.05-1.54-2.69-1.75-3.27-1.77-1.4-.14-2.73.82-3.44.82-.71 0-1.8-.8-2.96-.78-1.52.02-2.92.89-3.7 2.25-1.58 2.74-.41 6.8 1.13 9.02.75 1.09 1.65 2.31 2.83 2.27 1.14-.05 1.57-.73 2.94-.73 1.38 0 1.77.73 2.96.71 1.22-.02 2-1.11 2.75-2.2.86-1.26 1.22-2.49 1.24-2.55-.03-.01-2.38-.92-2.41-3.64ZM14.66 6.02c.63-.76 1.05-1.82.93-2.88-.9.04-2 .6-2.65 1.36-.58.67-1.09 1.75-.95 2.78 1 .08 2.04-.51 2.67-1.26Z" fill="currentColor"/></svg></span>
          <span class="menu-label"><div class="menu-title">iOS App</div><div class="menu-sub">Download on the App Store</div></span>
          ${ICONS.external}
        </a>
      </div>
    </section>

    <section class="section">
      <div class="section-header"><h2 class="section-title">Connect</h2></div>
      <div class="card">
        <a class="menu-row" href="${LINKS.dafWhatsapp}" target="_blank" rel="noopener noreferrer">
          <span class="menu-label"><div class="menu-title">Daf Yomi WhatsApp Group</div><div class="menu-sub">Daily updates &amp; reminders</div></span>
          ${ICONS.external}
        </a>
        <a class="menu-row" href="${LINKS.announcementsWhatsapp}" target="_blank" rel="noopener noreferrer">
          <span class="menu-label"><div class="menu-title">Hashevaynu Announcements</div><div class="menu-sub">WhatsApp community chat</div></span>
          ${ICONS.external}
        </a>
        <a class="menu-row" href="${LINKS.youtube}" target="_blank" rel="noopener noreferrer">
          <span class="menu-label"><div class="menu-title">YouTube Channel</div><div class="menu-sub">@Hashevaynu video shiurim</div></span>
          ${ICONS.external}
        </a>
        <a class="menu-row" href="${LINKS.website}" target="_blank" rel="noopener noreferrer">
          <span class="menu-label"><div class="menu-title">hashevaynu.org</div><div class="menu-sub">${escapeHtml(LINKS.address)}</div></span>
          ${ICONS.external}
        </a>
      </div>
    </section>

    <div style="text-align:center; padding:24px 0 8px; font-size:13px; color:var(--text-secondary);">
      <a href="${LINKS.designerUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--text-secondary); font-weight:600; text-decoration:none;">App design by Daniel</a>
    </div>
  `;
}

function renderSpeakerScreen(speakerId) {
  const speaker = SPEAKERS.find((s) => s.id === speakerId) || SPEAKERS[0];
  const owned = store.playlists.filter((p) => speakerOwnsSeries(speaker, p));

  return `
    <button class="back-btn" data-action="back">${ICONS.back} Back</button>

    <div class="hero-card surface" style="margin-bottom:20px;">
      <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap;">
        <img src="${escapeHtml(speaker.photoUrl)}" alt="${escapeHtml(speaker.name)}" class="speaker-avatar-lg" />
        <div style="flex:1; min-width:220px;">
          <div class="hero-eyebrow">${escapeHtml(speaker.role)}</div>
          <h1 class="hero-title" style="margin-top:4px;">${escapeHtml(speaker.name)}</h1>
          <p class="hero-meta" style="margin-top:8px; line-height:1.55;">${escapeHtml(speaker.bio)}</p>
          ${speaker.links.length ? `
            <div class="hero-actions" style="margin-top:12px;">
              ${speaker.links.map((l) => `<a class="btn btn-secondary btn-sm" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.title)}</a>`).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    </div>

    ${speaker.books.length ? `
      <section class="section">
        <div class="section-header"><h2 class="section-title">Sefarim &amp; Publications</h2></div>
        <div class="card">
          ${speaker.books.map((b) => `
            <div class="book-card">
              ${b.coverUrl ? `<img src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" class="book-cover" loading="lazy" />` : ''}
              <div style="flex:1; min-width:0;">
                <div style="font-size:16px; font-weight:800;">${escapeHtml(b.title)} ${b.hebrew ? `<span style="font-family:var(--font-hebrew); font-weight:500; margin-left:6px;">${escapeHtml(b.hebrew)}</span>` : ''}</div>
                <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${escapeHtml(b.subtitle)}</div>
                <p style="font-size:13px; margin:8px 0 10px; line-height:1.5;">${escapeHtml(b.about)}</p>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                  ${b.actions.map((a) => `<a class="btn btn-secondary btn-sm" href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(a.title)}</a>`).join('')}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <section class="section">
      <div class="section-header"><h2 class="section-title">Series (${owned.length})</h2></div>
      <div class="series-grid">
        ${owned.map(renderPlaylistTile).join('')}
      </div>
    </section>
  `;
}

function renderTopicScreen(topicId) {
  const topic = TOPICS.find((t) => t.id === topicId) || TOPICS[0];
  const hits = store.topicIndex.get(topic.id) || [];

  return `
    <button class="back-btn" data-action="back">${ICONS.back} Back</button>
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(topic.name)}</h1>
        <p class="page-subtitle">${hits.length} shiurim across all series</p>
      </div>
    </div>
    <div class="card">
      ${hits.slice(0, 80).map((h) => renderEpisodeRow(h.episode, `topic:${topic.id}`)).join('')}
    </div>
  `;
}

function renderSettingsScreen() {
  return `
    <button class="back-btn" data-action="back">${ICONS.back} Back</button>
    <div class="page-header">
      <div>
        <h1 class="page-title">Settings</h1>
        <p class="page-subtitle">Saved locally in your browser</p>
      </div>
    </div>

    <section class="section">
      <div class="section-header"><h2 class="section-title">Appearance</h2></div>
      <div class="card">
        <div class="kv-row">
          <span>Theme</span>
          <div class="segmented" style="margin:0;">
            ${['system', 'light', 'dark'].map((mode) => `
              <button class="seg-btn ${(store.prefs.theme || 'system') === mode ? 'active' : ''}" data-action="set-theme" data-mode="${mode}">${mode[0].toUpperCase() + mode.slice(1)}</button>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-header"><h2 class="section-title">Playback</h2></div>
      <div class="card">
        <div class="kv-row" style="flex-wrap:wrap;">
          <span>Default Speed</span>
          <div class="segmented" style="margin:0;">
            ${[0.75, 1, 1.25, 1.5, 1.75, 2].map((r) => `
              <button class="seg-btn ${Number(player.speed) === r ? 'active' : ''}" data-action="set-speed" data-speed="${r}">${r}×</button>
            `).join('')}
          </div>
        </div>
        <div class="kv-row">
          <span>Autoplay Next Shiur</span>
          <button class="pill-btn ${store.prefs.autoplay ? 'active' : ''}" data-action="toggle-pref" data-pref="autoplay">${store.prefs.autoplay ? 'On' : 'Off'}</button>
        </div>
        <div class="kv-row">
          <span>Hide Home Announcements</span>
          <button class="pill-btn ${store.prefs.hideAnnouncements ? 'active' : ''}" data-action="toggle-pref" data-pref="hideAnnouncements">${store.prefs.hideAnnouncements ? 'On' : 'Off'}</button>
        </div>
      </div>
    </section>
  `;
}

function renderDonateScreen(showBack = true) {
  return `
    ${showBack ? `<button class="back-btn" data-action="back">${ICONS.back} Back</button>` : ''}
    <div class="page-header">
      <div>
        <h1 class="page-title">Donate</h1>
        <p class="page-subtitle">Support Torah learning at Yeshivas Hashevaynu</p>
      </div>
    </div>

    <div class="hero-grid two-col" style="margin-bottom:20px;">
      <div class="hero-card blue">
        <div>
          <div class="hero-eyebrow">Free &amp; Immediate</div>
          <h2 class="hero-title">Donate with Zelle</h2>
          <p class="hero-meta" style="line-height:1.55;">It’s free and immediate. Please use <strong>hashevaynu4u@gmail.com</strong> as the email address to send us your donations.</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-white" data-action="copy-text" data-text="${escapeHtml(LINKS.zelleEmail)}">Copy Email</button>
        </div>
      </div>

      <div class="hero-card surface">
        <div>
          <div class="hero-eyebrow">Credit Card</div>
          <h2 class="hero-title">Donate using credit card via PayPal</h2>
          <p class="hero-meta" style="line-height:1.55;">PayPal will charge Hashevaynu 2.2% + $0.30 per transaction, and it might take some time to receive your donation. You'll be redirected to the PayPal website to make your donation.</p>
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${LINKS.paypal}" target="_blank" rel="noopener noreferrer">Donate with PayPal ${ICONS.external}</a>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="section-header"><h2 class="section-title">Questions?</h2></div>
      <div class="card">
        <div class="kv-row" style="align-items:flex-start; flex-direction:column; gap:8px;">
          <p style="margin:0; font-size:15px; line-height:1.55;">Call Rabbi Zak at <a href="tel:6465917025"><strong>646.591.7025</strong></a> or email <a href="mailto:hashevaynu4u@gmail.com"><strong>hashevaynu4u@gmail.com</strong></a> for questions.</p>
        </div>
        <a class="menu-row" href="${LINKS.dedications}" target="_blank" rel="noopener noreferrer">
          <span class="menu-label"><div class="menu-title">Sponsor a Shiur or Dedication</div><div class="menu-sub">hashevaynu.org/dedications</div></span>
          ${ICONS.external}
        </a>
        <a class="menu-row" href="${LINKS.donate}" target="_blank" rel="noopener noreferrer">
          <span class="menu-label"><div class="menu-title">hashevaynu.org/donate</div><div class="menu-sub">Open the original donate page</div></span>
          ${ICONS.external}
        </a>
      </div>
    </section>

    <section class="section">
      <div class="card" style="padding:18px 20px;">
        <p style="margin:0; font-size:14px; line-height:1.6; color:var(--text-secondary);">Your donation makes you a partner in the important work we do. We are a 501(c)3 Non-for-Profit Organization. All contributions are 100% tax-deductible (Tax ID <strong>113295965</strong>). Thank you in advance for your continued support.</p>
      </div>
    </section>
  `;
}

function renderDisclosuresScreen() {
  return `
    <button class="back-btn" data-action="back">${ICONS.back} Back</button>
    <div class="page-header">
      <div>
        <h1 class="page-title">About &amp; Disclosures</h1>
        <p class="page-subtitle">Yeshivas Hashevaynu · Flushing, NY</p>
      </div>
    </div>
    <div class="card">
      <div class="kv-row"><span>Address</span><span style="text-align:right; color:var(--text-secondary);">${escapeHtml(LINKS.address)}</span></div>
      <div class="kv-row"><span>Office</span><a href="${LINKS.phoneUri}">${escapeHtml(LINKS.phoneDisplay)}</a></div>
      <div class="kv-row"><span>Feedback</span><a href="${LINKS.feedbackMailto}">${escapeHtml(LINKS.feedbackEmail)}</a></div>
      <div class="kv-row"><span>Audio Source</span><span style="color:var(--text-secondary);">SoundCloud RSS &amp; GitHub Catalog</span></div>
      <div class="kv-row"><span>Daf Yomi Text</span><a href="https://www.sefaria.org" target="_blank" rel="noopener noreferrer">Sefaria (William Davidson)</a></div>
      <div class="kv-row"><span>Printed Daf</span><a href="https://www.shas.org" target="_blank" rel="noopener noreferrer">shas.org</a></div>
      <div class="kv-row"><span>Design</span><a href="${LINKS.designerUrl}" target="_blank" rel="noopener noreferrer">Design by Daniel</a></div>
    </div>
  `;
}

// ---------- Main Render ----------
function renderMain() {
  if (store.loading && store.playlists.length === 0) {
    mainContent.innerHTML = `<div class="empty-state" style="padding:72px 20px;"><div class="spinner"></div><p>Loading Hashevaynu shiurim…</p></div>`;
    return;
  }
  let html = '';
  if (ui.route) {
    switch (ui.route.name) {
      case 'series': html = renderSeriesDetailScreen(ui.route.id); break;
      case 'masechta-map': html = renderMasechtaMapScreen(ui.route.id); break;
      case 'speaker': html = renderSpeakerScreen(ui.route.id); break;
      case 'topic': html = renderTopicScreen(ui.route.id); break;
      case 'settings': html = renderSettingsScreen(); break;
      case 'donate': html = renderDonateScreen(); break;
      case 'disclosures': html = renderDisclosuresScreen(); break;
      default: html = renderHomeScreen();
    }
  } else {
    switch (ui.tab) {
      case 'daf': html = renderDafScreen(); break;
      case 'series': html = renderSeriesListScreen(); break;
      case 'saved': html = renderSavedScreen(); break;
      case 'donate': html = renderDonateScreen(false); break;
      case 'more': html = renderMoreScreen(); break;
      default: html = renderHomeScreen();
    }
  }
  mainContent.innerHTML = html;
}

// ---------- Mini Player (Compact Mobile + 3-Zone Docked Desktop Bar) ----------
function renderMiniPlayer() {
  const ep = player.current;
  if (!ep) {
    miniPlayerSlot.innerHTML = '';
    sidebarEl.classList.remove('has-player');
    return;
  }
  sidebarEl.classList.add('has-player');
  const dur = player.duration || ep.duration || 0;
  const pct = dur > 0 ? Math.min(100, (player.currentTime / dur) * 100) : 0;
  const art = ep.artwork || ep.seriesArtwork;
  const saved = store.isSaved(ep.id);
  const dafRef = parseDafRef(ep.title);
  const video = store.findVideoForEpisode(ep);
  const vol = Number.isFinite(player.audio.volume) ? player.audio.volume : 1;

  miniPlayerSlot.innerHTML = `
    <div class="mini-player" role="region" aria-label="Now playing">
      <div class="mini-progress-bar"><div class="mini-progress-fill" id="mini-progress-fill" style="width:${pct}%"></div></div>
      <div class="mini-inner">
        <div class="mini-left" data-action="open-player">
          <div class="mini-art" style="background:${escapeHtml(ep.seriesColor || '#0062E4')}">
            ${art && isSecureHttps(art) ? `<img src="${escapeHtml(art)}" alt="" onerror="this.remove()" />` : 'HS'}
          </div>
          <div class="mini-meta">
            <div class="mini-title">${escapeHtml(ep.title)}</div>
            <div class="mini-sub">${escapeHtml(ep.seriesTitle || 'Hashevaynu')} · <span id="mini-time">${formatDuration(player.currentTime)} / ${formatDuration(dur)}</span></div>
          </div>
        </div>

        <!-- Mobile compact controls -->
        <div class="mini-controls">
          <button class="icon-btn ghost" data-action="skip" data-delta="-15" title="Back 15s" aria-label="Rewind 15 seconds" style="font-size:12px; font-weight:700;">-15</button>
          <button class="play-circle-btn active" data-action="toggle-play" aria-label="${player.isPlaying ? 'Pause' : 'Play'}">
            ${player.isPlaying ? ICONS.pause : ICONS.play}
          </button>
          <button class="icon-btn ghost" data-action="skip" data-delta="30" title="Forward 30s" aria-label="Forward 30 seconds" style="font-size:12px; font-weight:700;">+30</button>
        </div>

        <!-- Desktop Center: Transport + Scrubber -->
        <div class="mini-center">
          <div class="mini-center-buttons">
            <button class="icon-btn ghost" data-action="skip" data-delta="-15" title="Back 15s" aria-label="Rewind 15 seconds" style="font-size:12px; font-weight:700; width:34px; height:34px;">-15</button>
            <button class="play-circle-btn active" data-action="toggle-play" aria-label="${player.isPlaying ? 'Pause' : 'Play'}" style="width:38px; height:38px;">
              ${player.isPlaying ? ICONS.pause : ICONS.play}
            </button>
            <button class="icon-btn ghost" data-action="skip" data-delta="30" title="Forward 30s" aria-label="Forward 30 seconds" style="font-size:12px; font-weight:700; width:34px; height:34px;">+30</button>
          </div>
          <div class="mini-scrubber-row">
            <span id="mini-cur">${formatDuration(player.currentTime)}</span>
            <input id="mini-scrubber" type="range" min="0" max="${Math.max(1, Math.floor(dur))}" value="${Math.floor(player.currentTime)}" aria-label="Seek audio" />
            <span id="mini-dur">${formatDuration(dur)}</span>
          </div>
        </div>

        <!-- Desktop Right: Daf shortcuts (or Speed + Save for non-Daf) · Video · Audio Control · Expand -->
        <div class="mini-right">
          ${dafRef
            ? `
              <button class="mini-chip accent" data-action="open-daf-text-mode" data-id="${escapeHtml(ep.id)}" data-mode="text" title="Open Gemara Text">${ICONS.textDoc} Daf Text</button>
              ${SHAS_ORG_BY_SEFARIA[dafRef.sefariaName] ? `<button class="mini-chip accent" data-action="open-daf-text-mode" data-id="${escapeHtml(ep.id)}" data-mode="printed" title="Open Printed Daf PDF">${ICONS.printPage} Printed Text</button>` : ''}
            `
            : `
              <button class="mini-chip" data-action="cycle-speed" title="Playback speed">${player.speed}×</button>
              <button class="icon-btn ghost" data-action="toggle-save" data-id="${escapeHtml(ep.id)}" title="${saved ? 'Saved' : 'Save shiur'}" aria-label="Save shiur" style="width:34px; height:34px; color:${saved ? 'var(--blue-text)' : 'var(--text-secondary)'};">
                ${saved ? ICONS.savedFilled : ICONS.saved}
              </button>
            `}
          ${video ? `<button class="mini-chip accent" data-action="open-player-video" title="Watch video">${ICONS.video} Video</button>` : ''}
          <div class="mini-vol" title="Volume">
            <input id="mini-volume" type="range" min="0" max="1" step="0.05" value="${vol}" aria-label="Volume" />
          </div>
          <button class="icon-btn ghost" data-action="open-player" title="Expand player" aria-label="Expand player" style="width:36px; height:36px;">
            ${ICONS.expand}
          </button>
        </div>
      </div>
    </div>
  `;

  const miniScrubber = document.getElementById('mini-scrubber');
  if (miniScrubber) {
    miniScrubber.addEventListener('input', (e) => {
      const cur = document.getElementById('mini-cur');
      if (cur) cur.textContent = formatDuration(parseFloat(e.target.value));
    });
    miniScrubber.addEventListener('change', (e) => {
      player.seek(parseFloat(e.target.value));
    });
  }
  const miniVol = document.getElementById('mini-volume');
  if (miniVol) {
    miniVol.addEventListener('input', (e) => {
      player.setVolume(parseFloat(e.target.value));
    });
  }
}

// ---------- Full Player Overlay (Study Studio Split View) ----------
function renderPlayerOverlay() {
  if (!ui.playerOpen || !player.current) {
    playerOverlay.classList.add('hidden');
    playerOverlay.innerHTML = '';
    return;
  }

  const ep = player.current;
  const dur = player.duration || ep.duration || 0;
  const saved = store.isSaved(ep.id);
  const done = store.isFinished(ep.id);
  const art = ep.artwork || ep.seriesArtwork;
  const dafRef = parseDafRef(ep.title);
  const video = store.findVideoForEpisode(ep);
  const sleepLabel = player.getSleepRemainingLabel();
  const shasName = dafRef ? SHAS_ORG_BY_SEFARIA[dafRef.sefariaName] : null;
  const hasDafPane = Boolean(dafRef);
  const epDesc = store.getDescription(ep);
  const descRows = epDesc ? splitDescriptionRows(epDesc) : [];
  const hasDescPane = !hasDafPane && !video && descRows.length > 0;
  const hasStudyPane = Boolean(dafRef || video || hasDescPane);
  const showVideoInLeft = Boolean(video && ui.mediaMode === 'video');
  const isFullscreen = Boolean(hasDafPane && ui.studioFullscreen);

  if (!video && ui.mediaMode === 'video') ui.mediaMode = 'audio';
  if (ui.playerTab === 'daf' && !dafRef) ui.playerTab = 'controls';
  if (ui.playerTab === 'desc' && !hasDescPane) ui.playerTab = 'controls';
  if (ui.playerTab === 'video' && !video) ui.playerTab = 'controls';

  // Build Up Next items from queue
  let upNext = [];
  if (player.queue && player.queue.length > 1) {
    const idx = player.queue.findIndex((x) => x.id === ep.id);
    if (idx >= 0) upNext = player.queue.slice(idx + 1, idx + 4);
  }

  // Build Right Study Pane HTML
  // - When Daf text exists: right pane ALWAYS shows Printed Daf / Gemara Text (even while Video plays on the left!)
  // - When no Daf text exists but Video exists: right pane shows Video
  let studyHtml = '';
  if (hasDafPane) {
    const amudPages = dafRef.dapim.flatMap((d) => [
      { daf: d, amud: 'a', label: `${d}a` },
      { daf: d, amud: 'b', label: `${d}b` },
    ]);
    const activeIdx = Math.min(ui.dafPageIndex || 0, Math.max(0, amudPages.length - 1));
    const activePage = amudPages[activeIdx];
    const activePdfUrl = (shasName && activePage)
      ? `https://www.shas.org/daf-pdf/api/?masechta=${shasName}&daf=${activePage.daf}&amud=${activePage.amud}`
      : null;

    if (ui.dafMode === 'text') {
      const key = `${dafRef.sefariaName}:${dafRef.dapim.join(',')}`;
      if (ui.dafTextState.key !== key && !ui.dafTextState.loading) {
        ui.dafTextState = { key, loading: true, pages: [], error: null };
        store.fetchDafText(dafRef.sefariaName, dafRef.dapim).then((pages) => {
          ui.dafTextState = { key, loading: false, pages, error: pages.length === 0 ? 'Text unavailable right now.' : null };
          if (ui.playerOpen) renderPlayerOverlay();
        });
      }
    }

    const dafFontSize = Number(store.prefs.dafFontSize || 20);
    const activeTextPage = ui.dafTextState.pages.find(
      (p) => p.daf === activePage?.daf && p.amud === activePage?.amud
    ) || ui.dafTextState.pages[0] || null;

    studyHtml = `
      <div class="daf-toolbar">
        <div class="daf-toolbar-group">
          <div class="segmented" style="margin:0;">
            <button class="seg-btn ${ui.dafMode === 'text' ? 'active' : ''}" data-action="daf-mode" data-mode="text">Text</button>
            ${shasName ? `<button class="seg-btn ${ui.dafMode === 'printed' ? 'active' : ''}" data-action="daf-mode" data-mode="printed"><span class="home-title-desktop">Tzuras HaDaf</span><span class="home-title-mobile">Printed</span></button>` : ''}
          </div>
          ${amudPages.map((pg, idx) => `
            <button class="pill-btn ${idx === activeIdx ? 'active' : ''}" data-action="daf-page" data-index="${idx}">${pg.label}</button>
          `).join('')}
        </div>
        <div class="daf-toolbar-group">
          ${ui.dafMode === 'text' ? `
            <div class="daf-font-controls" aria-label="Text size">
              <button class="daf-font-btn" data-action="daf-font-size" data-delta="-2" title="Smaller text" aria-label="Smaller text" style="font-family:var(--font-hebrew); font-size:15px;">א−</button>
              <button class="daf-font-btn" data-action="daf-font-size" data-delta="2" title="Bigger text" aria-label="Bigger text" style="font-family:var(--font-hebrew); font-size:15px;">א+</button>
            </div>
          ` : (activePdfUrl ? `<a class="pill-btn" href="${escapeHtml(activePdfUrl)}" target="_blank" rel="noopener noreferrer">PDF ${ICONS.external}</a>` : '')}
        </div>
      </div>

      ${ui.dafMode === 'printed' && activePdfUrl
        ? `
          <div class="daf-pdf-wrap">
            <iframe src="${escapeHtml(activePdfUrl)}#navpanes=0&view=FitH" title="Printed Daf ${escapeHtml(activePage?.label || '')}"></iframe>
          </div>
          <p class="helper-text desktop-only">Source: shas.org. If your browser doesn't display inline PDFs, tap <strong>PDF</strong> above.</p>
        `
        : ui.dafTextState.loading
          ? `<div class="empty-state"><div class="spinner"></div><p>Loading Gemara text from Sefaria…</p></div>`
          : ui.dafTextState.error
            ? `<div class="empty-state"><p>${escapeHtml(ui.dafTextState.error)}</p></div>`
            : `<div class="daf-text-box" style="font-size:${dafFontSize}px;">
                ${activeTextPage ? `
                  <h4>${escapeHtml(activeTextPage.heading)}</h4>
                  ${activeTextPage.lines.map((l) => `<div class="daf-text-line">${escapeHtml(l)}</div>`).join('')}
                ` : ''}
              </div>`
      }
    `;
  } else if (video) {
    studyHtml = `
      <div class="video-frame-wrap">
        <iframe src="https://www.youtube.com/embed/${escapeHtml(video.id)}" title="${escapeHtml(video.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `;
  } else if (hasDescPane) {
    studyHtml = `
      <div class="ep-desc-sheet">
        <div class="studio-upnext-label" style="margin-bottom:12px;">In this shiur</div>
        ${descRows.map((row) => `<div class="ep-desc-row">${escapeHtml(row)}</div>`).join('')}
      </div>
    `;
  }

  const isMobileVideoTab = Boolean(video && ui.playerTab === 'video');
  const isMobileDescTab = Boolean(hasDescPane && ui.playerTab === 'desc');
  const leftClasses = (hasStudyPane && (ui.playerTab === 'daf' || isMobileDescTab))
    ? 'studio-left studio-left-hidden-mobile'
    : 'studio-left';
  const rightClasses = (hasStudyPane && (ui.playerTab === 'controls' || isMobileVideoTab))
    ? 'studio-right studio-right-hidden-mobile'
    : 'studio-right';

  const effectiveShowVideoInLeft = Boolean(video && hasDafPane && (showVideoInLeft || isMobileVideoTab));

  const mediaToggleHtml = (video && hasDafPane && !isMobileVideoTab) ? `
    <div class="desktop-only" style="justify-content:center;">
      <div class="segmented" style="margin:0;">
        <button class="seg-btn ${!effectiveShowVideoInLeft ? 'active' : ''}" data-action="media-mode" data-mode="audio">Audio</button>
        <button class="seg-btn ${effectiveShowVideoInLeft ? 'active' : ''}" data-action="media-mode" data-mode="video">Video</button>
      </div>
    </div>
  ` : '';

  const leftMediaHtml = (effectiveShowVideoInLeft && hasDafPane)
    ? `
      <div class="video-frame-wrap">
        <iframe src="https://www.youtube.com/embed/${escapeHtml(video.id)}" title="${escapeHtml(video.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `
    : `
      <div class="player-hero ${hasStudyPane ? '' : 'horizontal'}" style="padding-bottom:6px;">
        <div class="player-art" style="${hasStudyPane ? 'width:112px; height:112px; font-size:32px;' : ''}">
          ${art && isSecureHttps(art) ? `<img src="${escapeHtml(art)}" alt="" onerror="this.remove()" />` : 'HS'}
        </div>
        <div style="flex:1; min-width:0;">
          <h2 class="player-title" style="${hasStudyPane ? 'font-size:18px;' : ''}">${escapeHtml(ep.title)}</h2>
          <p class="player-series" data-action="open-series-from-player" data-id="${escapeHtml(ep.seriesId)}">${escapeHtml(ep.seriesTitle || 'Hashevaynu')}</p>
          <p class="hero-meta" style="color:var(--text-secondary);">${escapeHtml(formatDate(ep.date))}${ep.duration ? ' · ' + formatDurationShort(ep.duration) : ''}</p>
        </div>
      </div>

      <div class="player-scrubber">
        <input id="player-scrubber" class="scrubber-input" type="range" min="0" max="${Math.max(1, Math.floor(dur))}" value="${Math.floor(player.currentTime)}" />
        <div class="scrubber-times">
          <span id="player-time-cur">${formatDuration(player.currentTime)}</span>
          <span id="player-time-dur">${formatDuration(dur)}</span>
        </div>
      </div>

      <div class="player-transport" style="margin:6px 0;">
        <button class="transport-skip" data-action="skip" data-delta="-15" aria-label="Back 15 seconds">-15s</button>
        <button class="transport-play" data-action="toggle-play" aria-label="${player.isPlaying ? 'Pause' : 'Play'}">
          ${player.isPlaying ? ICONS.pause : ICONS.play}
        </button>
        <button class="transport-skip" data-action="skip" data-delta="30" aria-label="Forward 30 seconds">+30s</button>
      </div>
    `;

  const inlineTransportBar = `
    <div class="${isFullscreen ? 'studio-fullscreen-bar' : 'studio-mobile-transport'}">
      <div class="studio-mobile-transport-meta">
        <div class="studio-mobile-transport-title">${escapeHtml(ep.title)}</div>
        <div class="studio-mobile-transport-time" id="studio-mob-time">${formatDuration(player.currentTime)} / ${formatDuration(dur)}</div>
      </div>
      <button class="icon-btn ghost" data-action="skip" data-delta="-15" aria-label="Back 15 seconds" style="font-size:12px; font-weight:700; width:34px; height:34px;">-15</button>
      <button class="play-circle-btn active" data-action="toggle-play" aria-label="${player.isPlaying ? 'Pause' : 'Play'}" style="width:38px; height:38px;">
        ${player.isPlaying ? ICONS.pause : ICONS.play}
      </button>
      <button class="icon-btn ghost" data-action="skip" data-delta="30" aria-label="Forward 30 seconds" style="font-size:12px; font-weight:700; width:34px; height:34px;">+30</button>
    </div>
  `;

  playerOverlay.innerHTML = `
    <div class="overlay-sheet ${hasStudyPane ? 'studio' : 'wide'} ${isFullscreen ? 'fullscreen' : ''}">
      <div class="overlay-header">
        <div style="display:flex; align-items:center; gap:12px; min-width:0;">
          <span class="studio-title-label" style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--text-secondary);">
            ${hasStudyPane ? 'Study Studio' : 'Now Playing'}
          </span>
          ${hasStudyPane ? `
            <div class="segmented mobile-studio-tabs" style="margin:0;">
              <button class="seg-btn ${ui.playerTab === 'controls' ? 'active' : ''}" data-action="player-tab" data-ptab="controls">Audio</button>
              ${dafRef ? `<button class="seg-btn ${ui.playerTab === 'daf' ? 'active' : ''}" data-action="player-tab" data-ptab="daf">Daf</button>` : ''}
              ${hasDescPane ? `<button class="seg-btn ${ui.playerTab === 'desc' ? 'active' : ''}" data-action="player-tab" data-ptab="desc">Topics</button>` : ''}
              ${video ? `<button class="seg-btn ${ui.playerTab === 'video' ? 'active' : ''}" data-action="player-tab" data-ptab="video">Video</button>` : ''}
            </div>
          ` : `
            <span class="mobile-only" style="font-size:16px; font-weight:800; letter-spacing:-0.02em; color:var(--text);">Hashevaynu</span>
          `}
        </div>
        <div style="display:flex; align-items:center; gap:4px;">
          ${hasDafPane ? `
            <button class="icon-btn ghost studio-fullscreen-btn" data-action="toggle-studio-fullscreen" title="${isFullscreen ? 'Exit full screen' : 'Full screen'}" aria-label="${isFullscreen ? 'Exit full screen' : 'Full screen'}">
              ${isFullscreen ? ICONS.collapse : ICONS.expand}
            </button>
          ` : ''}
          <button class="icon-btn ghost" data-action="close-player" aria-label="Close player">${ICONS.close}</button>
        </div>
      </div>

      <div class="studio-grid ${hasStudyPane ? 'split' : ''}">
        <div class="${leftClasses}">
          ${mediaToggleHtml}
          ${leftMediaHtml}

          ${!effectiveShowVideoInLeft ? `
            <div class="player-tools">
              <button class="player-tool-btn" data-action="share-ep" data-id="${escapeHtml(ep.id)}">
                <span class="player-tool-icon">${ICONS.share}</span>
                <span>Share</span>
              </button>
              ${ep.audio && isSecureHttps(ep.audio) ? `
                <a class="player-tool-btn" href="${escapeHtml(ep.audio)}" download target="_blank" rel="noopener noreferrer">
                  <span class="player-tool-icon">${ICONS.download}</span>
                  <span>Download</span>
                </a>
              ` : ''}
              <button class="player-tool-btn ${saved ? 'active' : ''}" data-action="toggle-save" data-id="${escapeHtml(ep.id)}">
                <span class="player-tool-icon">${saved ? ICONS.savedFilled : ICONS.saved}</span>
                <span>${saved ? 'Saved' : 'Save'}</span>
              </button>
              <button class="player-tool-btn" data-action="cycle-speed">
                <span class="player-tool-icon">${player.speed}×</span>
                <span>Speed</span>
              </button>
            </div>
          ` : (hasDafPane && isMobileVideoTab ? `
            <div class="mobile-only-block" style="margin-top:8px;">
              ${studyHtml}
            </div>
          ` : '')}

          ${upNext.length > 0 ? `
            <div class="studio-upnext">
              <div class="studio-upnext-label">Up Next</div>
              ${upNext.map((n) => `
                <button class="studio-upnext-item" data-action="play-ep" data-id="${escapeHtml(n.id)}">
                  <span class="studio-upnext-title">${escapeHtml(n.title)}</span>
                  <span class="studio-upnext-dur">${escapeHtml(formatDurationShort(n.duration))}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        ${hasStudyPane ? `<div class="${rightClasses}">${studyHtml}</div>` : ''}
      </div>

      ${(hasStudyPane && ui.playerTab === 'daf' && !effectiveShowVideoInLeft) ? inlineTransportBar : ''}
    </div>
  `;
  playerOverlay.classList.remove('hidden');

  const scrubber = document.getElementById('player-scrubber');
  if (scrubber) {
    scrubber.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      const cur = document.getElementById('player-time-cur');
      if (cur) cur.textContent = formatDuration(val);
    });
    scrubber.addEventListener('change', (e) => {
      player.seek(parseFloat(e.target.value));
    });
  }
}

function updateLiveTimeElements() {
  const dur = player.duration || player.current?.duration || 0;
  const pct = dur > 0 ? Math.min(100, (player.currentTime / dur) * 100) : 0;
  const fill = document.getElementById('mini-progress-fill');
  if (fill) fill.style.width = `${pct}%`;
  const miniTime = document.getElementById('mini-time');
  if (miniTime) miniTime.textContent = `${formatDuration(player.currentTime)} / ${formatDuration(dur)}`;

  const miniScrubber = document.getElementById('mini-scrubber');
  if (miniScrubber && document.activeElement !== miniScrubber) {
    miniScrubber.max = String(Math.max(1, Math.floor(dur)));
    miniScrubber.value = String(Math.floor(player.currentTime));
  }
  const miniCur = document.getElementById('mini-cur');
  if (miniCur) miniCur.textContent = formatDuration(player.currentTime);
  const miniDur = document.getElementById('mini-dur');
  if (miniDur) miniDur.textContent = formatDuration(dur);

  const scrubber = document.getElementById('player-scrubber');
  if (scrubber && document.activeElement !== scrubber) {
    scrubber.max = String(Math.max(1, Math.floor(dur)));
    scrubber.value = String(Math.floor(player.currentTime));
  }
  const cur = document.getElementById('player-time-cur');
  if (cur) cur.textContent = formatDuration(player.currentTime);
  const dEl = document.getElementById('player-time-dur');
  if (dEl) dEl.textContent = formatDuration(dur);
  const mobTime = document.getElementById('studio-mob-time');
  if (mobTime) mobTime.textContent = `${formatDuration(player.currentTime)} / ${formatDuration(dur)}`;
}

// ---------- Search Overlay ----------
function renderSearchOverlay() {
  if (!ui.searchOpen) {
    searchOverlay.classList.add('hidden');
    searchOverlay.innerHTML = '';
    return;
  }

  searchOverlay.innerHTML = `
    <div class="overlay-sheet">
      <div class="overlay-header">
        <div class="search-input-wrap">
          ${ICONS.search}
          <input id="global-search-input" class="search-input" type="search" placeholder="Search shiurim, masechtos, speakers, topics…" value="${escapeHtml(ui.searchQuery)}" autocomplete="off" />
        </div>
        <button class="icon-btn ghost" data-action="close-search" aria-label="Close search">${ICONS.close}</button>
      </div>
      <div class="overlay-body" id="search-results-body">${renderSearchResultsHtml(ui.searchQuery)}</div>
    </div>
  `;
  searchOverlay.classList.remove('hidden');

  const input = document.getElementById('global-search-input');
  if (input) {
    input.focus();
    input.addEventListener('input', (e) => {
      ui.searchQuery = e.target.value;
      const body = document.getElementById('search-results-body');
      if (body) body.innerHTML = renderSearchResultsHtml(ui.searchQuery);
    });
  }
}

function renderSearchResultsHtml(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return `<p class="helper-text" style="margin:0;">Try searching for “Temurah 4”, “Shabbos”, “moonLight”, or “Basar B’Chalav”.</p>`;
  }

  const terms = q.split(/\s+/).filter(Boolean);
  const matchedSeries = store.playlists.filter((p) => {
    const hay = `${p.title} ${p.short || ''} ${p.category || ''}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  }).slice(0, 6);

  const matchedEpisodes = store.getAllEpisodes().filter((ep) => {
    const hay = `${ep.title} ${ep.seriesTitle || ''}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  }).slice(0, 40);

  if (matchedSeries.length === 0 && matchedEpisodes.length === 0) {
    return `<div class="empty-state"><h3>No results for “${escapeHtml(rawQuery)}”</h3><p>Try a shorter or different keyword.</p></div>`;
  }

  return `
    ${matchedSeries.length ? `
      <div style="margin-bottom:18px;">
        <div class="hero-eyebrow" style="margin-bottom:8px; color:var(--text-secondary);">Series (${matchedSeries.length})</div>
        <div class="card">
          ${matchedSeries.map((s) => {
            const sArt = s.artwork || s.tracks?.[0]?.artwork;
            const sBg = escapeHtml(s.color || '#0062E4');
            const sBadge = escapeHtml(badgeForSeries(s));
            return `
            <button class="menu-row" data-action="open-series-from-search" data-id="${escapeHtml(s.id)}">
              <span class="ep-art" style="background:linear-gradient(135deg, ${sBg}, #101828)">
                ${sArt && isSecureHttps(sArt)
                  ? `<img src="${escapeHtml(sArt)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${sBadge}'}))" />`
                  : sBadge}
              </span>
              <span class="menu-label"><div class="menu-title">${escapeHtml(s.short || s.title)}</div><div class="menu-sub">${s.tracks?.length || 0} shiurim</div></span>
              ${ICONS.chevronRight}
            </button>
          `; }).join('')}
        </div>
      </div>
    ` : ''}
    ${matchedEpisodes.length ? `
      <div>
        <div class="hero-eyebrow" style="margin-bottom:8px; color:var(--text-secondary);">Shiurim (${matchedEpisodes.length}${matchedEpisodes.length === 40 ? '+' : ''})</div>
        <div class="card">
          ${matchedEpisodes.map((ep) => renderEpisodeRow(ep, 'search')).join('')}
        </div>
      </div>
    ` : ''}
  `;
}

// ---------- Announcement Modal ----------
function openAnnouncementModal(id) {
  const ann = store.announcements.find((a) => a.id === id);
  if (!ann) return;
  modalOverlay.innerHTML = `
    <div class="overlay-sheet">
      <div class="overlay-header">
        <span class="announcement-badge">${escapeHtml(ann.badge || 'Announcement')}</span>
        <button class="icon-btn ghost" data-action="close-modal" aria-label="Close">${ICONS.close}</button>
      </div>
      <div class="overlay-body">
        <h2 style="margin:0 0 10px;">${escapeHtml(ann.title || '')}</h2>
        <p style="line-height:1.6; color:var(--text-secondary);">${escapeHtml(ann.body || '')}</p>
        <div style="display:flex; gap:10px; margin-top:20px; flex-wrap:wrap;">
          ${ann.ctaUrl && isSecureHttps(ann.ctaUrl)
            ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(ann.ctaUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ann.ctaLabel || 'Learn More')} ${ICONS.external}</a>`
            : ''}
          <button class="btn btn-secondary btn-sm" data-action="dismiss-announcement" data-id="${escapeHtml(ann.id)}">Dismiss</button>
        </div>
      </div>
    </div>
  `;
  modalOverlay.classList.remove('hidden');
}

function resolveQueue(queueSpec) {
  if (!queueSpec) return null;
  if (queueSpec === 'recent') return store.getRecentEpisodes(20);
  if (queueSpec === 'inprogress') return store.getInProgressEpisodes(20);
  if (queueSpec.startsWith('series:')) return store.seriesById.get(queueSpec.slice(7))?.tracks || null;
  if (queueSpec.startsWith('topic:')) return (store.topicIndex.get(queueSpec.slice(6)) || []).map((h) => h.episode);
  if (queueSpec.startsWith('saved:')) {
    const sub = queueSpec.slice(6);
    if (sub === 'saved') return [...store.savedIds].map((id) => store.episodesById.get(id)).filter(Boolean);
    if (sub === 'progress') return store.getInProgressEpisodes(30);
    return store.recentIds.map((id) => store.episodesById.get(id)).filter(Boolean);
  }
  return null;
}

function detectMobilePlatform() {
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  return 'generic';
}

function renderMobileAppBanner() {
  if (!mobileAppBannerSlot) return;
  let dismissed = false;
  try {
    dismissed = localStorage.getItem('hash_app_banner_dismissed') === '1';
  } catch {}
  if (dismissed) {
    mobileAppBannerSlot.innerHTML = '';
    return;
  }

  const platform = detectMobilePlatform();
  const title = platform === 'ios'
    ? 'Hashevaynu for iOS'
    : platform === 'android'
      ? 'Hashevaynu for Android'
      : 'Hashevaynu App';
  const sub = platform === 'ios'
    ? 'Free on the App Store'
    : platform === 'android'
      ? 'Free on Google Play'
      : 'Free';

  const actionsHtml = platform === 'ios'
    ? `<a class="app-banner-btn" href="${LINKS.iosApp}" target="_blank" rel="noopener noreferrer">Get</a>`
    : platform === 'android'
      ? `<a class="app-banner-btn" href="${LINKS.androidApp}" target="_blank" rel="noopener noreferrer">Get</a>`
      : `
        <a class="app-banner-btn" href="${LINKS.iosApp}" target="_blank" rel="noopener noreferrer">iOS</a>
        <a class="app-banner-btn secondary" href="${LINKS.androidApp}" target="_blank" rel="noopener noreferrer">Android</a>
      `;

  mobileAppBannerSlot.innerHTML = `
    <div class="app-banner" role="region" aria-label="Download Hashevaynu native app">
      <button class="app-banner-close" data-action="dismiss-app-banner" aria-label="Dismiss banner">
        ${ICONS.close}
      </button>
      <img src="assets/logo.png" alt="" class="app-banner-icon" />
      <div class="app-banner-copy">
        <div class="app-banner-title">${title}</div>
        <div class="app-banner-sub">${sub}</div>
      </div>
      <div class="app-banner-actions">${actionsHtml}</div>
    </div>
  `;
}

function renderAll() {
  renderMobileAppBanner();
  renderNav();
  renderMain();
  renderMiniPlayer();
  if (ui.playerOpen) renderPlayerOverlay();
  if (ui.searchOpen) renderSearchOverlay();
}

// ---------- Global Event Delegation ----------
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) {
    if (e.target === searchOverlay) { ui.searchOpen = false; renderSearchOverlay(); }
    if (e.target === playerOverlay) { ui.playerOpen = false; renderPlayerOverlay(); }
    if (e.target === modalOverlay) { modalOverlay.classList.add('hidden'); }
    return;
  }

  const action = target.dataset.action;

  // Prevent row clicks from firing when clicking nested action buttons
  if (['toggle-save', 'toggle-play', 'skip'].includes(action)) {
    e.stopPropagation();
  }

  switch (action) {
    case 'go-home':
      navigateTab('shiurim');
      break;
    case 'tab':
      navigateTab(target.dataset.tab);
      break;
    case 'back':
      popRoute();
      break;
    case 'open-series':
      pushRoute({ name: 'series', id: target.dataset.id });
      break;
    case 'open-series-from-player':
      ui.playerOpen = false;
      renderPlayerOverlay();
      pushRoute({ name: 'series', id: target.dataset.id });
      break;
    case 'open-series-from-search':
      ui.searchOpen = false;
      renderSearchOverlay();
      pushRoute({ name: 'series', id: target.dataset.id });
      break;
    case 'open-masechta-map':
      pushRoute({ name: 'masechta-map', id: target.dataset.id });
      break;
    case 'open-speaker':
      pushRoute({ name: 'speaker', id: target.dataset.id });
      break;
    case 'open-topic':
      pushRoute({ name: 'topic', id: target.dataset.id });
      break;
    case 'open-route':
      pushRoute({ name: target.dataset.route });
      break;
    case 'series-filter':
      ui.seriesFilter = target.dataset.cat;
      renderMain();
      break;
    case 'saved-tab':
      ui.savedTab = target.dataset.sub;
      renderMain();
      break;
    case 'open-saved-tab':
      ui.tab = 'saved';
      ui.route = null;
      ui.savedTab = target.dataset.sub;
      renderAll();
      break;
    case 'play-ep': {
      const ep = store.episodesById.get(target.dataset.id);
      if (ep) {
        const q = resolveQueue(target.dataset.queue);
        player.play(ep, q);
      }
      break;
    }
    case 'toggle-play':
      player.togglePlay();
      break;
    case 'skip':
      player.skip(Number(target.dataset.delta || 0));
      break;
    case 'open-player':
      ui.playerOpen = true;
      ui.studioFullscreen = window.innerWidth >= 880;
      renderPlayerOverlay();
      syncUrl();
      break;
    case 'open-daf-text': {
      const ep = store.episodesById.get(target.dataset.id);
      if (ep) {
        if (player.current?.id !== ep.id) player.play(ep, null);
        ui.playerTab = 'daf';
        ui.playerOpen = true;
        ui.studioFullscreen = window.innerWidth >= 880;
        renderPlayerOverlay();
        syncUrl();
      }
      break;
    }
    case 'close-player':
      ui.playerOpen = false;
      ui.studioFullscreen = false;
      renderPlayerOverlay();
      syncUrl();
      break;
    case 'toggle-studio-fullscreen':
      ui.studioFullscreen = !ui.studioFullscreen;
      renderPlayerOverlay();
      break;
    case 'media-mode': {
      const mode = target.dataset.mode;
      ui.mediaMode = mode;
      if (mode === 'video' && player.isPlaying) {
        player.togglePlay();
      }
      renderPlayerOverlay();
      break;
    }
    case 'player-tab':
      ui.playerTab = target.dataset.ptab;
      renderPlayerOverlay();
      break;
    case 'open-player-video':
      ui.mediaMode = 'video';
      ui.playerTab = 'controls';
      ui.studioFullscreen = window.innerWidth >= 880;
      ui.playerOpen = true;
      if (player.isPlaying) player.togglePlay();
      renderPlayerOverlay();
      syncUrl();
      break;
    case 'studio-view': {
      const v = target.dataset.view;
      if (v === 'video') {
        ui.playerTab = 'video';
      } else {
        ui.playerTab = 'daf';
        ui.dafMode = v; // 'printed' | 'text'
      }
      renderPlayerOverlay();
      break;
    }
    case 'daf-mode':
      ui.dafMode = target.dataset.mode;
      renderPlayerOverlay();
      break;
    case 'daf-page':
      ui.dafPageIndex = Number(target.dataset.index || 0);
      renderPlayerOverlay();
      break;
    case 'daf-font-size': {
      const cur = Number(store.prefs.dafFontSize || 20);
      const next = Math.max(14, Math.min(36, cur + Number(target.dataset.delta || 0)));
      store.setPref('dafFontSize', next);
      renderPlayerOverlay();
      break;
    }
    case 'open-daf-text-mode': {
      const ep = store.episodesById.get(target.dataset.id);
      if (ep) {
        if (player.current?.id !== ep.id) {
          player.play(ep, null);
          ui.dafPageIndex = 0;
        }
        ui.dafMode = target.dataset.mode || 'text';
        ui.playerTab = 'daf';
        ui.playerOpen = true;
        ui.studioFullscreen = window.innerWidth >= 880;
        renderPlayerOverlay();
        syncUrl();
      }
      break;
    }
    case 'toggle-save': {
      const added = store.toggleSaved(target.dataset.id);
      showToast(added ? 'Saved to Bookmarks' : 'Removed from Bookmarks');
      break;
    }
    case 'toggle-done': {
      const done = store.toggleFinished(target.dataset.id);
      showToast(done ? 'Marked as completed' : 'Marked as unplayed');
      break;
    }
    case 'cycle-speed': {
      const speeds = [0.75, 1, 1.25, 1.5, 1.75, 2];
      const idx = speeds.indexOf(Number(player.speed));
      const next = speeds[(idx + 1) % speeds.length];
      player.setSpeed(next);
      showToast(`Speed: ${next}×`);
      break;
    }
    case 'cycle-sleep': {
      const opts = [null, 15, 30, 45, 60];
      const currentMin = player.sleepTimerEnd ? Math.ceil((player.sleepTimerEnd - Date.now()) / 60000) : 0;
      let next = 15;
      if (currentMin > 0 && currentMin <= 15) next = 30;
      else if (currentMin > 15 && currentMin <= 30) next = 45;
      else if (currentMin > 30 && currentMin <= 45) next = 60;
      else if (currentMin > 45) next = null;
      player.setSleepTimer(next);
      showToast(next ? `Sleep timer set for ${next} min` : 'Sleep timer off');
      break;
    }
    case 'save-note': {
      const input = document.getElementById('player-notes-input');
      if (input) {
        store.setNote(target.dataset.id, input.value);
        showToast('Note saved');
      }
      break;
    }
    case 'share-ep': {
      const ep = store.episodesById.get(target.dataset.id);
      if (ep) {
        const url = buildTrackUrl(ep.id);
        if (navigator.share) {
          navigator.share({ title: ep.title, url }).catch(() => {});
        } else {
          navigator.clipboard?.writeText(url).then(() => showToast('Link copied!'));
        }
      }
      break;
    }
    case 'open-search':
      ui.searchOpen = true;
      renderSearchOverlay();
      syncUrl();
      break;
    case 'close-search':
      ui.searchOpen = false;
      renderSearchOverlay();
      syncUrl();
      break;
    case 'search-chip':
      ui.searchQuery = target.dataset.q || '';
      renderSearchOverlay();
      break;
    case 'toggle-theme': {
      const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
      store.setPref('theme', next);
      renderThemeButton();
      break;
    }
    case 'set-theme':
      store.setPref('theme', target.dataset.mode);
      renderThemeButton();
      renderMain();
      break;
    case 'set-speed': {
      const rate = parseFloat(target.dataset.speed);
      if (Number.isFinite(rate)) {
        player.setSpeed(rate);
        showToast(`Default speed set to ${rate}×`);
        renderMain();
      }
      break;
    }
    case 'toggle-pref': {
      const key = target.dataset.pref;
      store.setPref(key, !store.prefs[key]);
      renderMain();
      break;
    }
    case 'clear-history':
      if (confirm('Clear all playback progress and listening history? Bookmarks will be kept.')) {
        store.clearHistory();
        showToast('History cleared');
      }
      break;
    case 'refresh-live':
      showToast('Checking for new shiurim…');
      store.refreshLive(true).then(() => showToast('Catalog up to date'));
      break;
    case 'open-announcement':
      openAnnouncementModal(target.dataset.id);
      break;
    case 'dismiss-app-banner':
      try { localStorage.setItem('hash_app_banner_dismissed', '1'); } catch {}
      renderMobileAppBanner();
      break;
    case 'dismiss-announcement':
      store.dismissAnnouncement(target.dataset.id);
      modalOverlay.classList.add('hidden');
      renderMain();
      break;
    case 'close-modal':
      modalOverlay.classList.add('hidden');
      break;
    case 'copy-text':
      navigator.clipboard?.writeText(target.dataset.text || '').then(() => showToast('Copied to clipboard'));
      break;
  }
});

// ---------- Keyboard Shortcuts ----------
document.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

  if (e.key === 'Escape') {
    if (ui.searchOpen) { ui.searchOpen = false; renderSearchOverlay(); }
    else if (ui.studioFullscreen) { ui.studioFullscreen = false; renderPlayerOverlay(); }
    else if (ui.playerOpen) { ui.playerOpen = false; renderPlayerOverlay(); syncUrl(); }
    else if (!modalOverlay.classList.contains('hidden')) { modalOverlay.classList.add('hidden'); }
    return;
  }

  if (isTyping) return;

  if (e.key === '/') {
    e.preventDefault();
    ui.searchOpen = true;
    renderSearchOverlay();
  } else if (e.key === ' ' && player.current) {
    e.preventDefault();
    player.togglePlay();
  } else if (e.key === 'ArrowLeft' && player.current) {
    e.preventDefault();
    player.skip(-15);
  } else if (e.key === 'ArrowRight' && player.current) {
    e.preventDefault();
    player.skip(30);
  }
});

window.addEventListener('hashchange', () => {
  if (_syncingUrl) return;
  applyHashRoute();
});

// ---------- Reactive Subscriptions ----------
store.subscribe((evt) => {
  if (evt === 'data' || evt === 'library' || evt === 'announcements') {
    if (evt === 'data' && !_initialHashApplied && store.playlists.length > 0) {
      _initialHashApplied = true;
      if (window.location.hash && window.location.hash !== '#/') {
        applyHashRoute();
        return;
      }
    }
    renderMain();
    renderMiniPlayer();
    if (ui.playerOpen) renderPlayerOverlay();
  }
});

const _prefetchedDafKeys = new Set();

function prefetchDafAssets(ep) {
  if (!ep) return;
  const ref = parseDafRef(ep.title);
  if (!ref) return;
  const key = `${ref.sefariaName}:${ref.dapim.join(',')}`;
  if (_prefetchedDafKeys.has(key)) return;
  _prefetchedDafKeys.add(key);

  // Warm Sefaria text cache
  store.fetchDafText(ref.sefariaName, ref.dapim).catch(() => {});

  // Warm shas.org printed PDF cache in the background
  const shasName = SHAS_ORG_BY_SEFARIA[ref.sefariaName];
  if (shasName) {
    for (const d of ref.dapim) {
      for (const amud of ['a', 'b']) {
        const url = `https://www.shas.org/daf-pdf/api/?masechta=${shasName}&daf=${d}&amud=${amud}`;
        fetch(url, { mode: 'cors', cache: 'force-cache' }).catch(() => {});
      }
    }
  }
}

player.subscribe((evt) => {
  if (evt === 'time') {
    updateLiveTimeElements();
    return;
  }
  if (evt === 'state' && player.current) {
    prefetchDafAssets(player.current);
  }
  renderMiniPlayer();
  if (ui.playerOpen) renderPlayerOverlay();
  if (evt === 'state') renderMain();
});

// Boot
renderAll();
store.loadAll();
