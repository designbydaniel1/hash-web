// ==========================================================================
// Hashevaynu Web App — State Store, Data Loader & Audio Player
// ==========================================================================

import { DATA_URLS, buildTopicIndex, parseDafRef } from './data.js';

const STORAGE_KEYS = {
  saved: 'hash_saved_ids',
  positions: 'hash_positions',
  finished: 'hash_finished_ids',
  recents: 'hash_recent_ids',
  notes: 'hash_notes',
  prefs: 'hash_prefs',
  dismissedAnnouncements: 'hash_dismissed_announcements',
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export class AppStore {
  constructor() {
    this.playlists = [];
    this.categories = [];
    this.announcements = [];
    this.videos = [];
    this.videosByTitleKey = new Map();
    this.descriptionsById = new Map();
    this.descriptionsByTitle = new Map();
    this.episodesById = new Map();
    this.seriesById = new Map();
    this.topicIndex = new Map();
    this.loading = true;
    this.dataSource = 'bundled';

    // Persisted library state
    this.savedIds = new Set(readJson(STORAGE_KEYS.saved, []));
    this.positions = readJson(STORAGE_KEYS.positions, {});
    this.finishedIds = new Set(readJson(STORAGE_KEYS.finished, []));
    this.recentIds = readJson(STORAGE_KEYS.recents, []);
    this.notes = readJson(STORAGE_KEYS.notes, {});
    this.dismissedAnnouncements = new Set(readJson(STORAGE_KEYS.dismissedAnnouncements, []));
    this.prefs = {
      theme: 'system',
      speed: 1.0,
      autoplay: true,
      skipBackSec: 15,
      skipForwardSec: 30,
      hideAnnouncements: false,
      ...readJson(STORAGE_KEYS.prefs, {}),
    };

    this.listeners = new Set();
    this.dafTextCache = new Map();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(event = 'update') {
    for (const fn of this.listeners) fn(event);
  }

  // ---------- Preferences ----------
  setPref(key, value) {
    this.prefs[key] = value;
    writeJson(STORAGE_KEYS.prefs, this.prefs);
    if (key === 'theme') {
      document.documentElement.setAttribute('data-theme', value);
    }
    this.emit('prefs');
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.prefs.theme || 'system');
  }

  // ---------- Data Loading ----------
  async loadAll(forceLive = false) {
    this.loading = true;
    this.emit('loading');

    // Load bundled data first so the app is usable immediately
    try {
      const [localPl, localVid, localDesc] = await Promise.all([
        fetch(DATA_URLS.playlistsLocal).then((r) => (r.ok ? r.json() : null)),
        fetch(DATA_URLS.videosLocal).then((r) => (r.ok ? r.json() : null)).catch(() => null),
        fetch(DATA_URLS.descriptionsLocal).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ]);
      if (localPl && Array.isArray(localPl.playlists)) {
        this.applyPlaylistsPayload(localPl, 'bundled');
      }
      if (localVid && Array.isArray(localVid.videos)) {
        this.videos = localVid.videos;
        this.indexVideos();
      }
      if (localDesc && typeof localDesc === 'object') {
        for (const [id, entry] of Object.entries(localDesc)) {
          if (entry?.description) {
            this.descriptionsById.set(String(id), entry.description);
            if (entry.title) {
              this.descriptionsByTitle.set(entry.title.toLowerCase().replace(/[^a-z0-9]/g, ''), entry.description);
            }
          }
        }
      }
    } catch (e) {
      console.warn('Could not load bundled playlists.json:', e);
    }

    this.loading = false;
    this.emit('data');

    // Fetch live updates from GitHub in the background
    this.refreshLive(forceLive);
  }

  async refreshLive(force = false) {
    const cacheBust = force ? `?t=${Date.now()}` : '';
    try {
      const [plRes, annRes] = await Promise.all([
        fetch(DATA_URLS.playlistsLive + cacheBust, { cache: force ? 'no-cache' : 'default' }).catch(() => null),
        fetch(DATA_URLS.announcementsLive + cacheBust, { cache: force ? 'no-cache' : 'default' }).catch(() => null),
      ]);
      if (plRes && plRes.ok) {
        const payload = await plRes.json();
        if (payload && Array.isArray(payload.playlists) && payload.playlists.length > 0) {
          this.applyPlaylistsPayload(payload, 'live');
          this.emit('data');
        }
      }
      if (annRes && annRes.ok) {
        const annPayload = await annRes.json();
        const items = Array.isArray(annPayload) ? annPayload : (annPayload?.announcements || []);
        this.announcements = items;
        this.emit('announcements');
      }
    } catch {
      // Silently stay on bundled/cached data
    }
  }

  applyPlaylistsPayload(payload, source) {
    this.dataSource = source;
    this.categories = payload.categories || [];
    this.playlists = (payload.playlists || []).map((pl) => ({
      ...pl,
      tracks: (pl.tracks || []).map((tr) => ({
        ...tr,
        seriesId: pl.id,
        seriesTitle: pl.short || pl.title,
        seriesColor: pl.color || '#0062E4',
        seriesArtwork: pl.artwork || null,
        category: pl.category || '',
      })),
    }));

    this.seriesById.clear();
    this.episodesById.clear();
    for (const pl of this.playlists) {
      this.seriesById.set(pl.id, pl);
      for (const ep of pl.tracks || []) {
        if (!this.episodesById.has(ep.id)) {
          this.episodesById.set(ep.id, ep);
        }
      }
    }
    this.topicIndex = buildTopicIndex(this.playlists);
  }

  indexVideos() {
    this.videosByTitleKey.clear();
    for (const v of this.videos) {
      const ref = parseDafRef(v.title);
      if (ref) {
        const key = `${ref.sefariaName}:${ref.dapim[0]}`;
        this.videosByTitleKey.set(key, v);
      }
      const norm = v.title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24);
      this.videosByTitleKey.set(norm, v);
    }
  }

  findVideoForEpisode(ep) {
    if (!ep) return null;
    const ref = parseDafRef(ep.title);
    if (ref) {
      const key = `${ref.sefariaName}:${ref.dapim[0]}`;
      if (this.videosByTitleKey.has(key)) return this.videosByTitleKey.get(key);
    }
    const norm = String(ep.title || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24);
    if (this.videosByTitleKey.has(norm)) return this.videosByTitleKey.get(norm);
    return null;
  }

  getDescription(ep) {
    if (!ep) return null;
    if (ep.description && String(ep.description).trim()) return String(ep.description).trim();
    if (this.descriptionsById.has(String(ep.id))) return this.descriptionsById.get(String(ep.id));
    const norm = String(ep.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (this.descriptionsByTitle.has(norm)) return this.descriptionsByTitle.get(norm);
    return null;
  }

  // ---------- Selectors ----------
  getAllEpisodes() {
    const arr = [...this.episodesById.values()];
    arr.sort((a, b) => (b.uploaded || b.date || '').localeCompare(a.uploaded || a.date || ''));
    return arr;
  }

  getRecentEpisodes(limit = 20) {
    return this.getAllEpisodes().slice(0, limit);
  }

  getDafSeries() {
    return this.playlists.filter((p) => p.category === 'daf');
  }

  getTodaysDaf() {
    const dafSeries = this.getDafSeries();
    let best = null;
    for (const s of dafSeries) {
      for (const ep of s.tracks || []) {
        if (!best || (ep.uploaded || ep.date || '') > (best.episode.uploaded || best.episode.date || '')) {
          best = { episode: ep, series: s };
        }
      }
    }
    return best;
  }

  getFeaturedPlaylists(limit = 10) {
    return [...this.playlists]
      .sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        return (b.created || '').localeCompare(a.created || '');
      })
      .slice(0, limit);
  }

  getHomeAnnouncements() {
    if (this.prefs.hideAnnouncements) return [];
    const today = new Date().toISOString().slice(0, 10);
    return (this.announcements || []).filter((a) => {
      if (!a || !a.id) return false;
      if (this.dismissedAnnouncements.has(a.id)) return false;
      if (a.showUntil && a.showUntil < today) return false;
      return true;
    });
  }

  dismissAnnouncement(id) {
    this.dismissedAnnouncements.add(id);
    writeJson(STORAGE_KEYS.dismissedAnnouncements, [...this.dismissedAnnouncements]);
    this.emit('announcements');
  }

  // ---------- Library Actions ----------
  isSaved(id) { return this.savedIds.has(id); }

  toggleSaved(id) {
    const saved = this.savedIds.has(id);
    if (saved) this.savedIds.delete(id);
    else this.savedIds.add(id);
    writeJson(STORAGE_KEYS.saved, [...this.savedIds]);
    this.emit('library');
    return !saved;
  }

  isFinished(id) { return this.finishedIds.has(id); }

  toggleFinished(id) {
    const done = this.finishedIds.has(id);
    if (done) {
      this.finishedIds.delete(id);
    } else {
      this.finishedIds.add(id);
      delete this.positions[id];
      writeJson(STORAGE_KEYS.positions, this.positions);
    }
    writeJson(STORAGE_KEYS.finished, [...this.finishedIds]);
    this.emit('library');
    return !done;
  }

  markFinished(id) {
    this.finishedIds.add(id);
    delete this.positions[id];
    writeJson(STORAGE_KEYS.finished, [...this.finishedIds]);
    writeJson(STORAGE_KEYS.positions, this.positions);
    this.emit('library');
  }

  getPosition(id) { return Number(this.positions[id] || 0); }

  setPosition(id, seconds, duration) {
    if (!id) return;
    if (duration > 0 && seconds / duration >= 0.95) {
      this.markFinished(id);
      return;
    }
    if (seconds > 3) {
      this.positions[id] = Math.floor(seconds);
      this.finishedIds.delete(id);
      writeJson(STORAGE_KEYS.positions, this.positions);
      writeJson(STORAGE_KEYS.finished, [...this.finishedIds]);
    }
  }

  getProgress(ep) {
    if (!ep) return 0;
    if (this.finishedIds.has(ep.id)) return 1;
    const pos = this.getPosition(ep.id);
    const dur = Number(ep.duration || 0);
    if (pos <= 0 || dur <= 0) return 0;
    return Math.min(0.99, pos / dur);
  }

  addRecent(id) {
    this.recentIds = [id, ...this.recentIds.filter((x) => x !== id)].slice(0, 40);
    writeJson(STORAGE_KEYS.recents, this.recentIds);
  }

  getInProgressEpisodes(limit = 12) {
    const rank = new Map(this.recentIds.map((id, i) => [id, i]));
    const list = [];
    for (const ep of this.episodesById.values()) {
      const p = this.getProgress(ep);
      if (p > 0 && p < 1) list.push(ep);
    }
    list.sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999));
    return list.slice(0, limit);
  }

  getNote(id) { return this.notes[id] || ''; }

  setNote(id, text) {
    if (!text.trim()) delete this.notes[id];
    else this.notes[id] = text;
    writeJson(STORAGE_KEYS.notes, this.notes);
    this.emit('library');
  }

  clearHistory() {
    this.positions = {};
    this.finishedIds.clear();
    this.recentIds = [];
    writeJson(STORAGE_KEYS.positions, {});
    writeJson(STORAGE_KEYS.finished, []);
    writeJson(STORAGE_KEYS.recents, []);
    this.emit('library');
  }

  // ---------- Sefaria Daf Text ----------
  async fetchDafText(sefariaName, dapim) {
    const key = `${sefariaName}:${dapim.join(',')}`;
    if (this.dafTextCache.has(key)) return this.dafTextCache.get(key);

    const pages = [];
    for (const daf of dapim) {
      for (const amud of ['a', 'b']) {
        const ref = `${sefariaName}.${daf}${amud}`;
        const url = `https://www.sefaria.org/api/v3/texts/${encodeURIComponent(ref)}?version=hebrew|William%20Davidson%20Edition%20-%20Vocalized%20Aramaic`;
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          const ver = (data.versions || [])[0];
          const text = ver?.text;
          const lines = Array.isArray(text)
            ? text.flat().filter(Boolean).map((l) => String(l).replace(/<[^>]+>/g, ''))
            : [];
          if (lines.length > 0) {
            pages.push({ daf, amud, heading: `Daf ${daf}${amud}`, lines });
          }
        } catch {
          // Ignore individual amud errors
        }
      }
    }
    if (pages.length > 0) this.dafTextCache.set(key, pages);
    return pages;
  }
}

