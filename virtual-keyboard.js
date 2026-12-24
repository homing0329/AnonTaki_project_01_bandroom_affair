/* =============================================================================
   VIRTUAL ON-SCREEN KEYBOARD & OFFLINE CHINESE IME
   Modes: 速成 (Quick), 拼音 (Pinyin), 倉頡 (Cangjie 3+5), EN (English)
   Supports: Mouse click typing, 繁/簡 script toggle, candidate pagination,
             multi-syllable Pinyin phrases, Shift/Caps, Symbols, press-and-hold
             Backspace, and native <dialog> top-layer mounting.
   ============================================================================= */

(() => {
  'use strict';

  const CANGJIE_RADICALS = {
    q: '手', w: '田', e: '水', r: '口', t: '廿', y: '卜', u: '山', i: '戈', o: '人', p: '心',
    a: '日', s: '尸', d: '木', f: '火', g: '土', h: '竹', j: '十', k: '大', l: '中',
    z: '重', x: '難', c: '金', v: '女', b: '月', n: '弓', m: '一',
  };

  const QWERTY_ROWS = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
  ];

  const NUMBER_ROW = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  const SHIFT_NUMBER_ROW = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')'];

  const EN_SYMBOL_ROWS = [
    ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')'],
    ['-', '_', '=', '+', '[', ']', '{', '}', '/', '\\'],
    ['.', ',', '?', ':', ';', "'", '"', '~', '♡', '★'],
  ];

  const ZH_SYMBOL_ROWS = [
    ['，', '。', '、', '！', '？', '「', '」', '『', '』', '…'],
    ['（', '）', '：', '；', '～', '・', '—', '－', '＋', '＝'],
    ['♡', '★', '♪', '✦', '✧', '♥', '☆', '【', '】', '《'],
  ];

  const CJ_Z_PUNCTUATION = [
    '，', '。', '、', '！', '？', '「', '」', '『', '』',
    '（', '）', '：', '；', '～', '…', '・', '—', '♡', '★', '♪',
  ];

  const PAGE_SIZE = 9;

  /* ---------------------------------------------------------------------------
     Offline IME Query Engine (builds Quick index & T2S map lazily on first use)
     --------------------------------------------------------------------------- */
  class IMEQueryEngine {
    constructor() {
      this._ready = false;
      this._cj = {};
      this._py = {};
      this._ph = {};
      this._t2s = new Map();
      this._rank = new Map();
      this._quick = new Map();
      this._cjKeys = [];
      this._pySyllables = [];
    }

    ensureReady() {
      if (this._ready) return true;
      const dict = window.IME_DICT;
      if (!dict) return false;

      this._cj = dict.cj || {};
      this._py = dict.py || {};
      this._ph = dict.ph || {};

      // Frequency rank lookup (lower index = higher frequency)
      const rk = dict.rk || '';
      for (let i = 0; i < rk.length; i++) {
        this._rank.set(rk[i], i);
      }

      // Traditional -> Simplified character map
      const t2sStr = dict.t2s || '';
      for (let i = 0; i + 1 < t2sStr.length; i += 2) {
        this._t2s.set(t2sStr[i], t2sStr[i + 1]);
      }

      // Derive Quick (速成) index from Cangjie codes (1st + last radical)
      const quickSets = new Map();
      const cjKeys = Object.keys(this._cj);
      for (let i = 0; i < cjKeys.length; i++) {
        const code = cjKeys[i];
        const chars = this._cj[code];
        const qcode = code.length <= 2 ? code : code[0] + code[code.length - 1];
        let set = quickSets.get(qcode);
        if (!set) {
          set = new Set();
          quickSets.set(qcode, set);
        }
        for (let j = 0; j < chars.length; j++) {
          set.add(chars[j]);
        }
      }

      quickSets.forEach((set, qcode) => {
        const arr = Array.from(set);
        arr.sort((a, b) => {
          const ra = this._rank.has(a) ? this._rank.get(a) : 999999;
          const rb = this._rank.has(b) ? this._rank.get(b) : 999999;
          return ra - rb;
        });
        this._quick.set(qcode, arr);
      });

      // Sort Cangjie keys by length then lexicographically for fast prefix match
      this._cjKeys = cjKeys.sort((a, b) => a.length - b.length || (a < b ? -1 : 1));

      // Sort Pinyin syllables longest-first for greedy/DP segmentation
      this._pySyllables = Object.keys(this._py).sort((a, b) => b.length - a.length || (a < b ? -1 : 1));

      this._ready = true;
      return true;
    }

    convertText(text, script) {
      if (script !== 'sc' || !this._t2s.size) return text;
      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        out += this._t2s.get(ch) || ch;
      }
      return out;
    }

    _dedupCandidates(list, script) {
      const seen = new Set();
      const out = [];
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const converted = this.convertText(item.text, script);
        if (seen.has(converted)) continue;
        seen.add(converted);
        out.push({
          text: converted,
          consume: item.consume,
          exact: Boolean(item.exact),
        });
      }
      return out;
    }

    queryQuick(code, script) {
      if (!code || !this.ensureReady()) return [];
      const lc = code.toLowerCase();
      if (lc[0] === 'z') {
        return CJ_Z_PUNCTUATION.map((ch) => ({ text: ch, consume: lc.length, exact: true }));
      }

      const raw = [];
      const exactArr = this._quick.get(lc);
      if (exactArr) {
        for (let i = 0; i < exactArr.length; i++) {
          raw.push({ text: exactArr[i], consume: lc.length, exact: true });
        }
      }
      return this._dedupCandidates(raw, script);
    }

    queryCangjie(code, script) {
      if (!code || !this.ensureReady()) return [];
      const lc = code.toLowerCase();
      if (lc[0] === 'z') {
        return CJ_Z_PUNCTUATION.map((ch) => ({ text: ch, consume: lc.length, exact: true }));
      }

      const raw = [];
      const exactStr = this._cj[lc];
      if (exactStr) {
        for (let i = 0; i < exactStr.length; i++) {
          raw.push({ text: exactStr[i], consume: lc.length, exact: true });
        }
      }

      // Prefix matches (up to 45 extra candidates so user gets immediate feedback while typing)
      if (lc.length < 5) {
        const prefixPool = [];
        const keys = this._cjKeys;
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i];
          if (k.length > lc.length && k.startsWith(lc)) {
            const chars = this._cj[k];
            for (let j = 0; j < chars.length; j++) {
              prefixPool.push({
                ch: chars[j],
                len: k.length,
                rank: this._rank.has(chars[j]) ? this._rank.get(chars[j]) : 999999,
              });
            }
          }
        }
        prefixPool.sort((a, b) => (a.len - b.len) || (a.rank - b.rank));
        const limit = Math.min(prefixPool.length, 45);
        for (let i = 0; i < limit; i++) {
          raw.push({ text: prefixPool[i].ch, consume: lc.length, exact: false });
        }
      }

      return this._dedupCandidates(raw, script);
    }

    segmentPinyin(input) {
      const lc = input.toLowerCase();
      const n = lc.length;
      if (!n) return [];
      // Dynamic programming: prefer fewest full syllables; allow final partial prefix
      const dp = new Array(n + 1).fill(null);
      dp[0] = [];

      for (let i = 0; i < n; i++) {
        if (!dp[i]) continue;
        // Try longest valid syllable starting at i (max Pinyin syllable length is 6)
        const maxLen = Math.min(6, n - i);
        for (let len = maxLen; len >= 1; len--) {
          const sub = lc.slice(i, i + len);
          if (this._py[sub]) {
            const cand = dp[i].concat(sub);
            if (!dp[i + len] || cand.length < dp[i + len].length) {
              dp[i + len] = cand;
            }
          }
        }
      }

      if (dp[n]) return dp[n];

      // Fallback: find furthest reachable full segmentation + trailing partial syllable
      for (let end = n - 1; end >= 0; end--) {
        if (dp[end]) {
          const rem = lc.slice(end);
          return dp[end].concat(rem);
        }
      }
      return [lc];
    }

    queryPinyin(input, script) {
      if (!input || !this.ensureReady()) return { candidates: [], displayBuffer: input };
      const lc = input.toLowerCase().replace(/ü/g, 'v');
      const segments = this.segmentPinyin(lc);
      const displayBuffer = segments.join("'");
      const raw = [];

      // 1. Exact full phrase match (e.g. aiyin -> 愛音, nihao -> 你好)
      if (this._ph[lc]) {
        const phrases = this._ph[lc].split(',');
        for (let i = 0; i < phrases.length; i++) {
          if (phrases[i]) {
            raw.push({ text: phrases[i], consume: lc.length, exact: true });
          }
        }
      }

      // 2. Two-syllable leading phrase match (e.g. aiyin... -> 愛音)
      if (segments.length >= 2) {
        const firstTwo = segments[0] + segments[1];
        if (firstTwo !== lc && this._ph[firstTwo]) {
          const phrases = this._ph[firstTwo].split(',');
          for (let i = 0; i < phrases.length; i++) {
            if (phrases[i]) {
              raw.push({ text: phrases[i], consume: firstTwo.length, exact: true });
            }
          }
        }
      }

      // 3. Exact single-syllable match for full input
      if (this._py[lc]) {
        const chars = this._py[lc];
        for (let i = 0; i < chars.length; i++) {
          raw.push({ text: chars[i], consume: lc.length, exact: true });
        }
      }

      // 4. First segmented syllable exact match (for multi-syllable continuous typing)
      if (segments.length >= 2 && this._py[segments[0]]) {
        const first = segments[0];
        const chars = this._py[first];
        for (let i = 0; i < chars.length; i++) {
          raw.push({ text: chars[i], consume: first.length, exact: true });
        }
      }

      // 5. Prefix match when input (or first segment) is an incomplete syllable (e.g., zh, sh, ch, q, x)
      const prefixTarget = segments.length === 1 ? lc : segments[0];
      if (!this._py[prefixTarget] || raw.length < 9) {
        const matched = [];
        for (let i = 0; i < this._pySyllables.length; i++) {
          const syl = this._pySyllables[i];
          if (syl !== prefixTarget && syl.startsWith(prefixTarget)) {
            const chars = this._py[syl];
            // Take top 6 most frequent chars per matching syllable
            const take = Math.min(chars.length, 6);
            for (let j = 0; j < take; j++) {
              matched.push({
                ch: chars[j],
                rank: this._rank.has(chars[j]) ? this._rank.get(chars[j]) : 999999,
              });
            }
          }
        }
        matched.sort((a, b) => a.rank - b.rank);
        const limit = Math.min(matched.length, 54);
        for (let i = 0; i < limit; i++) {
          raw.push({ text: matched[i].ch, consume: prefixTarget.length, exact: false });
        }
      }

      return {
        candidates: this._dedupCandidates(raw, script),
        displayBuffer,
      };
    }
  }

  /* ---------------------------------------------------------------------------
     Virtual Keyboard UI Controller
     --------------------------------------------------------------------------- */
  class VirtualKeyboard {
    constructor() {
      this.ime = new IMEQueryEngine();
      this.isOpen = false;
      this.targetInput = null;
      this.activeTriggerBtn = null;
      this._savedInputMode = null;
      this._boundDialog = null;

      this.mode = this._getDefaultChineseMode(); // 'quick' | 'pinyin' | 'cangjie' | 'en'
      this.lastNameMode = this.mode;
      this.script = this._getDefaultScript(); // 'tc' | 'sc'
      this._scriptUserPinned = false;

      this.shiftState = 0; // 0 = off, 1 = shift (1 char), 2 = caps lock
      this.symbolMode = false;

      this.buffer = '';
      this.displayBuffer = '';
      this.candidates = [];
      this.page = 0;

      // Drag state
      this._dragOffset = { x: 0, y: 0 };
      this._isDragging = false;
      this._dragStart = null;

      // Backspace hold-to-repeat timers
      this._bsHoldTimer = null;
      this._bsRepeatTimer = null;

      this._onDialogCancel = this._handleDialogCancel.bind(this);
      this._onDialogClose = this._handleDialogClose.bind(this);
      this._onTargetInput = this._syncPreview.bind(this);

      this._buildDOM();
      this._bindTriggerButtons();
      this._bindGlobalEvents();
    }

    _t(key, fallback) {
      const lm = window.langManager;
      if (lm && typeof lm.get === 'function') {
        const val = lm.get(key);
        if (val && val !== key) return val;
      }
      return fallback;
    }

    _getDefaultChineseMode() {
      const lang = window.langManager?.currentLang || 'tc';
      if (lang === 'sc') return 'pinyin';
      if (lang === 'en') return 'en';
      return 'quick';
    }

    _getDefaultScript() {
      const lang = window.langManager?.currentLang || 'tc';
      return lang === 'sc' ? 'sc' : 'tc';
    }

    _isChineseMode() {
      return this.mode === 'quick' || this.mode === 'pinyin' || this.mode === 'cangjie';
    }

    _buildDOM() {
      const root = document.createElement('div');
      root.id = 'virtual-keyboard';
      root.className = 'vkbd';
      root.hidden = true;
      root.setAttribute('role', 'region');
      root.setAttribute('aria-label', this._t('vkbdTitle', '螢幕鍵盤'));

      root.innerHTML = `
        <div class="vkbd__header" data-vkbd-drag="true">
          <div class="vkbd__tabs" role="tablist" aria-label="輸入法切換">
            <button type="button" class="vkbd__tab" data-mode="quick" role="tab">速成</button>
            <button type="button" class="vkbd__tab" data-mode="pinyin" role="tab">拼音</button>
            <button type="button" class="vkbd__tab" data-mode="cangjie" role="tab">倉頡</button>
            <button type="button" class="vkbd__tab" data-mode="en" role="tab">EN</button>
          </div>
          <div class="vkbd__header-actions">
            <button type="button" class="vkbd__script-btn" id="vkbd-script-btn" title="切換繁體 / 簡體">繁</button>
            <button type="button" class="vkbd__close-btn" id="vkbd-close-btn" aria-label="收起鍵盤" title="收起鍵盤">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">
                <rect x="3" y="3" width="2" height="2"/><rect x="5" y="5" width="2" height="2"/>
                <rect x="7" y="7" width="2" height="2"/><rect x="9" y="9" width="2" height="2"/>
                <rect x="11" y="11" width="2" height="2"/>
                <rect x="11" y="3" width="2" height="2"/><rect x="9" y="5" width="2" height="2"/>
                <rect x="5" y="9" width="2" height="2"/><rect x="3" y="11" width="2" height="2"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="vkbd__ime-bar" id="vkbd-ime-bar">
          <div class="vkbd__comp" id="vkbd-comp" hidden>
            <span class="vkbd__comp-text" id="vkbd-comp-text"></span>
            <button type="button" class="vkbd__comp-clear" id="vkbd-comp-clear" aria-label="清除組字">×</button>
          </div>
          <div class="vkbd__candidates" id="vkbd-candidates"></div>
          <div class="vkbd__pager" id="vkbd-pager" hidden>
            <button type="button" class="vkbd__page-btn" id="vkbd-prev-page" aria-label="上一頁">◀</button>
            <span class="vkbd__page-info" id="vkbd-page-info">1/1</span>
            <button type="button" class="vkbd__page-btn" id="vkbd-next-page" aria-label="下一頁">▶</button>
          </div>
        </div>

        <div class="vkbd__keys" id="vkbd-keys"></div>
      `;

      // Prevent clicking inside keyboard from stealing input focus or bubbling to modal backdrops
      root.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (!e.target.closest('[data-vkbd-drag]') || e.target.closest('button')) {
          e.preventDefault();
        }
      });
      root.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        e.preventDefault();
      });
      root.addEventListener('click', (e) => {
        e.stopPropagation();
      });

      this.el = root;
      this.headerEl = root.querySelector('.vkbd__header');
      this.tabsEl = root.querySelector('.vkbd__tabs');
      this.scriptBtn = root.querySelector('#vkbd-script-btn');
      this.closeBtn = root.querySelector('#vkbd-close-btn');
      this.imeBarEl = root.querySelector('#vkbd-ime-bar');
      this.compEl = root.querySelector('#vkbd-comp');
      this.compTextEl = root.querySelector('#vkbd-comp-text');
      this.compClearBtn = root.querySelector('#vkbd-comp-clear');
      this.candidatesEl = root.querySelector('#vkbd-candidates');
      this.pagerEl = root.querySelector('#vkbd-pager');
      this.prevPageBtn = root.querySelector('#vkbd-prev-page');
      this.nextPageBtn = root.querySelector('#vkbd-next-page');
      this.pageInfoEl = root.querySelector('#vkbd-page-info');
      this.keysEl = root.querySelector('#vkbd-keys');

      this._bindInternalEvents();
      this._bindDragEvents();
    }

    _bindTriggerButtons() {
      document.querySelectorAll('.kbd-trigger-btn[data-kbd-target]').forEach((btn) => {
        btn.addEventListener('pointerdown', (e) => {
          // Avoid stealing focus before toggle
          e.preventDefault();
        });
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const targetId = btn.getAttribute('data-kbd-target');
          const input = document.getElementById(targetId);
          if (!input) return;
          if (this.isOpen && this.targetInput === input) {
            this.close();
          } else {
            this.open(input, btn);
          }
        });
      });
    }

    _bindInternalEvents() {
      this.tabsEl.addEventListener('click', (e) => {
        const tab = e.target.closest('.vkbd__tab[data-mode]');
        if (!tab) return;
        this.setMode(tab.getAttribute('data-mode'));
      });

      this.scriptBtn.addEventListener('click', () => {
        this._scriptUserPinned = true;
        this.script = this.script === 'tc' ? 'sc' : 'tc';
        this._refreshCandidates(true);
        this._renderHeader();
      });

      this.closeBtn.addEventListener('click', () => {
        this.close();
      });

      this.compClearBtn.addEventListener('click', () => {
        this._clearComposition();
      });

      this.prevPageBtn.addEventListener('click', () => {
        if (this.page > 0) {
          this.page--;
          this._renderCandidates();
        }
      });

      this.nextPageBtn.addEventListener('click', () => {
        const totalPages = Math.max(1, Math.ceil(this.candidates.length / PAGE_SIZE));
        if (this.page + 1 < totalPages) {
          this.page++;
          this._renderCandidates();
        }
      });

      this.candidatesEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.vkbd__cand[data-cand-index]');
        if (!btn) return;
        const idx = parseInt(btn.getAttribute('data-cand-index'), 10);
        if (!Number.isNaN(idx)) {
          this._selectCandidate(idx);
        }
      });

      // Key clicks + press-and-hold Backspace
      this.keysEl.addEventListener('pointerdown', (e) => {
        const keyBtn = e.target.closest('.vkbd__key');
        if (!keyBtn) return;
        const action = keyBtn.getAttribute('data-action');
        if (action === 'backspace') {
          this._stopBackspaceRepeat();
          this._handleBackspace();
          this._bsHoldTimer = setTimeout(() => {
            this._bsRepeatTimer = setInterval(() => {
              this._handleBackspace();
            }, 65);
          }, 360);
        }
      });

      const stopBs = () => this._stopBackspaceRepeat();
      window.addEventListener('pointerup', stopBs);
      window.addEventListener('pointercancel', stopBs);

      this.keysEl.addEventListener('click', (e) => {
        const keyBtn = e.target.closest('.vkbd__key');
        if (!keyBtn) return;
        const action = keyBtn.getAttribute('data-action');
        const val = keyBtn.getAttribute('data-val');

        if (action === 'backspace') {
          // Already handled on pointerdown (prevent double delete)
          return;
        }
        if (action === 'char') {
          this._handleCharKey(val);
        } else if (action === 'num') {
          this._handleNumKey(val);
        } else if (action === 'symbol') {
          this._insertText(val);
        } else if (action === 'shift') {
          this._handleShiftKey();
        } else if (action === 'sym-toggle') {
          this.symbolMode = !this.symbolMode;
          this._renderKeys();
          this._renderCandidates();
        } else if (action === 'space') {
          this._handleSpaceKey();
        } else if (action === 'clear') {
          this._handleClearAll();
        } else if (action === 'enter') {
          this._handleEnterKey();
        }
      });
    }

    _bindDragEvents() {
      this.headerEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        e.preventDefault();
        this._isDragging = true;
        this.el.classList.add('is-dragging');
        this._dragStart = {
          x: e.clientX - this._dragOffset.x,
          y: e.clientY - this._dragOffset.y,
        };
        try {
          this.headerEl.setPointerCapture(e.pointerId);
        } catch (_) {}
      });

      this.headerEl.addEventListener('pointermove', (e) => {
        if (!this._isDragging || !this._dragStart) return;
        const rawX = e.clientX - this._dragStart.x;
        const rawY = e.clientY - this._dragStart.y;
        const maxX = Math.max(40, window.innerWidth * 0.42);
        const maxY = Math.max(40, window.innerHeight * 0.65);
        this._dragOffset.x = Math.max(-maxX, Math.min(maxX, rawX));
        this._dragOffset.y = Math.max(-maxY, Math.min(40, rawY));
        this._applyTransform();
      });

      const endDrag = () => {
        if (!this._isDragging) return;
        this._isDragging = false;
        this._dragStart = null;
        this.el.classList.remove('is-dragging');
      };

      this.headerEl.addEventListener('pointerup', endDrag);
      this.headerEl.addEventListener('pointercancel', endDrag);
      this.headerEl.addEventListener('dblclick', (e) => {
        if (e.target.closest('button')) return;
        this._dragOffset = { x: 0, y: 0 };
        this._applyTransform();
      });
    }

    _bindGlobalEvents() {
      // Sync language updates from LanguageManager
      if (window.langManager && typeof window.langManager.onChange === 'function') {
        window.langManager.onChange((lang) => {
          if (!this._scriptUserPinned) {
            this.script = lang === 'sc' ? 'sc' : 'tc';
          }
          if (this.isOpen) {
            this._refreshCandidates(true);
            this._renderHeader();
            this._renderKeys();
          }
        });
      }

      window.addEventListener('resize', () => {
        if (this.isOpen) {
          this._dragOffset = { x: 0, y: 0 };
          this._applyTransform();
        }
      });
    }

    _applyTransform() {
      this.el.style.setProperty('--vkbd-drag-x', `${Math.round(this._dragOffset.x)}px`);
      this.el.style.setProperty('--vkbd-drag-y', `${Math.round(this._dragOffset.y)}px`);
    }

    _stopBackspaceRepeat() {
      if (this._bsHoldTimer) {
        clearTimeout(this._bsHoldTimer);
        this._bsHoldTimer = null;
      }
      if (this._bsRepeatTimer) {
        clearInterval(this._bsRepeatTimer);
        this._bsRepeatTimer = null;
      }
    }

    _handleDialogCancel(e) {
      if (this.isOpen) {
        e.preventDefault();
        this.close();
      }
    }

    _handleDialogClose() {
      if (this.isOpen) {
        this.close();
      }
    }

    _syncPreview() {
      // Keep cursor state fresh if user also types on physical keyboard
    }

    open(inputEl, triggerBtn) {
      if (!inputEl) return;

      // Clean up any previous target
      if (this.isOpen && this.targetInput !== inputEl) {
        this._detachTarget();
      }

      this.targetInput = inputEl;
      this.activeTriggerBtn = triggerBtn || document.querySelector(`.kbd-trigger-btn[data-kbd-target="${inputEl.id}"]`);

      // Smart default mode: cheat code defaults to EN (codes are ASCII/numbers), name remembers user's choice
      if (inputEl.id === 'cheat-code-input') {
        this.mode = 'en';
      } else {
        this.mode = this.lastNameMode || this._getDefaultChineseMode();
      }

      if (!this._scriptUserPinned) {
        this.script = this._getDefaultScript();
      }

      this.symbolMode = false;
      this.shiftState = 0;
      this.buffer = '';
      this.displayBuffer = '';
      this.candidates = [];
      this.page = 0;
      this._dragOffset = { x: 0, y: 0 };
      this._applyTransform();

      // Prevent mobile OS soft keyboard from colliding while our virtual keyboard is open
      this._savedInputMode = inputEl.getAttribute('inputmode');
      inputEl.setAttribute('inputmode', 'none');
      inputEl.addEventListener('input', this._onTargetInput);

      // Mount inside open <dialog> (top layer) if target lives inside one; otherwise inside #app
      const hostDialog = inputEl.closest('dialog[open]');
      if (hostDialog) {
        this._boundDialog = hostDialog;
        hostDialog.addEventListener('cancel', this._onDialogCancel);
        hostDialog.addEventListener('close', this._onDialogClose);
        hostDialog.appendChild(this.el);
        this.el.classList.add('vkbd--in-dialog');
      } else {
        this._boundDialog = null;
        // On portrait-locked mobile, mount on document.body so virtual keyboard stays upright portrait alongside the upright name card
        const mountParent = document.body.classList.contains('is-mobile-landscape-rot')
          ? document.body
          : (document.getElementById('app') || document.body);
        mountParent.appendChild(this.el);
        this.el.classList.remove('vkbd--in-dialog');
      }

      this.isOpen = true;
      this.el.hidden = false;
      document.body.classList.add('is-vkbd-open');
      if (this.activeTriggerBtn) {
        this.activeTriggerBtn.classList.add('is-active');
        this.activeTriggerBtn.setAttribute('aria-expanded', 'true');
      }

      this._renderAll();

      // Focus input so cursor/caret stays visible while typing with mouse
      try {
        inputEl.focus({ preventScroll: true });
        const len = inputEl.value.length;
        inputEl.setSelectionRange(len, len);
      } catch (_) {}
    }

    _detachTarget() {
      this._stopBackspaceRepeat();
      if (this.targetInput) {
        this.targetInput.removeEventListener('input', this._onTargetInput);
        if (this._savedInputMode === null) {
          this.targetInput.removeAttribute('inputmode');
        } else {
          this.targetInput.setAttribute('inputmode', this._savedInputMode);
        }
      }
      if (this.activeTriggerBtn) {
        this.activeTriggerBtn.classList.remove('is-active');
        this.activeTriggerBtn.setAttribute('aria-expanded', 'false');
      }
      if (this._boundDialog) {
        this._boundDialog.removeEventListener('cancel', this._onDialogCancel);
        this._boundDialog.removeEventListener('close', this._onDialogClose);
        this._boundDialog = null;
      }
      this.targetInput = null;
      this.activeTriggerBtn = null;
    }

    close() {
      if (!this.isOpen) return;
      this._detachTarget();
      this.isOpen = false;
      this.buffer = '';
      this.displayBuffer = '';
      this.candidates = [];
      this.page = 0;
      this.el.hidden = true;
      this.el.classList.remove('vkbd--in-dialog', 'is-dragging');
      document.body.classList.remove('is-vkbd-open');

      // Return keyboard DOM back to #app so it doesn't stay inside a closed <dialog>
      const app = document.getElementById('app') || document.body;
      if (this.el.parentNode !== app) {
        app.appendChild(this.el);
      }
    }

    setMode(mode) {
      if (!['quick', 'pinyin', 'cangjie', 'en'].includes(mode)) return;
      if (this.mode === mode && !this.symbolMode) return;
      this.mode = mode;
      if (this.targetInput?.id === 'player-name-input') {
        this.lastNameMode = mode;
      }
      this.symbolMode = false;
      this.shiftState = 0;
      this.buffer = '';
      this.displayBuffer = '';
      this.candidates = [];
      this.page = 0;
      this._renderAll();
    }

    _clearComposition() {
      this.buffer = '';
      this.displayBuffer = '';
      this.candidates = [];
      this.page = 0;
      this._renderCandidates();
      this._updateNumberRowCue();
    }

    _formatBufferDisplay() {
      if (!this.buffer) return '';
      if (this.mode === 'quick' || this.mode === 'cangjie') {
        let out = '';
        for (let i = 0; i < this.buffer.length; i++) {
          const ch = this.buffer[i];
          out += CANGJIE_RADICALS[ch] || ch.toUpperCase();
        }
        return out;
      }
      return this.displayBuffer || this.buffer;
    }

    _refreshCandidates(keepPage = false) {
      if (!this.buffer || !this._isChineseMode()) {
        this.candidates = [];
        this.displayBuffer = '';
        this.page = 0;
        this._renderCandidates();
        this._updateNumberRowCue();
        return;
      }

      if (this.mode === 'quick') {
        this.candidates = this.ime.queryQuick(this.buffer, this.script);
        this.displayBuffer = '';
      } else if (this.mode === 'cangjie') {
        this.candidates = this.ime.queryCangjie(this.buffer, this.script);
        this.displayBuffer = '';
      } else if (this.mode === 'pinyin') {
        const res = this.ime.queryPinyin(this.buffer, this.script);
        this.candidates = res.candidates;
        this.displayBuffer = res.displayBuffer;
      }

      const totalPages = Math.max(1, Math.ceil(this.candidates.length / PAGE_SIZE));
      if (!keepPage) {
        this.page = 0;
      } else if (this.page >= totalPages) {
        this.page = totalPages - 1;
      }

      this._renderCandidates();
      this._updateNumberRowCue();
    }

    _insertText(str) {
      const input = this.targetInput;
      if (!input || !str) return;

      const maxLen = input.maxLength > 0 ? input.maxLength : Infinity;
      const val = input.value || '';
      const start = typeof input.selectionStart === 'number' ? input.selectionStart : val.length;
      const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : val.length;

      const available = maxLen - (val.length - (end - start));
      if (available <= 0) return;

      const toInsert = str.slice(0, available);
      const nextVal = val.slice(0, start) + toInsert + val.slice(end);
      input.value = nextVal;

      const nextPos = start + toInsert.length;
      try {
        input.focus({ preventScroll: true });
        input.setSelectionRange(nextPos, nextPos);
      } catch (_) {}

      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    _deletePrevChar() {
      const input = this.targetInput;
      if (!input) return;

      const val = input.value || '';
      if (!val.length) return;

      const start = typeof input.selectionStart === 'number' ? input.selectionStart : val.length;
      const end = typeof input.selectionEnd === 'number' ? input.selectionEnd : val.length;

      let nextVal;
      let nextPos;
      if (end > start) {
        nextVal = val.slice(0, start) + val.slice(end);
        nextPos = start;
      } else if (start > 0) {
        // Handle surrogate pairs cleanly (e.g. emoji/rare CJK)
        const prevSlice = Array.from(val.slice(0, start));
        prevSlice.pop();
        const prefix = prevSlice.join('');
        nextVal = prefix + val.slice(end);
        nextPos = prefix.length;
      } else {
        return;
      }

      input.value = nextVal;
      try {
        input.focus({ preventScroll: true });
        input.setSelectionRange(nextPos, nextPos);
      } catch (_) {}

      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    _selectCandidate(index) {
      const cand = this.candidates[index];
      if (!cand) return;

      this._insertText(cand.text);

      if (this.mode === 'pinyin' && cand.consume && cand.consume < this.buffer.length) {
        this.buffer = this.buffer.slice(cand.consume);
        this._refreshCandidates(false);
      } else {
        this._clearComposition();
      }
    }

    _handleCharKey(ch) {
      if (this.mode === 'en') {
        const out = this.shiftState > 0 ? ch.toUpperCase() : ch.toLowerCase();
        this._insertText(out);
        if (this.shiftState === 1) {
          this.shiftState = 0;
          this._renderKeys();
        }
        return;
      }

      // Chinese IME modes
      if (this.mode === 'quick') {
        if (this.buffer === 'z') {
          this._clearComposition();
        }
        if (ch === 'z' && this.buffer.length === 0) {
          this.buffer = 'z';
          this._refreshCandidates(false);
          return;
        }
        // Quick takes at most 2 radicals; clicking a 3rd radical auto-commits #1 candidate & starts next char
        if (this.buffer.length >= 2) {
          if (this.candidates.length > 0) {
            this._insertText(this.candidates[0].text);
          }
          this.buffer = ch;
        } else {
          this.buffer += ch;
        }
        this._refreshCandidates(false);
        return;
      }

      if (this.mode === 'cangjie') {
        if (this.buffer === 'z') {
          this._clearComposition();
        }
        if (ch === 'z' && this.buffer.length === 0) {
          this.buffer = 'z';
          this._refreshCandidates(false);
          return;
        }
        if (this.buffer.length >= 5) {
          if (this.candidates.length > 0) {
            this._insertText(this.candidates[0].text);
            this.buffer = ch;
          } else {
            return;
          }
        } else {
          this.buffer += ch;
        }
        this._refreshCandidates(false);
        return;
      }

      if (this.mode === 'pinyin') {
        if (this.buffer.length >= 18) return;
        this.buffer += ch;
        this._refreshCandidates(false);
      }
    }

    _handleNumKey(digit) {
      // In Chinese modes while candidates are visible, 1-9 picks the corresponding candidate on current page!
      if (this._isChineseMode() && !this.symbolMode && this.candidates.length > 0 && digit >= '1' && digit <= '9') {
        const idx = this.page * PAGE_SIZE + (parseInt(digit, 10) - 1);
        if (idx < this.candidates.length) {
          this._selectCandidate(idx);
          return;
        }
      }

      if (this.mode === 'en' && this.shiftState > 0) {
        const pos = NUMBER_ROW.indexOf(digit);
        const sym = pos >= 0 ? SHIFT_NUMBER_ROW[pos] : digit;
        this._insertText(sym);
        if (this.shiftState === 1) {
          this.shiftState = 0;
          this._renderKeys();
        }
        return;
      }

      // If user clicks a digit while composing with no matching candidate slot, commit #1 first then insert digit
      if (this._isChineseMode() && this.buffer) {
        if (this.candidates.length > 0) {
          this._insertText(this.candidates[0].text);
        }
        this._clearComposition();
      }
      this._insertText(digit);
    }

    _handleBackspace() {
      if (this.buffer.length > 0) {
        this.buffer = this.buffer.slice(0, -1);
        this._refreshCandidates(false);
      } else {
        this._deletePrevChar();
      }
    }

    _handleShiftKey() {
      if (this.mode !== 'en') return;
      // 0 (off) -> 1 (shift 1 char) -> 2 (CAPS lock) -> 0 (off)
      this.shiftState = (this.shiftState + 1) % 3;
      this._renderKeys();
    }

    _handleSpaceKey() {
      if (this._isChineseMode() && this.buffer.length > 0) {
        if (this.candidates.length > 0) {
          this._selectCandidate(this.page * PAGE_SIZE);
        } else {
          this._clearComposition();
        }
        return;
      }
      this._insertText(' ');
    }

    _handleClearAll() {
      if (this.buffer.length > 0) {
        this._clearComposition();
        return;
      }
      if (!this.targetInput) return;
      this.targetInput.value = '';
      this.targetInput.dispatchEvent(new Event('input', { bubbles: true }));
      try {
        this.targetInput.focus({ preventScroll: true });
      } catch (_) {}
    }

    _handleEnterKey() {
      // If composing: in Pinyin commit raw letters (standard IME behavior), in Cangjie/Quick commit #1 candidate
      if (this._isChineseMode() && this.buffer.length > 0) {
        if (this.mode === 'pinyin') {
          this._insertText(this.buffer);
          this._clearComposition();
        } else if (this.candidates.length > 0) {
          this._selectCandidate(0);
        } else {
          this._clearComposition();
        }
        return;
      }

      const targetId = this.targetInput?.id;
      this.close();
      if (targetId === 'cheat-code-input') {
        document.getElementById('cheat-confirm-btn')?.click();
      }
    }

    _renderAll() {
      this._renderHeader();
      this._renderCandidates();
      this._renderKeys();
      this._updateNumberRowCue();
    }

    _renderHeader() {
      const modeLabels = {
        quick: this._t('vkbdModeQuick', '速成'),
        pinyin: this._t('vkbdModePinyin', '拼音'),
        cangjie: this._t('vkbdModeCangjie', '倉頡'),
        en: this._t('vkbdModeEn', 'EN'),
      };

      this.tabsEl.querySelectorAll('.vkbd__tab').forEach((tab) => {
        const m = tab.getAttribute('data-mode');
        tab.textContent = modeLabels[m] || m;
        const active = m === this.mode;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      const showScript = this._isChineseMode();
      this.scriptBtn.hidden = !showScript;
      this.scriptBtn.textContent = this.script === 'sc' ? '簡' : '繁';
      this.scriptBtn.classList.toggle('is-sc', this.script === 'sc');

      const closeLabel = this._t('vkbdClose', '收起鍵盤');
      this.closeBtn.setAttribute('aria-label', closeLabel);
      this.closeBtn.setAttribute('title', closeLabel);
      this.el.setAttribute('aria-label', this._t('vkbdTitle', '螢幕鍵盤'));
    }

    _renderCandidates() {
      const hasBuffer = this._isChineseMode() && this.buffer.length > 0;
      this.compEl.hidden = !hasBuffer;
      if (hasBuffer) {
        this.compTextEl.textContent = this._formatBufferDisplay();
      }

      this.candidatesEl.innerHTML = '';

      if (this.symbolMode) {
        this.pagerEl.hidden = true;
        const hint = document.createElement('span');
        hint.className = 'vkbd__hint';
        hint.textContent = this._t('vkbdHintSym', '點選符號直接輸入');
        this.candidatesEl.appendChild(hint);
        return;
      }

      if (!hasBuffer) {
        this.pagerEl.hidden = true;
        const hint = document.createElement('span');
        hint.className = 'vkbd__hint';
        const hintKey = {
          quick: ['vkbdHintQuick', '點選字根（首尾兩碼）選字'],
          cangjie: ['vkbdHintCangjie', '點選倉頡字根（最多5碼）選字'],
          pinyin: ['vkbdHintPinyin', '點選拼音字母輸入中文'],
          en: ['vkbdHintEn', '點選按鍵輸入英文或數字'],
        }[this.mode];
        hint.textContent = this._t(hintKey[0], hintKey[1]);
        this.candidatesEl.appendChild(hint);
        return;
      }

      if (this.candidates.length === 0) {
        this.pagerEl.hidden = true;
        const empty = document.createElement('span');
        empty.className = 'vkbd__hint vkbd__hint--empty';
        empty.textContent = this._t('vkbdNoMatch', '無符合候選字');
        this.candidatesEl.appendChild(empty);
        return;
      }

      const start = this.page * PAGE_SIZE;
      const end = Math.min(this.candidates.length, start + PAGE_SIZE);
      const frag = document.createDocumentFragment();

      for (let i = start; i < end; i++) {
        const cand = this.candidates[i];
        const slot = i - start + 1;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vkbd__cand' + (cand.exact ? ' is-exact' : '') + (slot === 1 ? ' is-first' : '');
        btn.setAttribute('data-cand-index', String(i));
        btn.innerHTML = `<span class="vkbd__cand-num">${slot}</span><span class="vkbd__cand-txt"></span>`;
        btn.querySelector('.vkbd__cand-txt').textContent = cand.text;
        frag.appendChild(btn);
      }

      this.candidatesEl.appendChild(frag);

      const totalPages = Math.max(1, Math.ceil(this.candidates.length / PAGE_SIZE));
      this.pagerEl.hidden = totalPages <= 1;
      if (totalPages > 1) {
        this.pageInfoEl.textContent = `${this.page + 1}/${totalPages}`;
        this.prevPageBtn.disabled = this.page <= 0;
        this.nextPageBtn.disabled = this.page + 1 >= totalPages;
      }
    }

    _updateNumberRowCue() {
      const isPickMode = this._isChineseMode() && !this.symbolMode && this.candidates.length > 0;
      const countOnPage = Math.min(PAGE_SIZE, Math.max(0, this.candidates.length - this.page * PAGE_SIZE));
      this.keysEl.querySelectorAll('.vkbd__key--num').forEach((btn) => {
        const d = btn.getAttribute('data-val');
        const num = parseInt(d, 10);
        const activePick = isPickMode && num >= 1 && num <= countOnPage;
        btn.classList.toggle('is-cand-pick', activePick);
      });
    }

    _renderKeys() {
      const isRadicalMode = this.mode === 'quick' || this.mode === 'cangjie';
      const isEn = this.mode === 'en';
      const isUpper = isEn && this.shiftState > 0;

      const frag = document.createDocumentFragment();

      // Row 0: Numbers (1-0)
      const row0 = document.createElement('div');
      row0.className = 'vkbd__row vkbd__row--nums';
      for (let i = 0; i < NUMBER_ROW.length; i++) {
        const d = NUMBER_ROW[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vkbd__key vkbd__key--num';
        btn.setAttribute('data-action', 'num');
        btn.setAttribute('data-val', d);
        btn.textContent = isUpper ? SHIFT_NUMBER_ROW[i] : d;
        row0.appendChild(btn);
      }
      frag.appendChild(row0);

      if (this.symbolMode) {
        const symRows = isEn ? EN_SYMBOL_ROWS : ZH_SYMBOL_ROWS;
        for (let r = 0; r < symRows.length; r++) {
          const rowEl = document.createElement('div');
          rowEl.className = 'vkbd__row';
          for (let c = 0; c < symRows[r].length; c++) {
            const sym = symRows[r][c];
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'vkbd__key vkbd__key--sym';
            btn.setAttribute('data-action', 'symbol');
            btn.setAttribute('data-val', sym);
            btn.textContent = sym;
            rowEl.appendChild(btn);
          }
          if (r === symRows.length - 1) {
            rowEl.appendChild(this._makeBackspaceBtn());
          }
          frag.appendChild(rowEl);
        }
      } else {
        // Row 1: Q - P
        const row1 = document.createElement('div');
        row1.className = 'vkbd__row';
        QWERTY_ROWS[0].forEach((ch) => row1.appendChild(this._makeLetterBtn(ch, isRadicalMode, isUpper)));
        frag.appendChild(row1);

        // Row 2: A - L
        const row2 = document.createElement('div');
        row2.className = 'vkbd__row vkbd__row--mid';
        QWERTY_ROWS[1].forEach((ch) => row2.appendChild(this._makeLetterBtn(ch, isRadicalMode, isUpper)));
        frag.appendChild(row2);

        // Row 3: [Shift/Sym] + Z - M + [Backspace]
        const row3 = document.createElement('div');
        row3.className = 'vkbd__row vkbd__row--low';

        if (isEn) {
          const shiftBtn = document.createElement('button');
          shiftBtn.type = 'button';
          shiftBtn.className =
            'vkbd__key vkbd__key--fn vkbd__key--shift' +
            (this.shiftState === 1 ? ' is-shift' : '') +
            (this.shiftState === 2 ? ' is-caps' : '');
          shiftBtn.setAttribute('data-action', 'shift');
          shiftBtn.setAttribute('aria-label', this.shiftState === 2 ? 'Caps Lock' : 'Shift');
          shiftBtn.textContent = this.shiftState === 2 ? '⇪' : '⇧';
          row3.appendChild(shiftBtn);
        } else {
          const symQuickBtn = document.createElement('button');
          symQuickBtn.type = 'button';
          symQuickBtn.className = 'vkbd__key vkbd__key--fn vkbd__key--wide';
          symQuickBtn.setAttribute('data-action', 'sym-toggle');
          symQuickBtn.textContent = this._t('vkbdSym', '符號');
          row3.appendChild(symQuickBtn);
        }

        QWERTY_ROWS[2].forEach((ch) => row3.appendChild(this._makeLetterBtn(ch, isRadicalMode, isUpper)));
        row3.appendChild(this._makeBackspaceBtn());
        frag.appendChild(row3);
      }

      // Row 4: Bottom Action Row ([符號/ABC] [清除] [Space] [完成/↵])
      const row4 = document.createElement('div');
      row4.className = 'vkbd__row vkbd__row--bottom';

      const symBtn = document.createElement('button');
      symBtn.type = 'button';
      symBtn.className = 'vkbd__key vkbd__key--fn vkbd__key--sym-toggle' + (this.symbolMode ? ' is-active' : '');
      symBtn.setAttribute('data-action', 'sym-toggle');
      symBtn.textContent = this.symbolMode ? (isEn ? 'ABC' : '返回') : this._t('vkbdSym', '符號');
      row4.appendChild(symBtn);

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'vkbd__key vkbd__key--fn vkbd__key--clear';
      clearBtn.setAttribute('data-action', 'clear');
      clearBtn.textContent = this._t('vkbdClear', '清除');
      row4.appendChild(clearBtn);

      const spaceBtn = document.createElement('button');
      spaceBtn.type = 'button';
      spaceBtn.className = 'vkbd__key vkbd__key--space';
      spaceBtn.setAttribute('data-action', 'space');
      spaceBtn.textContent = this._t('vkbdSpace', '空白');
      row4.appendChild(spaceBtn);

      const enterBtn = document.createElement('button');
      enterBtn.type = 'button';
      enterBtn.className = 'vkbd__key vkbd__key--enter';
      enterBtn.setAttribute('data-action', 'enter');
      enterBtn.textContent = `${this._t('vkbdDone', '完成')} ↵`;
      row4.appendChild(enterBtn);

      frag.appendChild(row4);

      this.keysEl.innerHTML = '';
      this.keysEl.appendChild(frag);
    }

    _makeLetterBtn(ch, isRadicalMode, isUpper) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vkbd__key' + (isRadicalMode ? ' vkbd__key--radical' : '');
      btn.setAttribute('data-action', 'char');
      btn.setAttribute('data-val', ch);

      if (isRadicalMode) {
        const radical = CANGJIE_RADICALS[ch] || ch.toUpperCase();
        btn.innerHTML = `<span class="vkbd__key-sub">${ch.toUpperCase()}</span><span class="vkbd__key-main">${radical}</span>`;
      } else if (this.mode === 'pinyin' && ch === 'v') {
        btn.innerHTML = `<span class="vkbd__key-sub">ü</span><span class="vkbd__key-main">v</span>`;
      } else {
        btn.textContent = isUpper ? ch.toUpperCase() : ch;
      }
      return btn;
    }

    _makeBackspaceBtn() {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vkbd__key vkbd__key--fn vkbd__key--bs';
      btn.setAttribute('data-action', 'backspace');
      btn.setAttribute('aria-label', 'Backspace');
      btn.textContent = '⌫';
      return btn;
    }
  }

  function initVirtualKeyboard() {
    if (window.virtualKeyboard) return;
    window.virtualKeyboard = new VirtualKeyboard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVirtualKeyboard);
  } else {
    initVirtualKeyboard();
  }
})();