export class AudioPlayer {
  constructor(audioEl, store, onToast) {
    this.audio = audioEl;
    this.store = store;
    this.onToast = onToast;
    this.current = null;
    this.queue = [];
    this.isPlaying = false;
    this.isBuffering = false;
    this.currentTime = 0;
    this.duration = 0;
    this.speed = store.prefs.speed || 1.0;
    this.audio.volume = Number.isFinite(store.prefs.volume) ? store.prefs.volume : 1;
    this.sleepTimerEnd = null;
    this.sleepTimerInterval = null;
    this.listeners = new Set();
    this._lastSave = 0;

    this.bindEvents();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(type = 'tick') {
    for (const fn of this.listeners) fn(type);
  }

  bindEvents() {
    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.isBuffering = false;
      this.updateMediaSession();
      this.emit('state');
    });
    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.saveCurrentPosition(true);
      this.emit('state');
    });
    this.audio.addEventListener('waiting', () => {
      this.isBuffering = true;
      this.emit('state');
    });
    this.audio.addEventListener('canplay', () => {
      this.isBuffering = false;
      this.emit('state');
    });
    this.audio.addEventListener('loadedmetadata', () => {
      this.duration = Number.isFinite(this.audio.duration) ? this.audio.duration : (this.current?.duration || 0);
      this.audio.playbackRate = this.speed;
      this.emit('state');
    });
    this.audio.addEventListener('timeupdate', () => {
      this.currentTime = this.audio.currentTime || 0;
      if (Number.isFinite(this.audio.duration) && this.audio.duration > 0) {
        this.duration = this.audio.duration;
      }
      this.saveCurrentPosition(false);
      this.emit('time');
    });
    this.audio.addEventListener('ended', () => {
      if (this.current) this.store.markFinished(this.current.id);
      if (this.store.prefs.autoplay && this.queue.length > 0) {
        const nextIdx = this.queue.findIndex((e) => e.id === this.current?.id);
        if (nextIdx >= 0 && nextIdx + 1 < this.queue.length) {
          this.play(this.queue[nextIdx + 1], this.queue);
          return;
        }
      }
      this.isPlaying = false;
      this.emit('state');
    });
    this.audio.addEventListener('error', () => {
      this.isBuffering = false;
      this.isPlaying = false;
      if (this.onToast) this.onToast('Unable to stream audio. Check your connection.');
      this.emit('state');
    });

    // Lock-screen / media key support
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.setActionHandler('play', () => this.togglePlay());
        navigator.mediaSession.setActionHandler('pause', () => this.togglePlay());
        navigator.mediaSession.setActionHandler('seekbackward', () => this.skip(-(this.store.prefs.skipBackSec || 15)));
        navigator.mediaSession.setActionHandler('seekforward', () => this.skip(this.store.prefs.skipForwardSec || 30));
      } catch {
        // Ignore unsupported handlers
      }
    }
  }

  saveCurrentPosition(force) {
    if (!this.current) return;
    const now = Date.now();
    if (!force && now - this._lastSave < 4000) return;
    this._lastSave = now;
    this.store.setPosition(this.current.id, this.currentTime, this.duration || this.current.duration || 0);
  }

  updateMediaSession() {
    if (!('mediaSession' in navigator) || !this.current) return;
    const artUrl = this.current.artwork || this.current.seriesArtwork;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: this.current.title || 'Hashevaynu Shiur',
      artist: this.current.seriesTitle || 'Hashevaynu',
      album: 'Hashevaynu',
      artwork: artUrl ? [{ src: artUrl, sizes: '500x500', type: 'image/jpeg' }] : [{ src: 'assets/logo.png', sizes: '512x512', type: 'image/png' }],
    });
  }

  play(episode, queue = null) {
    if (!episode) return;
    if (this.current?.id === episode.id) {
      this.togglePlay();
      return;
    }

    if (this.current) this.saveCurrentPosition(true);

    this.current = episode;
    if (queue) this.queue = queue;
    this.store.addRecent(episode.id);

    const savedPos = this.store.isFinished(episode.id) ? 0 : this.store.getPosition(episode.id);
    this.currentTime = savedPos;
    this.duration = Number(episode.duration || 0);
    this.isBuffering = true;

    this.audio.src = episode.audio;
    this.audio.playbackRate = this.speed;
    if (savedPos > 0) {
      const seekOnce = () => {
        try { this.audio.currentTime = savedPos; } catch {}
        this.audio.removeEventListener('loadedmetadata', seekOnce);
      };
      this.audio.addEventListener('loadedmetadata', seekOnce);
    }

    this.audio.play().catch(() => {
      this.isBuffering = false;
      this.isPlaying = false;
      this.emit('state');
    });

    this.updateMediaSession();
    this.emit('state');
  }

  togglePlay() {
    if (!this.current) return;
    if (this.audio.paused) {
      this.audio.play().catch(() => {});
    } else {
      this.audio.pause();
    }
  }

  seek(seconds) {
    if (!this.current) return;
    const dur = this.duration || this.current.duration || 0;
    const target = Math.max(0, Math.min(dur || seconds, seconds));
    this.audio.currentTime = target;
    this.currentTime = target;
    this.saveCurrentPosition(true);
    this.emit('time');
  }

  skip(deltaSec) {
    this.seek((this.audio.currentTime || this.currentTime || 0) + deltaSec);
  }

  setSpeed(rate) {
    this.speed = rate;
    this.audio.playbackRate = rate;
    this.store.setPref('speed', rate);
    this.emit('state');
  }

  setVolume(val) {
    const v = Math.max(0, Math.min(1, Number(val)));
    this.audio.volume = v;
    this.store.setPref('volume', v);
  }

  setSleepTimer(minutes) {
    if (this.sleepTimerInterval) {
      clearInterval(this.sleepTimerInterval);
      this.sleepTimerInterval = null;
    }
    if (!minutes) {
      this.sleepTimerEnd = null;
      this.emit('state');
      return;
    }
    this.sleepTimerEnd = Date.now() + minutes * 60 * 1000;
    this.sleepTimerInterval = setInterval(() => {
      if (Date.now() >= this.sleepTimerEnd) {
        this.audio.pause();
        this.setSleepTimer(null);
        if (this.onToast) this.onToast('Sleep timer ended — playback paused.');
      } else {
        this.emit('sleep');
      }
    }, 1000);
    this.emit('state');
  }

  getSleepRemainingLabel() {
    if (!this.sleepTimerEnd) return null;
    const sec = Math.max(0, Math.ceil((this.sleepTimerEnd - Date.now()) / 1000));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }
}
