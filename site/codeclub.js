// CODE CLUB // MLRIT — CC-OS single-page site
// All text, numbers, people and events on the page come from the DATA object below.
// Swap placeholder values here to publish real club data. No other file needs to change.
(function () {
  'use strict';

  var DATA = {
    club: {
      name: 'Code Club',
      email: 'codeclub@mlrit.ac.in',
      room: 'CC-LAB-01',
      nextLaunch: { date: '2027-03-06T09:00:00+05:30', label: '06 MAR 2027' },
      warmOf: 28
    },
    statusMessages: [
      'CODE CLUB // MLRIT',
      'WHERE CURIOSITY COMPILES',
      'OPEN LAB // WED 5:30 PM',
      'KERNEL RUSH // MAR 2027',
      'CC-LAB-01 // HYDERABAD'
    ],
    tiles: {
      logo: '/assets/code-logo.png',
      message: 'CODE'
    },
    quotes: [
      { text: 'Talk is cheap. Show me the code.', by: 'Linus Torvalds' },
      { text: 'Simplicity is prerequisite for reliability.', by: 'Edsger W. Dijkstra' },
      { text: 'The best way to predict the future is to invent it.', by: 'Alan Kay' },
      { text: 'First, solve the problem. Then, write the code.', by: 'John Johnson' },
      { text: 'Make it work, make it right, make it fast.', by: 'Kent Beck' },
      { text: 'Imagination is more important than knowledge.', by: 'Albert Einstein' },
      { text: 'Programs must be written for people to read.', by: 'Harold Abelson' },
      { text: 'Premature optimization is the root of all evil.', by: 'Donald Knuth' }
    ],
    matrix: {
      seed: 20260306,
      message: 'LEARN TO CODE. BUILD REAL THINGS.',
      weeks: 53,
      months: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
      days: ['Mon', 'Wed', 'Fri'],
      legend: ['Less', 'More']
    },
    heroLines: [
      'init cc-os --track build_fast',
      'git clone curiosity && make reality',
      'open lab: wed + fri // 5:30 pm // cc-lab-01',
      'hackathons, contests, open source, peer sessions'
    ],
    notices: [
      { date: '04 JAN', isNew: true, html: '<b>KERNEL RUSH</b> registrations open next week. 36 hours, teams of 4.' },
      { date: '18 DEC', html: '<b>OPEN LAB</b> resumes Wed 7 Jan. Bring a laptop and a half-built idea.' },
      { date: '02 DEC', html: 'Recruiting <b>2 first-year reps</b>. One open seat on the team.' }
    ],
    ribbon: ['Python', 'C++', 'JavaScript', 'React', 'Node.js', 'Git & GitHub', 'Linux', 'Flutter', 'Docker', 'SQL', 'Arduino', 'Figma', 'PyTorch', 'Three.js'],
    stats: [
      { num: 450, suffix: '+', label: 'Members in the lab' },
      { num: 28, suffix: '+', label: 'Events run' },
      { num: 60, suffix: '+', label: 'Projects shipped' },
      { num: 4, suffix: '', label: 'Build tracks' }
    ],
    domains: [
      {
        num: '01', code: 'BUILD_FAST', title: 'Hackathons',
        desc: 'Team up, pick a problem and ship a demo before the clock runs out. Practice runs before every big hack.',
        tags: ['36H HACKS', 'TEAM LAB', 'DEMO NIGHT'],
        led: 'TRACK 01 // BUILD_FAST'
      },
      {
        num: '02', code: 'SOLVE_SHARP', title: 'Coding Contests',
        desc: 'Weekly algorithm drills, contest ladders and mock rounds for ICPC and placements. Speed with clean logic.',
        tags: ['DSA DRILLS', 'ICPC TRAINING', 'MOCK ROUNDS'],
        led: 'TRACK 02 // SOLVE_SHARP'
      },
      {
        num: '03', code: 'SHIP_REAL', title: 'Projects & Open Source',
        desc: 'Build tools that other students use. Learn Git flow, code review and how to keep a project alive.',
        tags: ['OPEN SOURCE', 'CODE REVIEW', 'SHOWCASE'],
        led: 'TRACK 03 // SHIP_REAL'
      },
      {
        num: '04', code: 'PASS_ON', title: 'Peer Tech Sessions',
        desc: 'Seniors teach what they wish they knew earlier. One session a week, one topic, zero slides from YouTube.',
        tags: ['PEER TEACHING', 'HANDS-ON', 'WEEKLY'],
        led: 'TRACK 04 // PASS_ON'
      }
    ],
    events: [
      {
        day: '06', mon: 'MAR 2027', title: 'KERNEL RUSH // 36H HACKATHON',
        desc: 'Flagship overnight hack. Teams of four get a theme at 9 AM, mentors through the night, demos at 9 PM next day.',
        tags: ['36 HOURS', 'TEAMS OF 4', 'PRIZES'],
        type: 'FLAGSHIP', archived: false, status: 'REGISTRATIONS SOON', venue: 'MAIN AUDITORIUM // 9 AM'
      },
      {
        day: '21', mon: 'FEB 2027', title: 'BITCRAFT // CP SPRINT',
        desc: 'Two-hour individual contest on greedy and graph problems. Rated on the club ladder.',
        tags: ['2 HOURS', 'SOLO', 'LADDER'],
        type: 'CONTEST', archived: false, status: 'OPEN TO JOIN', venue: 'CC-LAB-01 // 5:30 PM'
      },
      {
        day: '31', mon: 'JAN 2027', title: 'SHADER & THREE.JS LAB',
        desc: 'Hands-on session: write your first fragment shader and render it in the browser. Bring a laptop.',
        tags: ['WORKSHOP', 'GRAPHICS', 'WEB'],
        type: 'WORKSHOP', archived: false, status: 'SEATS LIMITED', venue: 'CC-LAB-01 // 5:30 PM'
      },
      {
        day: '22', mon: 'NOV 2026', title: 'ALGO ARENA // DSA CONTEST',
        desc: 'Open contest across all years. 6 problems, 90 minutes, live scoreboard on the lab TV.',
        tags: ['CONTEST', 'ALL YEARS'],
        type: 'CONTEST', archived: true, status: 'ARCHIVED', venue: 'CC-LAB-01'
      },
      {
        day: '18', mon: 'OCT 2026', title: 'CC SUMMIT // DEMO DAY',
        desc: 'Semester showcase. Twelve teams presented working builds to the whole club and two industry guests.',
        tags: ['SHOWCASE', '12 DEMOS'],
        type: 'SUMMIT', archived: true, status: 'ARCHIVED', venue: 'SEMINAR HALL'
      },
      {
        day: '27', mon: 'SEP 2026', title: 'OPEN SOURCE NIGHT',
        desc: 'First pull requests: fork, branch, commit, review. Every attendee opened one real PR that night.',
        tags: ['WORKSHOP', 'GIT'],
        type: 'WORKSHOP', archived: true, status: 'ARCHIVED', venue: 'CC-LAB-01'
      },
      {
        day: '09', mon: 'AUG 2026', title: 'WEB WORKS // HTML-CSS-JS LAB',
        desc: 'Build and deploy a one-page site in three hours. No frameworks, no build tools.',
        tags: ['WORKSHOP', 'WEB'],
        type: 'WORKSHOP', archived: true, status: 'ARCHIVED', venue: 'CC-LAB-01'
      },
      {
        day: '14', mon: 'MAR 2026', title: 'INNOFEST // 24H HACK',
        desc: 'First overnight hack run by the club. Nine teams, four finished demos, two kept going.',
        tags: ['HACKATHON', '24 HOURS'],
        type: 'FLAGSHIP', archived: true, status: 'ARCHIVED', venue: 'INNOVATION BLOCK'
      }
    ],
    team: [
      { no: '01', tag: 'PRESIDENT', name: 'Ananya Reddy', role: 'Runs the lab and the flagship hacks.', domain: 'BUILD_FAST' },
      { no: '02', tag: 'VICE PRESIDENT', name: 'Rohan Varma', role: 'Owns the calendar, liasons with faculty.', domain: 'SHIP_REAL' },
      { no: '03', tag: 'TECH LEAD', name: 'Arjun Nair', role: 'Contest ladders, problem sets, judging.', domain: 'SOLVE_SHARP' },
      { no: '04', tag: 'DESIGN & WEB', name: 'Saanvi Iyer', role: 'Club site, brand and event identity.', domain: 'SHIP_REAL' },
      { no: '05', tag: 'SESSIONS LEAD', name: 'Meera Joshi', role: 'Books peer sessions and workshop kits.', domain: 'PASS_ON' },
      { no: '06', tag: 'OPS & SPONSORS', name: 'Karthik Rao', role: 'Venue, budget, partners and prizes.', domain: 'BUILD_FAST' }
    ],
    openSeat: {
      tag: 'SEAT 07', title: 'FIRST-YEAR REP', role: 'Two semesters on the team. Bring first-year ideas to the team and take session notes.', cta: 'APPLY VIA CONTACT →'
    },
    captures: [
      {
        cls: 'gal--a', kind: 'log', title: 'KERNEL RUSH // BUILD LOG', sub: 'Last 36 hours before the demo. Two of nine teams still pushing commits at 04:00.', code: 'LOG-036',
        data: [
          ['18:02', 'repo created: team <em>null_pointer</em>'],
          ['23:40', '<em>auth</em> broken, rollback to <b>v0.4</b>'],
          ['02:15', 'first green build on the lab box'],
          ['04:00', 'docker compose up, <b>demo works</b>'],
          ['09:00', 'final push, 3 commits, 0 sleeps']
        ]
      },
      {
        cls: 'gal--b', kind: 'heat', title: 'OPEN LAB // ATTENDANCE', sub: 'Turns up per week, last 14 weeks. Wednesday is the loud night.', code: 'HEAT-14',
        data: [0.25, 0.5, 0.35, 0.7, 0.8, 0.55, 0.9, 1, 0.85, 0.6, 0.75, 0.95, 0.9, 1]
      },
      {
        cls: 'gal--c', kind: 'bars', title: 'CONTEST // CLUB LADDER', sub: 'Average problem solves per round, rounds 1 to 8.', code: 'LADDER-08',
        data: [[0.35, 'R1'], [0.48, 'R2'], [0.5, 'R3'], [0.66, 'R4'], [0.72, 'R5'], [0.8, 'R6'], [0.86, 'R7'], [1, 'R8']]
      },
      {
        cls: 'gal--d', kind: 'table', title: 'DEMO DAY // SCOREBOARD', sub: 'CC Summit judges’ points, out of 50.', code: 'SCORE-12',
        data: [
          ['01', 'pathfinder', '48'],
          ['02', 'lab_queue', '45'],
          ['03', 'mess_menu', '44'],
          ['04', 'attend_bot', '41'],
          ['05', 'print_pool', '39']
        ]
      },
      {
        cls: 'gal--e', kind: 'log', title: 'PR NIGHT // MERGED', sub: 'Five first pull requests merged before the lab closed.', code: 'PR-005',
        data: [
          ['19:12', '<b>#212</b> fix typo in readme'],
          ['19:40', '<b>#213</b> add dark mode toggle'],
          ['20:05', '<b>#214</b> sort events by date'],
          ['20:31', '<b>#215</b> new favicon set'],
          ['20:58', '<b>#216</b> lab wifi script']
        ]
      }
    ],
    socials: [
      { label: 'GitHub', handle: '@codeclub-mlrit', url: 'https://github.com/' },
      { label: 'Instagram', handle: '@codeclub.mlrit', url: 'https://www.instagram.com/' },
      { label: 'LinkedIn', handle: 'Code Club MLRIT', url: 'https://www.linkedin.com/' },
      { label: 'Discord', handle: 'cc-mlrit lab', url: 'https://discord.com/' }
    ],
    terminalIntro: [
      { cls: 't-dim', text: 'CC-OS 1.0 // visitor shell' },
      { cls: 't-green', text: 'CODE CLUB // MLRIT — CC-LAB-01' },
      { cls: '', text: 'Type a command, or start with one of these:' },
      { cls: '', text: '  help      list every command' },
      { cls: '', text: '  domains   the four build tracks' },
      { cls: '', text: '  events    upcoming and past events' },
      { cls: '', text: '  join      how to join the club' }
    ]
  };

  // ---------- helpers ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { /* storage blocked */ }
    return null;
  }
  function session(key, val) {
    try {
      if (val === undefined) return sessionStorage.getItem(key);
      sessionStorage.setItem(key, val);
    } catch (e) { /* storage blocked */ }
    return null;
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { legacyCopy(text); });
    }
    legacyCopy(text);
    return Promise.resolve();
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }
  function safeUrl(u) { return /^https?:\/\//i.test(String(u)) ? u : '#'; }

  // ---------- sound (WebAudio blips, off by default on failure) ----------
  var sfx = (function () {
    var ctx = null, on = store('cc_sfx') !== 'off';
    function ac() {
      if (ctx) return ctx;
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { ctx = new C(); } catch (e) { ctx = null; }
      return ctx;
    }
    function blip(freq, dur, type, vol) {
      if (!on) return;
      var c = ac(); if (!c) return;
      if (c.state === 'suspended') c.resume();
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || 'square'; o.frequency.value = freq;
      g.gain.value = vol || 0.03;
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      o.connect(g); g.connect(c.destination);
      o.start(); o.stop(c.currentTime + dur);
    }
    return {
      click: function () { blip(620, 0.05, 'square', 0.025); },
      tick: function () { blip(880, 0.03, 'square', 0.015); },
      ok: function () { blip(520, 0.07, 'triangle', 0.04); setTimeout(function () { blip(780, 0.1, 'triangle', 0.04); }, 80); },
      nope: function () { blip(180, 0.12, 'sawtooth', 0.03); },
      setEnabled: function (v) { on = !!v; store('cc_sfx', on ? 'on' : 'off'); },
      isEnabled: function () { return on; }
    };
  })();

  // ---------- LED dot-matrix engine (Verdiqt board) ----------
  var FONT = {
    'A': '01110,10001,10001,11111,10001,10001,10001',
    'B': '11110,10001,10001,11110,10001,10001,11110',
    'C': '01110,10001,10000,10000,10000,10001,01110',
    'D': '11110,10001,10001,10001,10001,10001,11110',
    'E': '11111,10000,10000,11110,10000,10000,11111',
    'F': '11111,10000,10000,11110,10000,10000,10000',
    'G': '01110,10001,10000,10111,10001,10001,01111',
    'H': '10001,10001,10001,11111,10001,10001,10001',
    'I': '11111,00100,00100,00100,00100,00100,11111',
    'J': '00111,00010,00010,00010,00010,10010,01100',
    'K': '10001,10010,10100,11000,10100,10010,10001',
    'L': '10000,10000,10000,10000,10000,10000,11111',
    'M': '10001,11011,10101,10101,10001,10001,10001',
    'N': '10001,11001,10101,10011,10001,10001,10001',
    'O': '01110,10001,10001,10001,10001,10001,01110',
    'P': '11110,10001,10001,11110,10000,10000,10000',
    'Q': '01110,10001,10001,10001,10101,10010,01101',
    'R': '11110,10001,10001,11110,10100,10010,10001',
    'S': '01111,10000,10000,01110,00001,00001,11110',
    'T': '11111,00100,00100,00100,00100,00100,00100',
    'U': '10001,10001,10001,10001,10001,10001,01110',
    'V': '10001,10001,10001,10001,10001,01010,00100',
    'W': '10001,10001,10001,10101,10101,10101,01010',
    'X': '10001,10001,01010,00100,01010,10001,10001',
    'Y': '10001,10001,01010,00100,00100,00100,00100',
    'Z': '11111,00001,00010,00100,01000,10000,11111',
    '0': '01110,10001,10011,10101,11001,10001,01110',
    '1': '00100,01100,00100,00100,00100,00100,01110',
    '2': '01110,10001,00001,00010,00100,01000,11111',
    '3': '11110,00001,00001,01110,00001,00001,11110',
    '4': '00010,00110,01010,10010,11111,00010,00010',
    '5': '11111,10000,11110,00001,00001,10001,01110',
    '6': '00110,01000,10000,11110,10001,10001,01110',
    '7': '11111,00001,00010,00100,01000,01000,01000',
    '8': '01110,10001,10001,01110,10001,10001,01110',
    '9': '01110,10001,10001,01111,00001,00010,01100',
    ' ': '00000,00000,00000,00000,00000,00000,00000',
    '/': '00001,00001,00010,00100,01000,10000,10000',
    '-': '00000,00000,00000,11111,00000,00000,00000',
    '&': '01100,10010,10100,01000,10101,10010,01101',
    ':': '00000,00100,00000,00000,00100,00000,00000',
    '.': '00000,00000,00000,00000,00000,00110,00110',
    '+': '00000,00100,00100,11111,00100,00100,00000',
    '!': '00100,00100,00100,00100,00100,00000,00100',
    '?': '01110,10001,00001,00010,00100,00000,00100',
    '#': '01010,01010,11111,01010,11111,01010,01010',
    '>': '01000,00100,00010,00001,00010,00100,01000'
  };

  function textColumns(str) {
    var cols = []; // one array of 7 bits per text column
    String(str).toUpperCase().split('').forEach(function (ch) {
      var g = (FONT[ch] || FONT[' ']).split(',');
      for (var x = 0; x < 5; x++) {
        var col = [];
        for (var y = 0; y < 7; y++) col.push(g[y].charAt(x) === '1' ? 1 : 0);
        cols.push(col);
      }
      cols.push([0, 0, 0, 0, 0, 0, 0]);
    });
    return cols;
  }

  function LedBoard(canvas, cols, rows) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cols = cols;
    this.rows = rows;
    this.dot = 8;
    this.canvas.width = cols * this.dot;
    this.canvas.height = rows * this.dot;
    this.messages = [];
    this.staticText = null;
    this.stream = [];
    this.offset = 0;
    this.timer = null;
    this.visible = true;
  }
  LedBoard.prototype.buildStream = function () {
    var stream = [], gap = 7;
    this.messages.forEach(function (m) {
      var c = textColumns(m);
      for (var i = 0; i < c.length; i++) stream.push(c[i]);
      for (var g = 0; g < gap; g++) stream.push(null);
    });
    this.stream = stream;
    this.offset = 0;
  };
  LedBoard.prototype.setMessages = function (msgs) {
    this.messages = msgs.slice();
    this.staticText = null;
    this.buildStream();
    this.draw();
    this.start();
  };
  LedBoard.prototype.setStatic = function (text) {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    this.staticText = text;
    this.draw();
  };
  LedBoard.prototype.start = function () {
    var self = this;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (!this.stream.length) { this.draw(); return; }
    if (reducedMotion()) {
      // no scrolling: hold the first message centred so it stays readable
      this.staticText = this.messages[0] || '';
      this._staticFor = null;
      this.draw();
      return;
    }
    this.timer = setInterval(function () { self.tick(); }, 70);
  };
  LedBoard.prototype.tick = function () {
    if (!this.visible || document.hidden || this.staticText !== null) return;
    this.offset = (this.offset + 1) % Math.max(1, this.stream.length);
    this.draw();
  };
  LedBoard.prototype.lit = function (c, r) {
    if (this.staticText !== null) {
      if (!this._staticCols || this._staticFor !== this.staticText) {
        this._staticCols = textColumns(this.staticText);
        this._staticFor = this.staticText;
      }
      var cols = this._staticCols;
      var start = Math.floor((this.cols - cols.length) / 2);
      var idx = c - start;
      if (idx < 0 || idx >= cols.length) return 0;
      if (r < 1 || r > 7) return 0;
      return cols[idx][r - 1];
    }
    var col = this.stream[(this.offset + c) % this.stream.length];
    if (!col) return 0;
    if (r < 1 || r > 7) return 0;
    return col[r - 1];
  };
  LedBoard.prototype.draw = function () {
    var ctx = this.ctx, d = this.dot, cols = this.cols, rows = this.rows;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (var c = 0; c < cols; c++) {
      for (var r = 0; r < rows; r++) {
        var on = this.lit(c, r);
        ctx.beginPath();
        ctx.arc(c * d + d / 2, r * d + d / 2, d * 0.33, 0, Math.PI * 2);
        if (on) {
          ctx.fillStyle = '#8dff42';
          ctx.shadowColor = '#66ff00';
          ctx.shadowBlur = 5;
        } else {
          ctx.fillStyle = 'rgba(102, 255, 0, 0.09)';
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
    }
    ctx.shadowBlur = 0;
  };

  // ---------- renderers ----------
  function renderNotices() {
    var list = $('#notice-list');
    if (!list) return;
    list.innerHTML = DATA.notices.map(function (n) {
      return '<li class="notice__item"><span class="notice__date">' + esc(n.date) + '</span>' +
        '<span class="notice__txt">' + n.html + (n.isNew ? '<span class="notice__new">NEW</span>' : '') + '</span></li>';
    }).join('');
    var c = $('#notice-count');
    if (c) c.textContent = '[ ' + pad(DATA.notices.length, 2) + ' ]';
  }

  function renderRibbon() {
    var track = $('#ribbon-track');
    if (!track) return;
    var row = DATA.ribbon.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    track.innerHTML = row + row; // duplicated for a seamless loop
  }

  function renderReadout() {
    var box = $('#readout');
    if (!box) return;
    box.innerHTML = DATA.stats.map(function (s) {
      return '<div class="readout__cell"><span class="readout__num" data-count="' + s.num + '" data-suffix="' + esc(s.suffix || '') + '" data-pad="' + (s.pad || 0) + '">' +
        esc(fmtStat(s.num, s)) + '</span><span class="readout__lbl">' + esc(s.label) + '</span></div>';
    }).join('');
  }
  function fmtStat(n, s) {
    var t = String(n);
    if (s.pad) t = pad(t, s.pad);
    return t + (s.suffix || '');
  }

  function renderDomains() {
    var grid = $('#domains-grid');
    if (!grid) return;
    grid.innerHTML = DATA.domains.map(function (d, i) {
      return '<button class="domain" type="button" data-track="' + i + '" aria-label="Pick track ' + esc(d.num) + ' ' + esc(d.title) + '">' +
        '<span class="domain__top"><span class="domain__num">' + esc(d.num) + ' / 04</span><span class="domain__code">' + esc(d.code) + '</span></span>' +
        '<span class="domain__title">' + esc(d.title) + '</span>' +
        '<span class="domain__desc">' + esc(d.desc) + '</span>' +
        '<span class="domain__tags">' + d.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span>' +
        '<span class="domain__pick"><span>PICK THIS TRACK</span><span aria-hidden="true">→</span></span>' +
        '</button>';
    }).join('');
  }

  function renderSocials() {
    var box = $('#socials');
    if (box) {
      box.innerHTML = DATA.socials.map(function (s) {
        return '<a class="social" href="' + esc(safeUrl(s.url)) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="social__l">' + esc(s.label) + '</span>' +
          '<span class="social__h2">' + esc(s.handle) + '</span>' +
          '<span class="social__arr" aria-hidden="true">↗</span></a>';
      }).join('');
    }
    var foot = $('#foot-socials');
    if (foot) {
      foot.innerHTML = DATA.socials.map(function (s) {
        return '<a href="' + esc(safeUrl(s.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + ' ↗</a>';
      }).join('');
    }
  }

  // events + filter tabs
  var EV_TABS = [
    { id: 'all', label: 'ALL', test: function () { return true; } },
    { id: 'upcoming', label: 'UPCOMING', test: function (e) { return !e.archived; } },
    { id: 'flagship', label: 'FLAGSHIP', test: function (e) { return e.type === 'FLAGSHIP'; } },
    { id: 'workshops', label: 'WORKSHOPS', test: function (e) { return e.type === 'WORKSHOP'; } },
    { id: 'archive', label: 'ARCHIVE', test: function (e) { return e.archived; } }
  ];
  var evFilter = 'all';

  function renderTabs() {
    var tabs = $('#ev-tabs');
    if (!tabs) return;
    tabs.innerHTML = EV_TABS.map(function (t) {
      var n = DATA.events.filter(t.test).length;
      return '<button class="tab" type="button" role="tab" data-filter="' + t.id + '" aria-selected="' + (t.id === evFilter ? 'true' : 'false') + '">' +
        esc(t.label) + '<span class="tab__n">' + pad(n, 2) + '</span></button>';
    }).join('');
  }

  function renderEvents() {
    var list = $('#ev-list'), empty = $('#ev-empty');
    if (!list) return;
    var tab = EV_TABS.filter(function (t) { return t.id === evFilter; })[0] || EV_TABS[0];
    var rows = DATA.events.filter(tab.test);
    list.innerHTML = rows.map(function (e, i) {
      var stampCls = e.archived ? 'stamp stamp--arch' : (e.status.indexOf('SOON') > -1 || e.status.indexOf('LIMITED') > -1 ? 'stamp stamp--fill' : 'stamp');
      return '<article class="ev' + (e.archived ? ' is-arch' : '') + '">' +
        '<span class="ev__idx">EV-' + pad(i + 1, 2) + '</span>' +
        '<div class="ev__date"><b>' + esc(e.day) + '</b><span>' + esc(e.mon) + '</span></div>' +
        '<div class="ev__main"><h3>' + esc(e.title) + '</h3><p>' + esc(e.desc) + '</p>' +
        '<div class="chips"><span>' + esc(e.type) + '</span>' + e.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>' +
        '<div class="ev__side"><span class="' + stampCls + '">' + esc(e.archived ? 'ARCHIVED' : e.status) + '</span>' +
        '<span class="ev__venue">' + esc(e.venue) + '</span></div>' +
        '</article>';
    }).join('');
    if (empty) empty.hidden = rows.length > 0;
  }

  function bindTabs() {
    var tabs = $('#ev-tabs');
    if (!tabs) return;
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.tab') : null;
      if (!b) return;
      evFilter = b.getAttribute('data-filter');
      sfx.click();
      renderTabs();
      renderEvents();
    });
  }

  function renderNext() {
    var next = DATA.events.filter(function (e) { return !e.archived; })[0];
    if (!next) return;
    var d = $('#next-date'), t = $('#next-title'), m = $('#next-meta');
    if (d) d.textContent = next.day + ' ' + next.mon;
    if (t) t.textContent = next.title;
    if (m) m.textContent = next.venue + ' // ' + next.status;
  }

  function startCountdown() {
    var target = Date.parse(DATA.club.nextLaunch.date);
    var el = { d: $('#cd-d'), h: $('#cd-h'), m: $('#cd-m'), s: $('#cd-s') };
    if (isNaN(target) || !el.d) return;
    function upd() {
      var diff = Math.max(0, target - Date.now());
      var sec = Math.floor(diff / 1000);
      el.d.textContent = pad(Math.floor(sec / 86400), 3);
      el.h.textContent = pad(Math.floor(sec / 3600) % 24, 2);
      el.m.textContent = pad(Math.floor(sec / 60) % 60, 2);
      el.s.textContent = pad(sec % 60, 2);
    }
    upd();
    setInterval(upd, 1000);
  }

  // council badges: deterministic pixel identicons from the name.
  // identiconParts() gives the lit cells; the SVG is the no-canvas fallback,
  // and initHolo() draws the same cells as dust on a canvas.
  var holoCells = [];
  function identiconParts(name) {
    var h = 2166136261;
    for (var i = 0; i < name.length; i++) {
      h ^= name.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    var cells = [], on;
    function rnd() { h ^= h << 13; h >>>= 0; h ^= h >> 17; h ^= h << 5; h >>>= 0; return h; }
    for (var y = 0; y < 5; y++) {
      for (var x = 0; x < 3; x++) {
        on = rnd() % 100 < 46 ? 1 : 0;
        if (!on) continue;
        cells.push({ x: x, y: y });
        if (x < 2) cells.push({ x: 4 - x, y: y });
      }
    }
    return cells;
  }
  function identiconSvg(cells) {
    var size = 76, cell = size / 7, off = cell;
    var rects = cells.map(function (c) {
      return '<rect x="' + (off + c.x * cell).toFixed(2) + '" y="' + (off + c.y * cell).toFixed(2) + '" width="' + (cell + 0.3).toFixed(2) + '" height="' + (cell + 0.3).toFixed(2) + '"/>';
    }).join('');
    return '<svg viewBox="0 0 76 76" aria-hidden="true" shape-rendering="crispEdges">' +
      '<rect width="76" height="76" fill="#0b0f07"/>' +
      '<g fill="#66ff00">' + rects + '</g>' +
      '<rect x="' + off + '" y="' + off + '" width="' + (5 * cell).toFixed(2) + '" height="' + (5 * cell).toFixed(2) + '" fill="none" stroke="#66ff00" stroke-opacity="0.35" stroke-width="0.8"/>' +
      '</svg>';
  }

  function renderTeam() {
    var grid = $('#team-grid');
    if (!grid) return;
    holoCells = [];
    var html = DATA.team.map(function (m) {
      var cells = identiconParts(m.name);
      holoCells.push(cells);
      return '<article class="member">' +
        '<div class="member__avatar"><canvas class="holo" data-holo="' + (holoCells.length - 1) + '" width="152" height="152" aria-hidden="true">' + identiconSvg(cells) + '</canvas></div>' +
        '<div class="member__body">' +
        '<div class="member__no"><span>ID-' + esc(m.no) + '</span><span class="member__tag">' + esc(m.tag) + '</span></div>' +
        '<h3 class="member__name">' + esc(m.name) + '</h3>' +
        '<p class="member__role">' + esc(m.role) + '</p></div>' +
        '<div class="member__foot"><span class="member__domain">' + esc(m.domain) + '</span><span>CC-LAB-01</span></div>' +
        '</article>';
    }).join('');
    if (DATA.openSeat) {
      html += '<a class="member member--open" href="#contact">' +
        '<span class="member__plus" aria-hidden="true">+</span>' +
        '<span class="member__body">' +
        '<span class="member__no"><span>' + esc(DATA.openSeat.tag) + '</span><span class="member__tag">OPEN</span></span>' +
        '<span class="member__name">' + esc(DATA.openSeat.title) + '</span>' +
        '<span class="member__role">' + esc(DATA.openSeat.role) + '</span>' +
        '<span class="member__apply">' + esc(DATA.openSeat.cta) + '</span></span></a>';
    }
    grid.innerHTML = html;
  }

  // the build spiral: every capture is a real button. Three copies of the set are
  // spread round the spine, so initSpiral() can wrap the helix endlessly.
  function renderGallery() {
    var axis = $('#spiral-axis');
    if (!axis || !DATA.captures.length) return;
    var N = DATA.captures.length, M = N * 3, html = '';
    for (var j = 0; j < M; j++) {
      var c = DATA.captures[j % N];
      html += '<button class="orb" type="button" data-i="' + (j % N) + '" aria-label="' + esc(c.code + ': ' + c.title + ' — ' + c.sub) + '">' +
        '<span class="orb__art">' + renderArt(c) + '</span>' +
        '<span class="orb__cap"><span class="orb__t">' + esc(c.title) + '</span><span class="orb__code">' + esc(c.code) + '</span></span></button>';
    }
    axis.innerHTML = html;
  }

  function renderArt(c) {
    var k = '<div class="art-k">' + esc(c.code) + ' // ' + esc(c.kind).toUpperCase() + '</div>';
    if (c.kind === 'log') {
      return k + '<div class="art-log">' + c.data.map(function (r) {
        return '<div><b>' + esc(r[0]) + '</b><span>' + r[1] + '</span></div>';
      }).join('') + '</div>';
    }
    if (c.kind === 'heat') {
      var cells = c.data.map(function (v) { return '<i style="--o:' + v + '"></i>'; }).join('');
      return k + '<div class="art-heat">' + cells + '</div>' +
        '<div class="art-heat__lg"><span>14 WEEKS AGO</span><span>THIS WEEK</span></div>';
    }
    if (c.kind === 'bars') {
      var bars = c.data.map(function (v) { return '<i style="height:' + Math.round(v[0] * 100) + '%;--o:' + (0.35 + v[0] * 0.65).toFixed(2) + '"></i>'; }).join('');
      var xs = c.data.map(function (v) { return '<span>' + esc(v[1]) + '</span>'; }).join('');
      return k + '<div class="art-bars"><div class="art-bars__plot">' + bars + '</div><div class="art-bars__x">' + xs + '</div></div>';
    }
    // table
    return k + '<div class="art-table">' + c.data.map(function (r) {
      return '<div class="art-table__row"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span><i>' + esc(r[2]) + '</i></div>';
    }).join('') + '</div>';
  }

  // ---------- hero typed line ----------
  function startTyped() {
    var el = $('#typed');
    if (!el) return;
    var lines = DATA.heroLines;
    if (!lines.length) { el.textContent = ''; return; }
    if (reducedMotion()) { el.textContent = lines[0]; return; }
    var li = 0, ci = 0, del = false;
    function step() {
      var line = lines[li];
      if (!del) {
        ci++;
        el.textContent = line.slice(0, ci);
        if (ci >= line.length) { del = true; return setTimeout(step, 2200); }
        return setTimeout(step, 42);
      }
      ci--;
      el.textContent = line.slice(0, ci);
      if (ci <= 0) { del = false; li = (li + 1) % lines.length; return setTimeout(step, 350); }
      return setTimeout(step, 18);
    }
    setTimeout(step, 500);
  }

  // ---------- reveal + count-up ----------
  function initReveal() {
    var els = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  function initCountUp() {
    var nums = $$('.readout__num');
    if (!nums.length) return;
    function run(el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var w = parseInt(el.getAttribute('data-pad'), 10) || 0;
      if (reducedMotion()) return;
      var start = null, dur = 900;
      function frame(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        var v = pad(Math.round(target * e), w);
        el.textContent = v + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  }

  // ---------- intro: 3D sandbox room -> click the terminal -> Abyme zoom tunnel -> logo -> the site ----------
  var introRunning = false;

  // ============================================================
  // Phase 1, 3D sandbox (WebGL, hand-written) — a small lab room.
  // Drag to look, WASD/arrows (or the pad) to walk, click the SYSTEM
  // terminal to open it. After 5s idle the character walks up to it
  // on its own but still waits for the click. Returns null when WebGL
  // is missing (runBoot then starts the tunnel straight away).
  // ============================================================
  // ---------- phase 1: 3D sandbox room (hand-written WebGL, no libraries) ----------
  // Renders to a texture, adds bloom (bright pass + blur) and film finish
  // (tone curve, vignette, grain, scanline). Per-pixel lighting with point
  // lights. Textures (floor, walls, wood, rack, rug, posters, live screen)
  // are all drawn in code on a 512x512 atlas canvas.
  var SB_SCENE_VS = [
    'attribute vec3 aPos; attribute vec3 aNor; attribute vec3 aCol; attribute vec2 aUV; attribute float aEmi; attribute float aSpec;',
    'uniform mat4 uVP;',
    'varying vec3 vPos; varying vec3 vNor; varying vec3 vCol; varying vec2 vUV; varying float vEmi; varying float vSpec;',
    'void main() {',
    '  vPos = aPos; vNor = aNor; vCol = aCol; vUV = aUV; vEmi = aEmi; vSpec = aSpec;',
    '  gl_Position = uVP * vec4(aPos, 1.0);',
    '}'
  ].join('\n');
  var SB_SCENE_FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform sampler2D uTex; uniform vec3 uCam; uniform float uTime;',
    'uniform vec3 uLP[5]; uniform vec3 uLC[5];',
    'varying vec3 vPos; varying vec3 vNor; varying vec3 vCol; varying vec2 vUV; varying float vEmi; varying float vSpec;',
    '',
    'float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float hash3(vec3 p) { p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }',
    'float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }',
    'float noise3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hash3(i), hash3(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash3(i + vec3(0.0, 1.0, 0.0)), hash3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y), mix(mix(hash3(i + vec3(0.0, 0.0, 1.0)), hash3(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }',
    'vec2 noise2(vec2 p) { return vec2(noise(p), noise(p + vec2(17.3, 42.1))); }',
    '',
    'float fbm(vec2 p, int oct) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; } return v; }',
    'float fbm3(vec3 p, int oct) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise3(p); p *= 2.0; a *= 0.5; } return v; }',
    '',
    '// material IDs from atlas UV regions',
    '// solid: [0,0]-[56,56] | floor: [64,0]-[128,64] | wall: [136,0]-[200,96] | wood: [208,0]-[272,64] | rack: [280,0]-[344,96] | rug: [352,0]-[416,64] | posters: [64,72]-[304,176] | logo: [352,144]-[480,224] | shadow: [0,360]-[64,424] | screen: dynamic',
    'int getMatID(vec2 uv) {',
    '  vec2 p = uv * 512.0;',
    '  if (p.x < 56.0 && p.y < 56.0) return 0; // solid white',
    '  if (p.x >= 64.0 && p.x < 128.0 && p.y < 64.0) return 1; // floor concrete',
    '  if (p.x >= 136.0 && p.x < 200.0 && p.y < 96.0) return 2; // painted wall',
    '  if (p.x >= 208.0 && p.x < 272.0 && p.y < 64.0) return 3; // wood',
    '  if (p.x >= 280.0 && p.x < 344.0 && p.y < 96.0) return 4; // metal rack',
    '  if (p.x >= 352.0 && p.x < 416.0 && p.y < 64.0) return 5; // rug',
    '  if (p.x >= 64.0 && p.x < 304.0 && p.y >= 72.0 && p.y < 176.0) return 6; // posters/paper',
    '  if (p.x >= 352.0 && p.x < 480.0 && p.y >= 144.0 && p.y < 224.0) return 7; // logo decal',
    '  if (p.x >= 0.0 && p.x < 64.0 && p.y >= 360.0) return 8; // shadow',
    '  if (p.x >= 256.0 && p.x < 512.0 && p.y >= 0.0 && p.y < 160.0) return 9; // screen (dynamic)',
    '  return 0;',
    '}',
    '',
    '// procedural normal perturbation per material',
    'vec3 perturbNormal(vec3 N, vec3 V, vec2 uv, int matID, vec3 worldPos) {',
    '  vec2 texScale = vec2(1.0);',
    '  float bump = 0.0;',
    '  vec2 uvLocal = uv * 512.0;',
    '',
    '  if (matID == 1) { // floor concrete',
    '    texScale = vec2(8.0);',
    '    vec2 uvF = worldPos.xz * 4.0;',
    '    bump = fbm(uvF, 4) * 0.02;',
    '    vec2 n = noise2(uvF * 2.0) * 0.015;',
    '    N = normalize(N + vec3(n.x, bump * 2.0, n.y));',
    '  } else if (matID == 2) { // painted wall',
    '    texScale = vec2(6.0);',
    '    vec2 uvW = uvLocal / 64.0;',
    '    // drywall texture',
    '    bump = fbm(uvW * 3.0, 3) * 0.008;',
    '    // vertical seams',
    '    float seam = smoothstep(0.49, 0.51, fract(uvW.x * 2.0)) * 0.003;',
    '    // chair rail at y=32/96=0.33',
    '    float rail = smoothstep(0.32, 0.34, uvW.y) * 0.005;',
    '    // baseboard at y=84/96=0.875',
    '    float base = smoothstep(0.86, 0.89, uvW.y) * 0.006;',
    '    // crown at y=8/96=0.083',
    '    float crown = smoothstep(0.07, 0.095, uvW.y) * 0.005;',
    '    bump += seam + rail + base + crown;',
    '    vec2 n = noise2(uvW * 4.0) * 0.006;',
    '    N = normalize(N + vec3(n.x, bump, n.y));',
    '  } else if (matID == 3) { // wood',
    '    texScale = vec2(12.0);',
    '    vec2 uvWd = uvLocal / 64.0;',
    '    // wood grain lines',
    '    float grain = sin(uvWd.y * 40.0 + noise(vec2(0.0, uvWd.x * 5.0)) * 0.5) * 0.004;',
    '    grain += sin(uvWd.y * 80.0) * 0.0015;',
    '    // knots',
    '    float knot = 0.0;',
    '    for (int k = 0; k < 3; k++) {',
    '      vec2 kn = vec2(0.2 + float(k) * 0.3, 0.3 + float(k) * 0.2);',
    '      float d = length(uvWd - kn);',
    '      knot += smoothstep(0.12, 0.08, d) * 0.01 * sin(d * 200.0);',
    '    }',
    '    bump = grain + knot;',
    '    vec2 n = vec2(grain * 2.0, 0.0);',
    '    N = normalize(N + vec3(n.x, bump, n.y));',
    '  } else if (matID == 4) { // metal rack',
    '    texScale = vec2(4.0);',
    '    vec2 uvM = uvLocal / 64.0;',
    '    // brushed metal anisotropic',
    '    float brush = sin(uvM.y * 200.0 + noise(vec2(uvM.x * 10.0, 0.0)) * 0.3) * 0.008;',
    '    // vent slots',
    '    float vent = 0.0;',
    '    for (int v = 0; v < 8; v++) {',
    '      float vy = 0.06 + float(v) * 0.11;',
    '      vent += smoothstep(0.02, 0.0, abs(uvM.y - vy)) * 0.015;',
    '    }',
    '    bump = brush + vent;',
    '    vec2 n = vec2(brush * 3.0, 0.0);',
    '    N = normalize(N + vec3(n.x, bump, n.y));',
    '  } else if (matID == 5) { // rug',
    '    texScale = vec2(3.0);',
    '    vec2 uvR = uvLocal / 64.0;',
    '    // carpet fibers',
    '    bump = fbm(uvR * 15.0, 3) * 0.015;',
    '    vec2 n = noise2(uvR * 20.0) * 0.01;',
    '    N = normalize(N + vec3(n.x, bump, n.y));',
    '  } else if (matID == 6) { // posters/paper',
    '    texScale = vec2(2.0);',
    '    vec2 uvP = uvLocal / 80.0;',
    '    // paper texture',
    '    bump = fbm(uvP * 8.0, 3) * 0.003;',
    '    // slight curl at edges',
    '    float edge = 1.0 - smoothstep(0.02, 0.0, min(min(uvP.x, 1.0 - uvP.x), min(uvP.y, 1.0 - uvP.y)));',
    '    bump += edge * 0.002;',
    '    vec2 n = noise2(uvP * 10.0) * 0.002;',
    '    N = normalize(N + vec3(n.x, bump, n.y));',
    '  } else if (matID == 9) { // screen',
    '    texScale = vec2(1.0);',
    '    // screen curvature slight',
    '    float curv = (uv.y - 0.5) * (uv.y - 0.5) * 0.001;',
    '    N = normalize(N + vec3(0.0, curv, 0.0));',
    '  }',
    '  return N;',
    '}',
    '',
    '// PBR helpers',
    'vec3 fresnelSchlick(float cosTheta, vec3 F0) { return F0 + (1.0 - F0) * pow(1.0 - cosTheta, 5.0); }',
    'float GGX_D(float NdotH, float roughness) { float a = roughness * roughness; float a2 = a * a; float denom = NdotH * NdotH * (a2 - 1.0) + 1.0; return a2 / (3.14159 * denom * denom); }',
    'float GGX_V(float NdotV, float NdotL, float roughness) { float k = (roughness + 1.0) * (roughness + 1.0) / 8.0; return 1.0 / (NdotV * (1.0 - k) + k) / (NdotL * (1.0 - k) + k); }',
    '',
    'void main() {',
    '  vec4 tx = texture2D(uTex, vUV);',
    '',
    '  // shadow decal',
    '  if (vEmi < -0.5) { gl_FragColor = vec4(0.0, 0.0, 0.0, (1.0 - tx.r) * 0.86); return; }',
    '',
    '  int matID = getMatID(vUV);',
    '  vec3 baseColor = vCol * tx.rgb;',
    '',
    '  // material properties',
    '  float metallic = 0.0;',
    '  float roughness = 0.8;',
    '  float subsurface = 0.0;',
    '  vec3 F0 = vec3(0.04);',
    '',
    '  if (matID == 1) { roughness = 0.95; metallic = 0.0; } // concrete',
    '  else if (matID == 2) { roughness = 0.9; metallic = 0.0; subsurface = 0.05; } // painted wall',
    '  else if (matID == 3) { roughness = 0.6; metallic = 0.0; subsurface = 0.1; } // wood',
    '  else if (matID == 4) { roughness = 0.35; metallic = 0.9; F0 = vec3(0.65, 0.62, 0.58); } // metal rack',
    '  else if (matID == 5) { roughness = 0.98; metallic = 0.0; } // rug',
    '  else if (matID == 6) { roughness = 0.85; metallic = 0.0; subsurface = 0.08; } // paper',
    '  else if (matID == 7) { roughness = 0.4; metallic = 0.0; } // logo decal',
    '  else if (matID == 9) { roughness = 0.05; metallic = 0.95; F0 = vec3(0.9); } // screen glass',
    '',
    '  // vertex normal + procedural perturbation',
    '  vec3 N = normalize(vNor);',
    '  vec3 V = normalize(uCam - vPos);',
    '  N = perturbNormal(N, V, vUV, matID, vPos);',
    '',
    '  // ambient',
    '  vec3 ambSky = vec3(0.030, 0.040, 0.052);',
    '  vec3 ambGnd = vec3(0.042, 0.034, 0.025);',
    '  vec3 ambient = mix(ambGnd, ambSky, N.y * 0.5 + 0.5);',
    '  vec3 lit = baseColor * ambient;',
    '',
    '  // key light (directional)',
    '  vec3 Lk = normalize(vec3(0.35, 0.9, 0.25));',
    '  float NdotLk = max(dot(N, Lk), 0.0);',
    '  vec3 Hk = normalize(Lk + V);',
    '  float NdotHk = max(dot(N, Hk), 0.0);',
    '  float NdotV = max(dot(N, V), 0.0);',
    '  vec3 Fk = fresnelSchlick(NdotV, F0);',
    '  vec3 kDiffuse = (1.0 - Fk) * (1.0 - metallic);',
    '  lit += baseColor * kDiffuse * vec3(1.0, 0.86, 0.70) * NdotLk * 0.32;',
    '  float Dk = GGX_D(NdotHk, roughness);',
    '  float Vk = GGX_V(NdotV, NdotLk, roughness);',
    '  vec3 specK = Fk * Dk * Vk * 0.5;',
    '  lit += vec3(1.0, 0.86, 0.70) * specK * 0.45;',
    '',
    '  // fill light',
    '  vec3 Lf = normalize(vec3(0.85, 0.30, 0.42));',
    '  float NdotLf = max(dot(N, Lf), 0.0);',
    '  vec3 Hf = normalize(Lf + V);',
    '  float NdotHf = max(dot(N, Hf), 0.0);',
    '  vec3 Ff = fresnelSchlick(NdotV, F0);',
    '  lit += baseColor * kDiffuse * vec3(0.42, 0.58, 0.85) * NdotLf * 0.18;',
    '  float Df = GGX_D(NdotHf, roughness);',
    '  float Vf = GGX_V(NdotV, NdotLf, roughness);',
    '  vec3 specF = Ff * Df * Vf * 0.5;',
    '  lit += vec3(0.42, 0.58, 0.85) * specF * 0.35;',
    '',
    '  // point lights',
    '  for (int i = 0; i < 5; i++) {',
    '    vec3 d = uLP[i] - vPos;',
    '    float dist = length(d);',
    '    vec3 Ld = d / max(dist, 0.001);',
    '    float att = 1.0 / (1.0 + 0.16 * dist + 0.085 * dist * dist);',
    '    float NdotLd = max(dot(N, Ld), 0.0);',
    '    vec3 Hd = normalize(Ld + V);',
    '    float NdotHd = max(dot(N, Hd), 0.0);',
    '    vec3 Fd = fresnelSchlick(NdotV, F0);',
    '    lit += baseColor * kDiffuse * uLC[i] * NdotLd * att * 0.85;',
    '    float Dd = GGX_D(NdotHd, roughness);',
    '    float Vd = GGX_V(NdotV, NdotLd, roughness);',
    '    vec3 specD = Fd * Dd * Vd * 0.5;',
    '    lit += uLC[i] * specD * att * 0.6;',
    '    // rim/fresnel boost',
    '    lit += uLC[i] * Fd * att * 0.04;',
    '  }',
    '',
    '  // ambient occlusion (approximate)',
    '  float aFloor = smoothstep(0.0, 0.9, vPos.y);',
    '  float aCeil = smoothstep(0.0, 0.7, 4.8 - vPos.y);',
    '  float aWx = smoothstep(0.0, 0.7, 9.0 - abs(vPos.x));',
    '  float aWz = smoothstep(0.0, 0.7, 12.0 - abs(vPos.z));',
    '  float occ;',
    '  if (abs(vNor.y) > 0.6) { occ = 0.6 + 0.4 * aWx * aWz; }',
    '  else { occ = 0.45 + 0.55 * aFloor * aCeil * aWx * aWz; }',
    '  // add corner darkening',
    '  occ *= 0.85 + 0.15 * (1.0 - smoothstep(0.0, 0.5, min(aFloor, min(aCeil, min(aWx, aWz)))));',
    '  lit *= occ;',
    '',
    '  // subsurface scattering approximation for organic materials',
    '  if (subsurface > 0.0) {',
    '    vec3 SSS = baseColor * vec3(1.05, 0.95, 0.85) * subsurface * 0.15;',
    '    lit += SSS;',
    '  }',
    '',
    '  // edge wear / cavity dirt',
    '  float curvature = 1.0 - abs(dot(N, V));',
    '  float edgeWear = pow(curvature, 3.0) * 0.15;',
    '  lit += vec3(0.05, 0.04, 0.03) * edgeWear * (1.0 - metallic);',
    '',
    '  // emissive',
    '  float pulse = 0.86 + 0.14 * sin(uTime * 3.0 + vPos.z * 1.1);',
    '  vec3 em = baseColor * (0.7 + 0.2 * pulse);',
    '  float flicker = 1.0;',
    '  vec3 c = mix(lit, em, clamp(vEmi * flicker, 0.0, 1.0));',
    '',
    '  // atmospheric haze',
    '  float haze = clamp((distance(vPos, uCam) - 13.0) / 30.0, 0.0, 1.0);',
    '  c = mix(c, vec3(0.018, 0.026, 0.016), haze * 0.65);',
    '',
    '  // screen-space color grading (slight)',
    '  c = pow(c, vec3(0.95));',
    '',
    '  gl_FragColor = vec4(c, 1.0);',
    '}',
  ].join('\n');


  var SB_QUAD_VS = [
    'attribute vec2 a; varying vec2 vUV;',
    'void main() { vUV = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }'
  ].join('\n');
  var SB_BRIGHT_FS = [
    'precision mediump float;',
    'varying vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel;',
    'void main() {',
    '  vec3 s = texture2D(uTex, vUV + uTexel * vec2(-0.5, -0.5)).rgb + texture2D(uTex, vUV + uTexel * vec2(0.5, -0.5)).rgb',
    '         + texture2D(uTex, vUV + uTexel * vec2(-0.5, 0.5)).rgb + texture2D(uTex, vUV + uTexel * vec2(0.5, 0.5)).rgb;',
    '  s *= 0.25;',
    '  float br = max(max(s.r, s.g), s.b);',
    '  float k = smoothstep(0.5, 0.82, br);',
    '  gl_FragColor = vec4(s * k, 1.0);',
    '}'
  ].join('\n');
  var SB_BLUR_FS = [
    'precision mediump float;',
    'varying vec2 vUV; uniform sampler2D uTex; uniform vec2 uDir;',
    'void main() {',
    '  vec3 c = texture2D(uTex, vUV).rgb * 0.227027;',
    '  c += (texture2D(uTex, vUV + uDir * 1.3846).rgb + texture2D(uTex, vUV - uDir * 1.3846).rgb) * 0.316216;',
    '  c += (texture2D(uTex, vUV + uDir * 3.2308).rgb + texture2D(uTex, vUV - uDir * 3.2308).rgb) * 0.070270;',
    '  gl_FragColor = vec4(c, 1.0);',
    '}'
  ].join('\n');
  var SB_COMP_FS = [
    'precision mediump float;',
    'varying vec2 vUV; uniform sampler2D uScene; uniform sampler2D uBloom; uniform float uTime; uniform float uAspect;',
    'void main() {',
    '  vec3 c = texture2D(uScene, vUV).rgb;',
    '  c += texture2D(uBloom, vUV).rgb * 0.8;',
    '  c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);',
    '  vec2 p = (vUV - 0.5) * vec2(uAspect, 1.0);',
    '  float vig = smoothstep(1.05, 0.28, length(p));',
    '  c *= mix(0.55, 1.0, vig);',
    '  float n = fract(sin(dot(floor(vUV * vec2(960.0, 640.0)) + uTime * 61.0, vec2(12.9898, 78.233))) * 43758.5453);',
    '  c += (n - 0.5) * 0.045;',
    '  c *= 0.962 + 0.038 * sin(vUV.y * 900.0);',
    '  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);',
    '}'
  ].join('\n');

  function playIntroSandbox(cv, onOpen) {
    var gl = glContext(cv, { antialias: false, alpha: false });
    if (!gl) return null;
    var prog = glProgram(gl, SB_SCENE_VS, SB_SCENE_FS);
    if (!prog) return null;
    var targetBtn = $('#sandbox-target'), hintEl = $('#game-hint'), padEl = $('#sandbox-pad');
    var goalEl = $('#game-goal'), nowEl = $('#game-now');
    // top-right mini map of the lab maze
    var mapCv = document.createElement('canvas');
    mapCv.id = 'sandbox-map';
    mapCv.width = 176; mapCv.height = 176;
    mapCv.style.cssText = 'position:absolute;top:12px;right:12px;width:176px;height:176px;border:1px solid rgba(102,255,0,0.45);background:rgba(4,8,4,0.82);z-index:6;pointer-events:none;';
    var sandboxWrap = $('#intro-sandbox');
    if (sandboxWrap) sandboxWrap.appendChild(mapCv);
    var mapCtx = mapCv.getContext('2d');
    var FOV = 1.0472, EYE = 1.65, RX = 9, RZ = 12, WH = 4.8, ATLAS = 512;

    // ---- texture atlas, drawn in code ----
    var ac = document.createElement('canvas'); ac.width = ATLAS; ac.height = ATLAS;
    var actx = ac.getContext('2d');
    var scr = document.createElement('canvas'); scr.width = 256; scr.height = 160;
    var sctx = scr.getContext('2d');
    var RG = {
      solid: [0, 0, 56, 56], floor: [64, 0, 64, 64], wall: [136, 0, 64, 96], wood: [208, 0, 64, 64],
      rack: [280, 0, 64, 96], rug: [352, 0, 64, 64], posterA: [64, 72, 80, 104], posterB: [152, 72, 80, 104],
      posterC: [240, 72, 64, 104], logo: [352, 144, 128, 80], screen: [64, 184, 256, 160],
      shadow: [0, 360, 64, 64], tv: [320, 232, 192, 120]
    };
    function uvOf(r) { return [r[0] / ATLAS, (r[1] + r[3]) / ATLAS, (r[0] + r[2]) / ATLAS, r[1] / ATLAS]; }
    var UV = {};
    for (var uvk in RG) UV[uvk] = uvOf(RG[uvk]);
    function noise(x, y, w, h, n, dark) {
      for (var i = 0; i < n; i++) {
        actx.fillStyle = 'rgba(' + (dark ? '0,0,0' : '255,255,255') + ',' + (0.04 + Math.random() * 0.07).toFixed(3) + ')';
        var s = 1 + Math.floor(Math.random() * 3);
        actx.fillRect(x + Math.floor(Math.random() * w), y + Math.floor(Math.random() * h), s, s);
      }
    }
    function drawAtlas() {
      var a = actx, i;
      a.fillStyle = '#000000'; a.fillRect(0, 0, ATLAS, ATLAS);     // keep every atlas texel opaque
      a.fillStyle = '#ffffff'; a.fillRect(0, 0, 56, 56);           // solid white
      // floor: 2x2 concrete tiles
      a.fillStyle = '#c3c8bb'; a.fillRect(64, 0, 64, 64);
      a.strokeStyle = '#8d9387'; a.lineWidth = 2;
      for (i = 0; i < 2; i++) for (var j = 0; j < 2; j++) a.strokeRect(65 + i * 32, 1 + j * 32, 30, 30);
      noise(64, 0, 64, 64, 240, true); noise(64, 0, 64, 64, 120, false);
      a.fillStyle = '#787e72';
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) {
        a.fillRect(67 + i * 32, 3 + j * 32, 2, 2); a.fillRect(91 + i * 32, 3 + j * 32, 2, 2);
        a.fillRect(67 + i * 32, 27 + j * 32, 2, 2); a.fillRect(91 + i * 32, 27 + j * 32, 2, 2);
      }
      // homely painted wall: warm off-white with subtle texture
      a.fillStyle = '#f4efe8'; a.fillRect(136, 0, 64, 96);
      // subtle drywall texture
      for (i = 0; i < 1200; i++) {
        var nx = 136 + Math.random() * 64, ny = Math.random() * 96;
        a.fillStyle = 'rgba(120,110,100,' + (0.015 + Math.random() * 0.01).toFixed(3) + ')'; a.fillRect(nx, ny, 1, 1);
      }
      // vertical drywall seams (subtle)
      a.fillStyle = 'rgba(180,170,160,0.08)'; a.fillRect(156, 0, 1, 96); a.fillRect(176, 0, 1, 96);
      // chair rail at 1/3 height
      a.fillStyle = '#e8e2d8'; a.fillRect(136, 32, 64, 4);
      a.fillStyle = '#d4cec4'; a.fillRect(136, 36, 64, 1);
      // baseboard area (bottom 12px)
      a.fillStyle = '#e8e2d8'; a.fillRect(136, 84, 64, 12);
      a.fillStyle = '#d4cec4'; a.fillRect(136, 84, 64, 1);
      // crown molding area (top 8px)
      a.fillStyle = '#e8e2d8'; a.fillRect(136, 0, 64, 8);
      a.fillStyle = '#d4cec4'; a.fillRect(136, 8, 64, 1);
      // wood grain
      a.fillStyle = '#c9c2ad'; a.fillRect(208, 0, 64, 64);
      for (i = 0; i < 22; i++) { a.fillStyle = 'rgba(70,60,40,' + (0.05 + (i % 4) * 0.03).toFixed(2) + ')'; a.fillRect(208, (i * 7) % 64, 64, 1 + (i % 2)); }
      noise(208, 0, 64, 64, 110, true);
      // rack face: vent slots + rails
      a.fillStyle = '#6f7669'; a.fillRect(280, 0, 64, 96);
      a.fillStyle = '#2a3027';
      for (i = 0; i < 8; i++) a.fillRect(286, 6 + i * 11, 52, 7);
      a.fillStyle = '#8f9688'; a.fillRect(280, 0, 3, 96); a.fillRect(341, 0, 3, 96);
      // rug
      a.fillStyle = '#1c2a15'; a.fillRect(352, 0, 64, 64);
      a.strokeStyle = '#4d7d2a'; a.lineWidth = 3; a.strokeRect(4, 4, 56, 56);
      a.strokeStyle = 'rgba(102,255,0,0.35)'; a.lineWidth = 1; a.strokeRect(10, 10, 44, 44);
      a.fillStyle = 'rgba(102,255,0,0.5)'; a.font = 'bold 24px monospace'; a.textAlign = 'center'; a.textBaseline = 'middle';
      a.fillText('CC', 32, 34); a.textAlign = 'left'; a.textBaseline = 'alphabetic';
      // poster A: club mark
      a.fillStyle = '#0c1a08'; a.fillRect(64, 72, 80, 104);
      a.strokeStyle = '#66ff00'; a.lineWidth = 2; a.strokeRect(66, 74, 76, 100);
      a.fillStyle = '#b8ff80'; a.font = 'bold 30px monospace'; a.fillText('CC', 76, 112);
      a.fillStyle = '#eaffd6'; a.font = 'bold 11px monospace'; a.fillText('CODE CLUB', 72, 132);
      a.fillStyle = '#66ff00'; a.font = '10px monospace'; a.fillText('MLRIT // LAB 01', 72, 146);
      a.fillStyle = '#8e977f'; a.fillText('BUILD IN THE OPEN', 72, 160);
      // poster B: kernel rush
      a.fillStyle = '#d9ddcd'; a.fillRect(152, 72, 80, 104);
      a.fillStyle = '#0b1407'; a.font = 'bold 18px monospace'; a.fillText('KERNEL', 160, 100); a.fillText('RUSH', 160, 120);
      a.fillStyle = '#2c8500'; a.font = 'bold 12px monospace'; a.fillText('MAR 2027', 160, 140);
      a.fillStyle = '#0b1407'; a.font = '9px monospace'; a.fillText('24H BUILD SPRINT', 160, 156);
      // poster C: open lab
      a.fillStyle = '#0c1a08'; a.fillRect(240, 72, 64, 104);
      a.strokeStyle = '#66ff00'; a.lineWidth = 2; a.strokeRect(242, 74, 60, 100);
      a.fillStyle = '#b8ff80'; a.font = 'bold 13px monospace'; a.fillText('OPEN', 250, 104); a.fillText('LAB', 254, 122);
      a.fillStyle = '#eaffd6'; a.font = '9px monospace'; a.fillText('WED', 252, 146); a.fillText('5:30 PM', 247, 160);
      // wall logo decal: brackets, CC, CODE CLUB
      a.fillStyle = '#0c1a08'; a.fillRect(352, 144, 128, 80);
      a.strokeStyle = '#66ff00'; a.lineWidth = 2; a.strokeRect(353, 145, 126, 78);
      a.lineWidth = 4; a.beginPath();
      a.moveTo(374, 164); a.lineTo(362, 184); a.lineTo(374, 204);
      a.moveTo(458, 164); a.lineTo(470, 184); a.lineTo(458, 204);
      a.stroke();
      a.textAlign = 'center'; a.textBaseline = 'middle';
      a.fillStyle = '#b8ff80'; a.font = 'bold 26px monospace'; a.fillText('CC', 416, 180);
      a.fillStyle = '#eaffd6'; a.font = 'bold 9px monospace'; a.fillText('CODE CLUB', 416, 205);
      a.fillStyle = '#66ff00'; a.font = '8px monospace'; a.fillText('MLRIT', 416, 155);
      a.textAlign = 'left'; a.textBaseline = 'alphabetic';
      // TV screen labels: 3x2 grid for the hanging sets
      var tvLabels = [['HACK','ATHONS'],['WORK','SHOPS'],['OPEN','SOURCE'],['CODE','CONTESTS'],['MENTOR','SHIP'],['LAB','ACCESS']];
      a.fillStyle = '#000000'; a.fillRect(320, 232, 192, 120);
      for (var tvi = 0; tvi < 6; tvi++) {
        var tc = tvi % 3, tr = Math.floor(tvi / 3);
        var tx0 = 320 + tc * 64, ty0 = 232 + tr * 60;
        a.fillStyle = '#03140a'; a.fillRect(tx0, ty0, 64, 60);
        a.strokeStyle = '#66ff00'; a.lineWidth = 1; a.strokeRect(tx0 + 2.5, ty0 + 2.5, 59, 55);
        a.fillStyle = '#b8ff80'; a.font = 'bold 15px monospace'; a.textAlign = 'center'; a.textBaseline = 'middle';
        a.fillText(tvLabels[tvi][0], tx0 + 32, ty0 + 22);
        a.fillText(tvLabels[tvi][1], tx0 + 32, ty0 + 40);
      }
      a.textAlign = 'left'; a.textBaseline = 'alphabetic';
      // soft round contact shadow: white tile, black gradient centre -> edge
      a.fillStyle = '#ffffff'; a.fillRect(0, 360, 64, 64);
      var sg = a.createRadialGradient(32, 32, 3, 32, 32, 31);
      sg.addColorStop(0, 'rgba(0,0,0,0.92)');
      sg.addColorStop(0.55, 'rgba(0,0,0,0.5)');
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      a.fillStyle = sg; a.fillRect(0, 360, 64, 64);
    }
    // live terminal screen: CRT simulation with curvature, scanlines, phosphor glow, chromatic aberration
    var SCRL = ['$ codeclub login', 'loading /members', 'events: 12 found', 'workshops: open', 'welcome, builder', '> JOIN THE CLUB'];
    function drawScreen(t) {
      var s = sctx;
      var w = 256, h = 160;
      
      // base phosphor layer (dark green-black)
      var baseGrad = s.createLinearGradient(0, 0, 0, h);
      baseGrad.addColorStop(0.0, '#011808');
      baseGrad.addColorStop(0.5, '#02200a');
      baseGrad.addColorStop(1.0, '#011507');
      s.fillStyle = baseGrad;
      s.fillRect(0, 0, w, h);
      
      // subtle vignette
      var vig = s.createRadialGradient(w/2, h/2, 10, w/2, h/2, w*0.8);
      vig.addColorStop(0.0, 'rgba(0,0,0,0)');
      vig.addColorStop(0.7, 'rgba(0,0,0,0.15)');
      vig.addColorStop(1.0, 'rgba(0,0,0,0.45)');
      s.fillStyle = vig;
      s.fillRect(0, 0, w, h);
      
      // screen curvature darkening at edges
      for (var y = 0; y < h; y++) {
        var fy = y / h;
        var curve = 1.0 - Math.abs(fy - 0.5) * 2.0;
        curve = curve * curve;
        var edgeDark = (1.0 - curve) * 0.12;
        if (edgeDark > 0) {
          s.fillStyle = 'rgba(0,0,0,' + edgeDark + ')'; s.fillRect(0, y, w, 1);
        }
      }
      
      // title bar
      var titleGrad = s.createLinearGradient(0, 0, 0, 20);
      titleGrad.addColorStop(0.0, '#0a2e12');
      titleGrad.addColorStop(1.0, '#06200a');
      s.fillStyle = titleGrad;
      s.fillRect(0, 0, w, 20);
      s.fillStyle = '#1a4a10'; s.fillRect(0, 20, w, 1);
      s.fillStyle = '#c9ff9c'; s.font = 'bold 11px monospace'; s.fillText('code-club // terminal', 8, 14);
      s.fillStyle = '#66ff00'; s.globalAlpha = 0.6; s.beginPath(); s.arc(243, 10, 3, 0, 6.3); s.fill(); s.globalAlpha = 1.0;
      
      // typed content with phosphor glow
      var shown = Math.floor((t * 26) % 130), used = 0, i, n;
      s.font = '13px monospace';
      s.textBaseline = 'top';
      for (i = 0; i < SCRL.length; i++) {
        n = Math.max(0, Math.min(SCRL[i].length, shown - used));
        if (n > 0) {
          var line = SCRL[i].slice(0, n);
          var ly = 30 + i * 18;
          var isLast = (i === 5);
          var isFirst = (i === 0);
          
          // phosphor glow (multiple passes)
          if (isLast) {
            s.shadowColor = '#66ff00';
            s.shadowBlur = 8;
            s.fillStyle = '#e6ffd2';
          } else if (isFirst) {
            s.shadowColor = '#8ff055';
            s.shadowBlur = 4;
            s.fillStyle = '#c9ff9c';
          } else {
            s.shadowColor = '#4acc11';
            s.shadowBlur = 3;
            s.fillStyle = '#8ff055';
          }
          s.fillText(line, 10, ly);
          s.shadowBlur = 0;
          
          // crisp text on top
          if (isLast) s.fillStyle = '#f0fff8';
          else if (isFirst) s.fillStyle = '#e0ffe0';
          else s.fillStyle = '#b8ff88';
          s.fillText(line, 10, ly);
        }
        used += SCRL[i].length;
        if (shown <= used) break;
      }
      
      // cursor with blink
      var cursorY = 30 + 5 * 18;
      s.fillStyle = '#66ff00'; s.font = '13px monospace'; s.fillText('>', 10, cursorY);
      if (Math.floor(t * 2.5) % 2 === 0) {
        s.shadowColor = '#66ff00'; s.shadowBlur = 6;
        s.fillStyle = '#aaff66'; s.fillRect(24, cursorY, 8, 16);
        s.shadowBlur = 0;
      }
      
      // scanlines (every 2px, varying intensity)
      s.globalCompositeOperation = 'multiply';
      for (i = 0; i < h; i += 2) {
        var fy = i / h;
        var curve = 1.0 - Math.abs(fy - 0.5) * 2.0;
        var scanAlpha = 0.12 + 0.08 * curve + 0.05 * Math.sin(t * 30.0 + fy * 50.0);
        s.fillStyle = 'rgba(0,0,0,' + scanAlpha + ')'; s.fillRect(0, i, w, 1);
        // every 4th line slightly brighter
        if (i % 8 === 0) { s.fillStyle = 'rgba(0,0,0,' + (scanAlpha * 0.5) + ')'; s.fillRect(0, i + 1, w, 1); }
      }
      s.globalCompositeOperation = 'source-over';
      
      // RGB subpixel stripe (screen door effect)
      var imgData = s.getImageData(0, 0, w, h);
      var data = imgData.data;
      for (var py = 0; py < h; py++) {
        for (var px = 0; px < w; px++) {
          var idx = (py * w + px) * 4;
          // slight RGB shift per column
          var shift = (px % 3) - 1;
          if (shift !== 0 && px + shift >= 0 && px + shift < w) {
            var sidx = (py * w + px + shift) * 4;
            data[idx] = (data[idx] * 2 + data[sidx]) / 3; // R channel bleed
            data[idx + 1] = (data[idx + 1] * 2 + data[sidx + 1]) / 3;
            data[idx + 2] = (data[idx + 2] * 2 + data[sidx + 2]) / 3;
          }
          // slight phosphor persistence (dim previous frame)
          data[idx] *= 0.997; data[idx + 1] *= 0.997; data[idx + 2] *= 0.997;
        }
      }
      s.putImageData(imgData, 0, 0);
      
      // chromatic aberration at edges (red/cyan fringe)
      s.globalCompositeOperation = 'lighter';
      s.globalAlpha = 0.03;
      // red channel offset right
      s.drawImage(scr, 1.5, 0);
      // cyan channel offset left
      s.globalAlpha = 0.02;
      s.drawImage(scr, -1.5, 0);
      s.globalAlpha = 1.0;
      s.globalCompositeOperation = 'source-over';
      
      // subtle noise/grain
      s.fillStyle = 'rgba(255,255,255,0.015)';
      for (i = 0; i < 120; i++) {
        s.fillRect(Math.random() * w, Math.random() * h, 1, 1);
      }
      
      // screen reflection (subtle)
      var refl = s.createLinearGradient(0, 0, 0, h);
      refl.addColorStop(0.0, 'rgba(0,30,0,0.04)');
      refl.addColorStop(0.3, 'rgba(0,0,0,0)');
      refl.addColorStop(0.7, 'rgba(0,0,0,0)');
      refl.addColorStop(1.0, 'rgba(0,20,0,0.03)');
      s.fillStyle = refl;
      s.fillRect(0, 0, w, h);
    }
    var tex = gl.createTexture();
    function uploadAtlasTex() {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ac);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      drawScreen(0);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, RG.screen[0], RG.screen[1], gl.RGBA, gl.UNSIGNED_BYTE, scr);
    }
    drawAtlas();
    uploadAtlasTex();

    // load the real Code Club logo into the atlas logo region used by the maze PC screens
    var logoImg = new Image();
    var logoCv = document.createElement('canvas');
    logoCv.width = RG.logo[2]; logoCv.height = RG.logo[3];
    var logoCtx = logoCv.getContext('2d');
    logoImg.onload = function () {
      logoCtx.fillStyle = '#000000';
      logoCtx.fillRect(0, 0, logoCv.width, logoCv.height);
      var scale = Math.min(logoCv.width / logoImg.width, logoCv.height / logoImg.height);
      var dw = logoImg.width * scale, dh = logoImg.height * scale;
      logoCtx.drawImage(logoImg, (logoCv.width - dw) / 2, (logoCv.height - dh) / 2, dw, dh);
      actx.fillStyle = '#000000';
      actx.fillRect(RG.logo[0], RG.logo[1], RG.logo[2], RG.logo[3]);
      actx.drawImage(logoCv, RG.logo[0], RG.logo[1]);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, RG.logo[0], RG.logo[1], gl.RGBA, gl.UNSIGNED_BYTE, logoCv);
    };
    logoImg.src = '/Code_Logo.png';
    if (logoImg.complete) logoImg.onload();

    // ---- geometry: pos3 nor3 col3 uv2 emi1 spec1 = 13 floats ----
    var C = {
      floor: [0.52, 0.56, 0.57], wall: [0.66, 0.63, 0.57], ceil: [0.14, 0.16, 0.15],
      desk: [0.68, 0.62, 0.5], dark: [0.17, 0.2, 0.15], trim: [0.36, 0.42, 0.32],
      acc: [0.42, 1.0, 0.18], acc2: [0.78, 1.0, 0.62], leaf: [0.2, 0.5, 0.14], leaf2: [0.32, 0.72, 0.2],
      pot: [0.36, 0.31, 0.24], book1: [0.5, 0.95, 0.3], book2: [0.72, 0.75, 0.66], book3: [0.3, 0.6, 0.25],
      led: [0.45, 1.0, 0.2], white: [0.88, 0.9, 0.84], rug: [1, 1, 1], screen: [1, 1, 0.96],
      poster: [0.95, 0.95, 0.9], cable: [0.12, 0.14, 0.11], metal: [0.42, 0.46, 0.4],
      cub: [0.18, 0.27, 0.2]
    };
    var V = [], Vout = V;
    function pushV(x, y, z, nx, ny, nz, c, uv, emi, spec) {
      Vout.push(x, y, z, nx, ny, nz, c[0], c[1], c[2], uv[0], uv[1], emi, spec);
    }
    function quad(a, b, c, d, n, col, uvRect, emi, spec) {
      var r = uvRect || UV.solid;
      pushV(a[0], a[1], a[2], n[0], n[1], n[2], col, [r[0], r[1]], emi, spec);
      pushV(b[0], b[1], b[2], n[0], n[1], n[2], col, [r[2], r[1]], emi, spec);
      pushV(c[0], c[1], c[2], n[0], n[1], n[2], col, [r[2], r[3]], emi, spec);
      pushV(a[0], a[1], a[2], n[0], n[1], n[2], col, [r[0], r[1]], emi, spec);
      pushV(c[0], c[1], c[2], n[0], n[1], n[2], col, [r[2], r[3]], emi, spec);
      pushV(d[0], d[1], d[2], n[0], n[1], n[2], col, [r[0], r[3]], emi, spec);
    }
    function box(cx, cy, cz, w, h, d, col, uvRect, emi, spec) {
      var x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2;
      quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], col, uvRect, emi, spec);
      quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], col, uvRect, emi, spec);
      quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], col, uvRect, emi, spec);
      quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], col, uvRect, emi, spec);
      quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], col, uvRect, emi, spec);
      quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], col, uvRect, emi, spec);
    }
    // tapered cylinder with a top cap: pots, mugs, columns
    function cyl(cx, y0, y1, cz, r0, r1, seg, col, uvRect, emi, spec) {
      var r = uvRect || UV.solid, i;
      var sl = Math.sqrt((r1 - r0) * (r1 - r0) + (y1 - y0) * (y1 - y0)) || 1;
      var ny = (r0 - r1) / sl;
      var uc = (r[0] + r[2]) / 2, vc = (r[1] + r[3]) / 2;
      for (i = 0; i < seg; i++) {
        var a0 = i / seg * Math.PI * 2, a1 = (i + 1) / seg * Math.PI * 2;
        var c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        var u0 = r[0] + (r[2] - r[0]) * i / seg, u1 = r[0] + (r[2] - r[0]) * (i + 1) / seg;
        pushV(cx + c0 * r0, y0, cz + s0 * r0, c0, ny, s0, col, [u0, r[3]], emi, spec);
        pushV(cx + c1 * r0, y0, cz + s1 * r0, c1, ny, s1, col, [u1, r[3]], emi, spec);
        pushV(cx + c1 * r1, y1, cz + s1 * r1, c1, ny, s1, col, [u1, r[1]], emi, spec);
        pushV(cx + c0 * r0, y0, cz + s0 * r0, c0, ny, s0, col, [u0, r[3]], emi, spec);
        pushV(cx + c1 * r1, y1, cz + s1 * r1, c1, ny, s1, col, [u1, r[1]], emi, spec);
        pushV(cx + c0 * r1, y1, cz + s0 * r1, c0, ny, s0, col, [u0, r[1]], emi, spec);
      }
      for (i = 0; i < seg; i++) {
        var b0 = i / seg * Math.PI * 2, b1 = (i + 1) / seg * Math.PI * 2;
        pushV(cx, y1, cz, 0, 1, 0, col, [uc, vc], emi, spec);
        pushV(cx + Math.cos(b1) * r1, y1, cz + Math.sin(b1) * r1, 0, 1, 0, col, [uc, vc], emi, spec);
        pushV(cx + Math.cos(b0) * r1, y1, cz + Math.sin(b0) * r1, 0, 1, 0, col, [uc, vc], emi, spec);
      }
    }
    // smooth ellipsoid: cushions, plant clumps, casters
    function ball(cx, cy, cz, rx, ry, rz, seg, rings, col, uvRect, emi, spec) {
      var r = uvRect || UV.solid, iy, ix;
      var uc = (r[0] + r[2]) / 2, vc = (r[1] + r[3]) / 2;
      var A = [], B = [], Cc = [], D = [];
      function pt(p, t, out) {
        var nx = Math.sin(p) * Math.cos(t), nyy = Math.cos(p), nz = Math.sin(p) * Math.sin(t);
        out[0] = cx + nx * rx; out[1] = cy + nyy * ry; out[2] = cz + nz * rz;
        var l = Math.sqrt(nx * nx / (rx * rx) + nyy * nyy / (ry * ry) + nz * nz / (rz * rz)) || 1;
        out[3] = nx / rx / l; out[4] = nyy / ry / l; out[5] = nz / rz / l;
      }
      for (iy = 0; iy < rings; iy++) {
        var p0 = iy / rings * Math.PI, p1 = (iy + 1) / rings * Math.PI;
        for (ix = 0; ix < seg; ix++) {
          var t0 = ix / seg * Math.PI * 2, t1 = (ix + 1) / seg * Math.PI * 2;
          pt(p0, t0, A); pt(p0, t1, B); pt(p1, t1, Cc); pt(p1, t0, D);
          pushV(A[0], A[1], A[2], A[3], A[4], A[5], col, [uc, vc], emi, spec);
          pushV(B[0], B[1], B[2], B[3], B[4], B[5], col, [uc, vc], emi, spec);
          pushV(Cc[0], Cc[1], Cc[2], Cc[3], Cc[4], Cc[5], col, [uc, vc], emi, spec);
          pushV(A[0], A[1], A[2], A[3], A[4], A[5], col, [uc, vc], emi, spec);
          pushV(Cc[0], Cc[1], Cc[2], Cc[3], Cc[4], Cc[5], col, [uc, vc], emi, spec);
          pushV(D[0], D[1], D[2], D[3], D[4], D[5], col, [uc, vc], emi, spec);
        }
      }
    }
    // round rod between two points: stems, cables, chair legs, handles, edge bevels
    function rod(ax, ay, az, bx, by, bz, r, seg, col, uvRect, emi, spec) {
      var dx = bx - ax, dy = by - ay, dz = bz - az, L = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      dx /= L; dy /= L; dz /= L;
      var ux = 1, uy = 0, uz = 0;
      if (Math.abs(dy) < 0.9) { ux = dz; uy = 0; uz = -dx; }
      var ul = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1; ux /= ul; uy /= ul; uz /= ul;
      var vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux;
      var rr = uvRect || UV.solid, i;
      for (i = 0; i < seg; i++) {
        var a0 = i / seg * Math.PI * 2, a1 = (i + 1) / seg * Math.PI * 2;
        var c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        var n0x = ux * c0 + vx * s0, n0y = uy * c0 + vy * s0, n0z = uz * c0 + vz * s0;
        var n1x = ux * c1 + vx * s1, n1y = uy * c1 + vy * s1, n1z = uz * c1 + vz * s1;
        var u0 = rr[0] + (rr[2] - rr[0]) * i / seg, u1 = rr[0] + (rr[2] - rr[0]) * (i + 1) / seg;
        pushV(ax + ux * c0 * r + vx * s0 * r, ay + uy * c0 * r + vy * s0 * r, az + uz * c0 * r + vz * s0 * r, n0x, n0y, n0z, col, [u0, rr[3]], emi, spec);
        pushV(ax + ux * c1 * r + vx * s1 * r, ay + uy * c1 * r + vy * s1 * r, az + uz * c1 * r + vz * s1 * r, n1x, n1y, n1z, col, [u1, rr[3]], emi, spec);
        pushV(bx + ux * c1 * r + vx * s1 * r, by + uy * c1 * r + vy * s1 * r, bz + uz * c1 * r + vz * s1 * r, n1x, n1y, n1z, col, [u1, rr[1]], emi, spec);
        pushV(ax + ux * c0 * r + vx * s0 * r, ay + uy * c0 * r + vy * s0 * r, az + uz * c0 * r + vz * s0 * r, n0x, n0y, n0z, col, [u0, rr[3]], emi, spec);
        pushV(bx + ux * c1 * r + vx * s1 * r, by + uy * c1 * r + vy * s1 * r, bz + uz * c1 * r + vz * s1 * r, n1x, n1y, n1z, col, [u1, rr[1]], emi, spec);
        pushV(bx + ux * c0 * r + vx * s0 * r, by + uy * c0 * r + vy * s0 * r, bz + uz * c0 * r + vz * s0 * r, n0x, n0y, n0z, col, [u0, rr[1]], emi, spec);
      }
    }
    // one curved leaf blade for the plants
    function leaf(px, py, pz, ang, len, wid, rise, col, emi, spec) {
      var ca = Math.cos(ang), sa = Math.sin(ang), sx = -sa, sz = ca, i;
      var P = [], t, w, y, l;
      for (i = 0; i <= 3; i++) {
        t = i / 3; l = len * t;
        y = py + rise * Math.sin(t * 1.85);
        w = wid * Math.max(0.08, Math.sin(Math.PI * Math.min(1, t * 0.82 + 0.12)));
        P.push([px + ca * l, y, pz + sa * l, w]);
      }
      for (i = 0; i < 3; i++) {
        var a = P[i], b = P[i + 1];
        quad([a[0] - sx * a[3], a[1], a[2] - sz * a[3]], [a[0] + sx * a[3], a[1], a[2] + sz * a[3]],
             [b[0] + sx * b[3], b[1], b[2] + sz * b[3]], [b[0] - sx * b[3], b[1], b[2] - sz * b[3]],
             [0, 1, 0], col, UV.solid, emi, spec);
      }
    }
    // soft dark oval decal on the floor (negative emi marks it as a shadow)
    function shadowXZ(cx, cz, w, d) {
      quad([cx - w / 2, 0.028, cz + d / 2], [cx + w / 2, 0.028, cz + d / 2], [cx + w / 2, 0.028, cz - d / 2], [cx - w / 2, 0.028, cz - d / 2], [0, 1, 0], [1, 1, 1], UV.shadow, -1, 0);
    }
    // glowing floor arrow: a chevron that points toward the monitor (-z)
    function chevronXZ(cx, cz, len, halfW, thick, col) {
      var tipZ = cz - len, wingZ = cz + len * 0.62, y = 0.045;
      for (var i = 0; i < 2; i++) {
        var ax = cx + (i ? halfW : -halfW), az = wingZ;
        var dx = ax - cx, dz = az - tipZ, l = Math.sqrt(dx * dx + dz * dz) || 1;
        var px = -dz / l * thick, pz = dx / l * thick;
        quad([cx + px, y, tipZ + pz], [cx - px, y, tipZ - pz], [ax - px, y, az - pz], [ax + px, y, az + pz], [0, 1, 0], col, UV.solid, 1.6, 0);
      }
    }
    function buildRoom() {
      var i, j;
      // floor: 2x2 quads, each carries the 2x2 tile texture (tiles are 1 unit)
      for (var ix = -RX; ix < RX; ix += 2) {
        for (var iz = -RZ; iz < RZ; iz += 2) {
          quad([ix, 0, iz + 2], [ix + 2, 0, iz + 2], [ix + 2, 0, iz], [ix, 0, iz], [0, 1, 0], C.floor, UV.floor, 0, 0.12);
        }
      }
      quad([-RX, WH, -RZ], [RX, WH, -RZ], [RX, WH, RZ], [-RX, WH, RZ], [0, -1, 0], C.ceil, UV.wood, 0, 0.05);
      // walls: painted drywall with chair rail height
      for (var wx = -RX; wx < RX; wx += 3) {
        quad([wx, 0, -RZ], [wx + 3, 0, -RZ], [wx + 3, WH, -RZ], [wx, WH, -RZ], [0, 0, 1], C.wall, UV.wall, 0, 0.05);
        quad([wx + 3, 0, RZ], [wx, 0, RZ], [wx, WH, RZ], [wx + 3, WH, RZ], [0, 0, -1], C.wall, UV.wall, 0, 0.05);
      }
      for (var wz = -RZ; wz < RZ; wz += 3) {
        quad([-RX, 0, wz + 3], [-RX, 0, wz], [-RX, WH, wz], [-RX, WH, wz + 3], [1, 0, 0], C.wall, UV.wall, 0, 0.05);
        quad([RX, 0, wz], [RX, 0, wz + 3], [RX, WH, wz + 3], [RX, WH, wz], [-1, 0, 0], C.wall, UV.wall, 0, 0.05);
      }
      // detailed baseboards (taller, with profile)
      box(0, 0.08, -RZ + 0.06, RX * 2, 0.16, 0.12, C.trim, UV.solid, 0, 0.2);
      box(-RX + 0.06, 0.08, 0, 0.12, 0.16, RZ * 2, C.trim, UV.solid, 0, 0.2);
      box(RX - 0.06, 0.08, 0, 0.12, 0.16, RZ * 2, C.trim, UV.solid, 0, 0.2);
      // baseboard cap
      box(0, 0.18, -RZ + 0.07, RX * 2, 0.02, 0.14, [0.85,0.82,0.76], UV.solid, 0, 0.1);
      box(-RX + 0.07, 0.18, 0, 0.14, 0.02, RZ * 2, [0.85,0.82,0.76], UV.solid, 0, 0.1);
      box(RX - 0.07, 0.18, 0, 0.14, 0.02, RZ * 2, [0.85,0.82,0.76], UV.solid, 0, 0.1);
      // crown molding
      box(0, WH - 0.08, -RZ + 0.06, RX * 2, 0.16, 0.12, [0.92,0.9,0.85], UV.solid, 0, 0.1);
      box(-RX + 0.06, WH - 0.08, 0, 0.12, 0.16, RZ * 2, [0.92,0.9,0.85], UV.solid, 0, 0.1);
      box(RX - 0.06, WH - 0.08, 0, 0.12, 0.16, RZ * 2, [0.92,0.9,0.85], UV.solid, 0, 0.1);
      // chair rail
      box(0, 1.0, -RZ + 0.055, RX * 2, 0.05, 0.11, [0.88,0.85,0.79], UV.solid, 0, 0.15);
      box(-RX + 0.055, 1.0, 0, 0.11, 0.05, RZ * 2, [0.88,0.85,0.79], UV.solid, 0, 0.15);
      box(RX - 0.055, 1.0, 0, 0.11, 0.05, RZ * 2, [0.88,0.85,0.79], UV.solid, 0, 0.15);
      // subtle neon accent line at chair rail (code club brand)
      box(0, 1.03, -RZ + 0.06, RX * 2, 0.01, 0.01, C.acc, UV.solid, 0.6, 0);
      box(-RX + 0.06, 1.03, 0, 0.01, 0.01, RZ * 2, C.acc, UV.solid, 0.6, 0);
      box(RX - 0.06, 1.03, 0, 0.01, 0.01, RZ * 2, C.acc, UV.solid, 0.6, 0);
      // electrical outlets (front wall, right side)
      box(6.5, 0.3, -RZ + 0.08, 0.24, 0.18, 0.03, [0.95,0.95,0.92], UV.solid, 0, 0.1);
      box(6.5, 0.3, -RZ + 0.09, 0.12, 0.08, 0.01, [0.3,0.3,0.3], UV.solid, 0, 0);
      box(6.5 + 0.12, 0.3, -RZ + 0.09, 0.12, 0.08, 0.01, [0.3,0.3,0.3], UV.solid, 0, 0);
      // light switch (front wall, left side near door)
      box(-6.5, 1.1, -RZ + 0.08, 0.18, 0.12, 0.02, [0.95,0.95,0.92], UV.solid, 0, 0.1);
      box(-6.5, 1.1, -RZ + 0.09, 0.1, 0.06, 0.01, [0.4,0.4,0.4], UV.solid, 0, 0);
      // outlet on left wall
      box(-RX + 0.08, 0.3, -2, 0.24, 0.18, 0.03, [0.95,0.95,0.92], UV.solid, 0, 0.1);
      box(-RX + 0.09, 0.3, -2, 0.12, 0.08, 0.01, [0.3,0.3,0.3], UV.solid, 0, 0);
      box(-RX + 0.09 + 0.12, 0.3, -2, 0.12, 0.08, 0.01, [0.3,0.3,0.3], UV.solid, 0, 0);
      // outlet on right wall
      box(RX - 0.08, 0.3, 4, 0.24, 0.18, 0.03, [0.95,0.95,0.92], UV.solid, 0, 0.1);
      box(RX - 0.09, 0.3, 4, 0.12, 0.08, 0.01, [0.3,0.3,0.3], UV.solid, 0, 0);
      box(RX - 0.09 + 0.12, 0.3, 4, 0.12, 0.08, 0.01, [0.3,0.3,0.3], UV.solid, 0, 0);
      // thermostat on left wall
      box(-RX + 0.08, 1.4, -6, 0.16, 0.12, 0.025, [0.92,0.92,0.88], UV.solid, 0, 0.1);
      box(-RX + 0.09, 1.4, -6, 0.08, 0.05, 0.01, [0.3,0.3,0.3], UV.solid, 0, 0);
      // window on right wall (with curtains)
      box(RX - 0.08, 1.6, 7, 0.16, 2.0, 2.8, [0.15,0.18,0.22], UV.solid, 0, 0.1);
      box(RX - 0.07, 1.6, 7, 0.14, 1.95, 2.7, [0.55, 0.70, 0.95], UV.solid, 0.55, 0.2);
      box(RX - 0.06, 1.6, 8.35, 0.12, 1.9, 0.05, [0.45,0.4,0.35], UV.solid, 0, 0.05);
      box(RX - 0.06, 1.6, 5.65, 0.12, 1.9, 0.05, [0.45,0.4,0.35], UV.solid, 0, 0.05);
      box(RX - 0.06, 2.6, 7, 0.12, 0.05, 2.65, [0.45,0.4,0.35], UV.solid, 0, 0.05);
      // curtain rod
      rod(RX - 0.05, 3.35, 5.6, RX - 0.05, 3.35, 8.4, 0.025, 6, [0.25,0.22,0.2], UV.solid, 0, 0.3);
      // framed pictures on front wall (above chair rail)
      // left picture
      box(-4.5, 2.0, -RZ + 0.07, 1.6, 1.2, 0.06, [0.35,0.3,0.25], UV.solid, 0, 0.1);
      box(-4.5, 2.0, -RZ + 0.08, 1.5, 1.1, 0.04, [0.2,0.35,0.25], UV.solid, 0, 0.05);
      box(-4.5, 2.0, -RZ + 0.09, 1.4, 1.0, 0.02, [0.15,0.25,0.2], UV.solid, 0.3, 0);
      // right picture
      box(3.5, 2.0, -RZ + 0.07, 1.4, 1.4, 0.06, [0.35,0.3,0.25], UV.solid, 0, 0.1);
      box(3.5, 2.0, -RZ + 0.08, 1.3, 1.3, 0.04, [0.25,0.2,0.35], UV.solid, 0, 0.05);
      box(3.5, 2.0, -RZ + 0.09, 1.2, 1.2, 0.02, [0.2,0.15,0.28], UV.solid, 0.3, 0);
      // corkboard on left wall near desk
      box(-RX + 0.07, 1.6, -4.5, 0.12, 1.0, 1.5, [0.65,0.55,0.4], UV.solid, 0, 0.2);
      box(-RX + 0.08, 1.6, -4.5, 0.1, 0.95, 1.45, [0.55,0.45,0.3], UV.solid, 0, 0.1);
      // pinned notes on corkboard
      box(-RX + 0.09, 2.2, -4.2, 0.08, 0.12, 0.01, [0.95,0.9,0.6], UV.solid, 0, 0);
      box(-RX + 0.09, 2.0, -3.8, 0.06, 0.09, 0.01, [0.6,0.85,0.6], UV.solid, 0, 0);
      box(-RX + 0.09, 1.7, -4.8, 0.07, 0.1, 0.01, [0.95,0.6,0.6], UV.solid, 0, 0);
      box(-RX + 0.09, 2.3, -5.2, 0.05, 0.07, 0.01, [0.7,0.7,0.9], UV.solid, 0, 0);
      // whiteboard on back wall
      box(0, 2.1, -RZ + 0.07, 4.5, 1.6, 0.06, [0.96,0.97,0.94], UV.solid, 0, 0.1);
      box(0, 2.1, -RZ + 0.08, 4.4, 1.5, 0.04, [0.9,0.95,0.88], UV.solid, 0, 0.05);
      // whiteboard marker tray
      box(0, 1.25, -RZ + 0.1, 4.4, 0.04, 0.08, [0.7,0.7,0.7], UV.solid, 0, 0.2);
      // dry-erase marks on whiteboard
      box(-1.8, 2.5, -RZ + 0.09, 0.6, 0.02, 0.01, [0.1,0.4,0.8], UV.solid, 0.4, 0);
      box(0.5, 2.2, -RZ + 0.09, 0.8, 0.02, 0.01, [0.8,0.2,0.2], UV.solid, 0.4, 0);
      box(1.2, 1.8, -RZ + 0.09, 0.02, 0.4, 0.01, [0.2,0.6,0.2], UV.solid, 0.4, 0);
      // Code Club logo sign (smaller, framed)
      box(-2.5, 1.7, -RZ + 0.09, 0.8, 0.5, 0.02, [0.05,0.15,0.05], UV.solid, 0.5, 0);
      box(-2.5, 1.7, -RZ + 0.1, 0.7, 0.4, 0.01, [0.2,0.9,0.2], UV.solid, 1, 0);
      // recessed ceiling can lights (homely warm lighting)
      // (ceiling light cans removed - no poles, no visible ceiling disks)
      // (pendant light removed - no hanging pole)
      // rug + glowing arrows that point to the monitor
      quad([-3.2, 0.02, 3.4], [3.2, 0.02, 3.4], [3.2, 0.02, -0.6], [-3.2, 0.02, -0.6], [0, 1, 0], C.rug, UV.rug, 0, 0.05);
      for (var gz = 7.6; gz > -2.6; gz -= 1.15) chevronXZ(0, gz, 0.5, 0.5, 0.085, C.acc);
      // hero desk - solid wood top with rounded edge profile
      box(0, 0.86, -5, 3.7, 0.06, 1.6, [0.45,0.38,0.28], UV.wood, 0, 0.35);
      // desk edge rounding (thin rounded overhang)
      box(0, 0.80, -4.22, 3.6, 0.06, 0.04, [0.4,0.33,0.24], UV.wood, 0, 0.3);
      box(0, 0.80, -5.78, 3.6, 0.06, 0.04, [0.4,0.33,0.24], UV.wood, 0, 0.3);
      box(-1.82, 0.80, -5, 0.04, 0.06, 1.56, [0.4,0.33,0.24], UV.wood, 0, 0.3);
      box(1.82, 0.80, -5, 0.04, 0.06, 1.56, [0.4,0.33,0.24], UV.wood, 0, 0.3);
      // desk apron / skirt
      box(0, 0.55, -4.22, 3.4, 0.5, 0.06, [0.35,0.28,0.2], UV.wood, 0, 0.2);
      box(0, 0.55, -5.78, 3.4, 0.5, 0.06, [0.35,0.28,0.2], UV.wood, 0, 0.2);
      box(-1.68, 0.55, -5, 0.06, 0.5, 1.5, [0.35,0.28,0.2], UV.wood, 0, 0.2);
      box(1.68, 0.55, -5, 0.06, 0.5, 1.5, [0.35,0.28,0.2], UV.wood, 0, 0.2);
      // desk legs
      box(-1.62, 0.42, -4.2, 0.1, 0.82, 0.1, [0.4,0.33,0.24], UV.wood, 0, 0.2);
      box(-1.62, 0.42, -5.8, 0.1, 0.82, 0.1, [0.4,0.33,0.24], UV.wood, 0, 0.2);
      box(1.62, 0.42, -4.2, 0.1, 0.82, 0.1, [0.4,0.33,0.24], UV.wood, 0, 0.2);
      box(1.62, 0.42, -5.8, 0.1, 0.82, 0.1, [0.4,0.33,0.24], UV.wood, 0, 0.2);
      // monitor: panel + proper stand (arm + base)
      box(0, 1.78, -5.1, 1.8, 1.05, 0.05, [0.05,0.05,0.06], UV.solid, 0, 0.5);
      quad([-0.78, 1.3, -5.07], [0.78, 1.3, -5.07], [0.78, 2.26, -5.07], [-0.78, 2.26, -5.07], [0, 0, 1], C.screen, UV.screen, 1, 0);
      box(0, 1.26, -5.09, 1.75, 0.03, 0.06, [0.08,0.08,0.09], UV.solid, 0, 0.4);
      // stand base
      box(0, 0.88, -5.3, 0.55, 0.05, 0.5, [0.5,0.5,0.52], UV.solid, 0, 0.7);
      box(0, 0.84, -5.3, 0.5, 0.03, 0.45, [0.6,0.6,0.62], UV.solid, 0, 0.8);
      // stand neck (connects base to panel)
      box(0, 1.3, -5.22, 0.12, 0.8, 0.12, [0.45,0.45,0.48], UV.solid, 0, 0.6);
      box(0, 1.72, -5.18, 0.22, 0.12, 0.1, [0.45,0.45,0.48], UV.solid, 0, 0.6);
      // keyboard: base + aligned keys
      box(0, 0.88, -4.5, 1.6, 0.03, 0.45, [0.12,0.12,0.13], UV.solid, 0, 0.3);
      for (i = 0; i < 5; i++) for (j = 0; j < 12; j++) {
        var kx = -0.66 + j * 0.12, kz = -4.68 + i * 0.09;
        box(kx, 0.9, kz, 0.1, 0.02, 0.07, [0.2,0.2,0.21], UV.solid, 0, 0.2);
        box(kx, 0.915, kz, 0.095, 0.01, 0.065, [0.32,0.32,0.34], UV.solid, 0, 0.1);
      }
      // spacebar
      box(0, 0.9, -4.26, 0.6, 0.02, 0.07, [0.2,0.2,0.21], UV.solid, 0, 0.2);
      box(0, 0.915, -4.26, 0.58, 0.01, 0.065, [0.32,0.32,0.34], UV.solid, 0, 0.1);
      // mouse
      box(-1.15, 0.89, -4.5, 0.14, 0.03, 0.22, [0.1,0.1,0.11], UV.solid, 0, 0.3);
      box(-1.15, 0.91, -4.55, 0.12, 0.015, 0.08, [0.25,0.25,0.27], UV.solid, 0, 0.2);
      // tower PC (aligned vents)
      box(2.25, 0.55, -5.3, 0.45, 1.05, 0.8, [0.08,0.08,0.09], UV.solid, 0, 0.25);
      box(2.25, 0.55, -4.9, 0.43, 1.0, 0.02, [0.12,0.12,0.13], UV.solid, 0, 0.15);
      for (i = 0; i < 8; i++) for (j = 0; j < 6; j++) {
        box(2.06 + j * 0.075, 0.08 + i * 0.125, -4.88, 0.025, 0.035, 0.01, [0.18,0.18,0.19], UV.solid, 0, 0.1);
      }
      box(2.25, 1.45, -4.88, 0.08, 0.08, 0.02, [0.2,0.9,0.2], UV.solid, 1, 0);
      // chair
      box(0, 0.52, -3.1, 0.52, 0.04, 0.5, [0.15,0.15,0.16], UV.solid, 0, 0.1);
      box(0, 0.95, -2.85, 0.5, 0.6, 0.02, [0.12,0.12,0.13], UV.solid, 0, 0.1);
      box(0, 0.72, -2.84, 0.3, 0.15, 0.03, [0.25,0.25,0.27], UV.solid, 0, 0.1);
      box(0, 0.32, -3.1, 0.08, 0.4, 0.08, [0.2,0.2,0.22], UV.solid, 0, 0.2);
      box(0, 0.12, -3.1, 0.6, 0.06, 0.6, [0.25,0.25,0.27], UV.solid, 0, 0.3);
      // built-in bookshelves on left wall (homely, floor to ceiling)
      for (var rk = 0; rk < 3; rk++) {
        var rz = -2.4 + rk * 2.6;
        // shelf unit carcass
        box(-8.15, 1.7, rz, 1.1, 3.2, 1.6, [0.55,0.5,0.42], UV.wood, 0, 0.2);
        // shelves
        for (var sh = 0; sh < 5; sh++) {
          var sy = 0.35 + sh * 0.65;
          box(-8.15, sy, rz, 1.05, 0.04, 1.5, [0.5,0.45,0.38], UV.wood, 0, 0.15);
        }
        // books on shelves (neat rows, spines out)
        for (var sh = 0; sh < 5; sh++) {
          var sy = 0.37 + sh * 0.65;
          var bx = -8.55;
          for (var bk = 0; bk < 7; bk++) {
            var bcol = [C.book1, C.book2, C.book3][(bk + rk + sh) % 3];
            var bw = 0.11 + ((bk * 13 + sh * 7) % 5) * 0.02;
            var bh = 0.42 + ((bk * 17 + sh * 11) % 4) * 0.06;
            box(bx + bw / 2, sy + bh / 2, rz - 0.55, bw, bh, 0.22, bcol, UV.solid, 0, 0.1);
            bx += bw + 0.02;
          }
        }
        // decorative items on top shelf
        if (rk === 1) {
          box(-7.9, 3.22, rz - 0.2, 0.15, 0.25, 0.15, [0.4,0.35,0.3], UV.solid, 0, 0.1);
          box(-7.6, 3.22, rz + 0.1, 0.1, 0.3, 0.1, [0.7,0.6,0.5], UV.solid, 0, 0.1);
          box(-7.3, 3.22, rz - 0.3, 0.12, 0.2, 0.12, [0.5,0.4,0.35], UV.solid, 0, 0.1);
        }
      }
      // back wall shelf unit (more homely with personal touches)
      box(3.4, 1.7, -11.5, 4.2, 0.12, 0.5, C.desk, UV.wood, 0, 0.25);
      box(3.4, 2.42, -11.5, 4.2, 0.12, 0.5, C.desk, UV.wood, 0, 0.25);
      box(1.32, 2.02, -11.5, 0.08, 2.0, 0.5, C.dark, UV.solid, 0, 0.2);
      box(5.48, 2.02, -11.5, 0.08, 2.0, 0.5, C.dark, UV.solid, 0, 0.2);
      // books (neat row, varied heights)
      var bx2 = 1.5;
      for (i = 0; i < 16; i++) {
        var bcol = [C.book1, C.book2, C.book3][i % 3];
        var bw2 = 0.13 + (i % 4) * 0.02;
        var bh2 = 0.46 + (i % 5) * 0.05;
        box(bx2 + bw2 / 2, 1.82 + bh2 / 2, -11.45, bw2, bh2, 0.28, bcol, UV.solid, 0, 0.15);
        bx2 += bw2 + 0.015;
      }
      // personal items on shelf
      box(1.8, 2.5, -11.4, 0.2, 0.25, 0.2, [0.8,0.7,0.6], UV.solid, 0, 0.1);
      box(3.0, 2.5, -11.4, 0.15, 0.3, 0.15, [0.4,0.5,0.6], UV.solid, 0, 0.1);
      box(4.2, 2.5, -11.4, 0.25, 0.2, 0.25, [0.9,0.8,0.7], UV.solid, 0, 0.1);
      box(5.0, 2.5, -11.4, 0.1, 0.35, 0.1, [0.6,0.5,0.4], UV.solid, 0, 0.1);
      // door on the back wall (interior door with casing)
      box(-3.5, 1.52, -11.82, 1.75, 3.04, 0.16, [0.92,0.9,0.85], UV.solid, 0, 0.1);
      // door panels
      box(-3.5, 0.55, -11.8, 1.55, 1.0, 0.02, [0.85,0.82,0.78], UV.solid, 0, 0.05);
      box(-3.5, 1.95, -11.8, 1.55, 1.0, 0.02, [0.85,0.82,0.78], UV.solid, 0, 0.05);
      box(-3.5, 2.8, -11.8, 1.55, 0.3, 0.02, [0.85,0.82,0.78], UV.solid, 0, 0.05);
      // door casing
      box(-3.5, 1.55, -11.85, 2.0, 3.1, 0.06, [0.9,0.88,0.82], UV.solid, 0, 0.1);
      box(-3.5, 1.55, -11.86, 1.8, 2.9, 0.02, [0.95,0.93,0.88], UV.solid, 0, 0.05);
      // door knob
      box(-2.9, 1.0, -11.78, 0.1, 0.1, 0.04, [0.7,0.65,0.55], UV.solid, 0, 0.4);
      // framed artwork on left wall (replacing posterA)
      box(-8.96, 2.0, 0.8, 0.06, 1.4, 1.0, [0.35,0.3,0.25], UV.solid, 0, 0.1);
      box(-8.97, 2.0, 0.8, 0.05, 1.3, 0.9, [0.2,0.4,0.3], UV.solid, 0, 0.05);
      box(-8.98, 2.0, 0.8, 0.04, 1.2, 0.8, [0.15,0.3,0.2], UV.solid, 0.3, 0);
      // framed artwork on right wall (replacing posterB)
      box(8.96, 2.0, 4.8, 0.06, 1.4, 1.0, [0.35,0.3,0.25], UV.solid, 0, 0.1);
      box(8.97, 2.0, 4.8, 0.05, 1.3, 0.9, [0.3,0.25,0.4], UV.solid, 0, 0.05);
      box(8.98, 2.0, 4.8, 0.04, 1.2, 0.8, [0.2,0.15,0.3], UV.solid, 0.3, 0);
      // framed artwork on back wall near door (replacing posterC)
      box(-1.0, 2.0, -11.96, 1.0, 1.4, 0.06, [0.35,0.3,0.25], UV.solid, 0, 0.1);
      box(-1.0, 2.0, -11.97, 0.9, 1.3, 0.05, [0.25,0.35,0.25], UV.solid, 0, 0.05);
      box(-1.0, 2.0, -11.98, 0.8, 1.2, 0.04, [0.2,0.25,0.18], UV.solid, 0.3, 0);
      // Code Club logo signs (smaller, tasteful framed)
      box(-8.96, 1.7, 6.2, 0.06, 0.6, 0.4, [0.05,0.15,0.05], UV.solid, 0.5, 0);
      box(-8.97, 1.7, 6.2, 0.05, 0.5, 0.3, [0.2,0.9,0.2], UV.solid, 1, 0);
      box(8.96, 1.7, -1.8, 0.06, 0.6, 0.4, [0.05,0.15,0.05], UV.solid, 0.5, 0);
      box(8.97, 1.7, -1.8, 0.05, 0.5, 0.3, [0.2,0.9,0.2], UV.solid, 1, 0);
      box(8.96, 1.7, 7.4, 0.06, 0.6, 0.4, [0.05,0.15,0.05], UV.solid, 0.5, 0);
      box(8.97, 1.7, 7.4, 0.05, 0.5, 0.3, [0.2,0.9,0.2], UV.solid, 1, 0);
      box(6.8, 1.7, -11.96, 0.6, 0.6, 0.06, [0.05,0.15,0.05], UV.solid, 0.5, 0);
      box(6.8, 1.7, -11.97, 0.5, 0.5, 0.05, [0.2,0.9,0.2], UV.solid, 1, 0);
      box(-7.6, 1.7, -11.96, 0.6, 0.6, 0.06, [0.05,0.15,0.05], UV.solid, 0.5, 0);
      box(-7.6, 1.7, -11.97, 0.5, 0.5, 0.05, [0.2,0.9,0.2], UV.solid, 1, 0);
      box(0, 1.7, 11.96, 0.6, 0.6, 0.06, [0.05,0.15,0.05], UV.solid, 0.5, 0);
      box(0, 1.7, 11.97, 0.5, 0.5, 0.05, [0.2,0.9,0.2], UV.solid, 1, 0);
      // right desk with an idle monitor
      box(6.4, 0.84, 1.4, 3.0, 0.1, 1.3, C.desk, UV.wood, 0, 0.35);
      rod(4.9, 0.885, 2.05, 7.9, 0.885, 2.05, 0.045, 8, C.desk, UV.wood, 0, 0.25);
      box(5.1, 0.4, 1.4, 0.14, 0.8, 1.0, C.dark, UV.wood, 0, 0.2);
      box(7.7, 0.4, 1.4, 0.14, 0.8, 1.0, C.dark, UV.wood, 0, 0.2);
      box(6.4, 1.5, 1.15, 1.34, 0.9, 0.12, C.dark, UV.solid, 0, 0.4);
      quad([5.88, 1.2, 1.22], [6.92, 1.2, 1.22], [6.92, 1.84, 1.22], [5.88, 1.84, 1.22], [0, 0, 1], [0.16, 0.42, 0.24], UV.wood, 0.55, 0);
      box(6.4, 1.05, 1.42, 1.5, 0.06, 0.4, C.dark, UV.solid, 0, 0.4);
      // crates + plants
      box(6.8, 0.45, 6.2, 1.1, 0.9, 1.1, C.desk, UV.wood, 0, 0.25);
      box(6.8, 0.9, 6.2, 1.14, 0.08, 1.14, C.trim, UV.solid, 0, 0.2);
      rod(6.23, 0.9, 6.77, 7.37, 0.9, 6.77, 0.04, 6, C.trim, UV.solid, 0, 0.35);
      rod(6.23, 0.06, 6.77, 7.37, 0.06, 6.77, 0.04, 6, C.trim, UV.solid, 0, 0.3);
      box(7.1, 1.2, 5.6, 0.75, 0.6, 0.75, C.dark, UV.wood, 0, 0.25);
      var spots = [[-6.2, -9.4], [7.4, -8.6], [-6.8, 8.6]];
      for (i = 0; i < spots.length; i++) {
        var px = spots[i][0], pz = spots[i][1];
        cyl(px, 0, 0.6, pz, 0.31, 0.45, 12, C.pot, UV.wood, 0, 0.2);
        cyl(px, 0.58, 0.69, pz, 0.48, 0.46, 12, C.trim, UV.solid, 0, 0.32);
        cyl(px, 0.675, 0.695, pz, 0.4, 0.4, 12, [0.13, 0.1, 0.07], UV.solid, 0, 0);
        ball(px, 0.96, pz, 0.3, 0.34, 0.3, 10, 6, C.leaf2, UV.solid, 0, 0.14);
        for (var li = 0; li < 9; li++) {
          var la = li * 0.7 + i * 1.3, lr = 0.72 + ((li * 5) % 3) * 0.12, lh = 0.55 + ((li * 7) % 3) * 0.16;
          leaf(px + Math.cos(la) * 0.08, 0.66, pz + Math.sin(la) * 0.08, la, lr, 0.27, lh, li % 2 ? C.leaf : C.leaf2, 0, 0.32);
        }
        leaf(px, 0.66, pz, 0.4, 0.42, 0.24, 1.05, C.leaf2, 0, 0.3);
        leaf(px, 0.66, pz, 2.6, 0.4, 0.22, 0.98, C.leaf, 0, 0.3);
      }
      // soft contact shadows on the floor under the furniture
      shadowXZ(0, -5, 4.9, 2.6);
      shadowXZ(0, -3.05, 1.5, 1.5);
      shadowXZ(-7.85, -2.4, 2.4, 2.4);
      shadowXZ(-7.85, 0.2, 2.4, 2.4);
      shadowXZ(-7.85, 2.8, 2.4, 2.4);
      shadowXZ(6.3, 1.45, 4.0, 2.1);
      shadowXZ(6.9, 6.0, 1.9, 1.9);
      for (i = 0; i < spots.length; i++) shadowXZ(spots[i][0], spots[i][1], 1.3, 1.3);
      shadowXZ(-3.5, -11.3, 2.2, 1.0);
      // ---- PC maze desks: simple blocks that the player walks around ----
      for (var pcm = 0; pcm < pcPts.length; pcm++) {
        var mx0 = pcPts[pcm][0], mz0 = pcPts[pcm][1];
        // desk block
        box(mx0, 0.42, mz0, 1.25, 0.82, 0.8, C.desk, UV.wood, 0, 0.25);
        // cubicle partitions: back and two sides (green-lit 90s cubicles)
        box(mx0, 0.72, mz0 - 0.52, 1.42, 1.44, 0.06, C.cub, UV.solid, 0, 0.12);
        box(mx0 - 0.70, 0.72, mz0 + 0.05, 0.06, 1.44, 1.14, C.cub, UV.solid, 0, 0.12);
        box(mx0 + 0.70, 0.72, mz0 + 0.05, 0.06, 1.44, 1.14, C.cub, UV.solid, 0, 0.12);
        // monitor on the desk
        box(mx0, 1.12, mz0 - 0.05, 0.8, 0.55, 0.08, [0.06,0.06,0.07], UV.solid, 0, 0.3);
        // lit screen
        quad([mx0 - 0.34, 0.86, mz0 - 0.01], [mx0 + 0.34, 0.86, mz0 - 0.01], [mx0 + 0.34, 1.36, mz0 - 0.01], [mx0 - 0.34, 1.36, mz0 - 0.01], [0, 0, 1], [1, 1, 1], UV.logo, 1.0, 0.9);
        // keyboard
        box(mx0, 0.85, mz0 + 0.28, 0.7, 0.03, 0.2, [0.12,0.12,0.13], UV.solid, 0, 0.2);
        // chair
        box(mx0, 0.45, mz0 + 0.9, 0.5, 0.08, 0.5, [0.15,0.15,0.16], UV.solid, 0, 0.1);
        box(mx0, 0.82, mz0 + 1.12, 0.5, 0.55, 0.08, [0.12,0.12,0.13], UV.solid, 0, 0.1);
        box(mx0, 0.27, mz0 + 0.9, 0.08, 0.34, 0.08, [0.2,0.2,0.22], UV.solid, 0, 0.2);
        box(mx0, 0.1, mz0 + 0.9, 0.55, 0.06, 0.55, [0.25,0.25,0.27], UV.solid, 0, 0.3);
        // target marker: bright ring on the floor around the target PC
        if (targetPc && mx0 === targetPc[0] && mz0 === targetPc[1]) {
          quad([mx0 - 0.9, 0.05, mz0 + 1.5], [mx0 + 0.9, 0.05, mz0 + 1.5], [mx0 + 0.9, 0.05, mz0 - 0.9], [mx0 - 0.9, 0.05, mz0 - 0.9], [0, 1, 0], C.acc, UV.solid, 1.2, 0);
        }
        shadowXZ(mx0, mz0 + 0.3, 2.0, 2.2);
      }
    }
    // ---- maze layout: PCs form a small grid of lanes in the open floor ----
    // columns x = -4.5, 0, 4.5; rows z = -9, -7, -5, -3, -1, 1
    var pcPts = [];
    var mazeCols = [-4.5, 0, 4.5], mazeRows = [-9, -7, -5, -3, -1, 1];
    for (var mzi = 0; mzi < mazeRows.length; mzi++) {
      for (var mxi = 0; mxi < mazeCols.length; mxi++) {
        var mcx = mazeCols[mxi], mcz = mazeRows[mzi];
        // skip spots that sit on the hero desk / chair / right desk
        if (mcx === 0 && (mcz === -5 || mcz === -3)) continue;
        if (mcx === 4.5 && mcz === 1) continue;
        pcPts.push([mcx, mcz]);
      }
    }
    var targetPc = pcPts.length ? pcPts[Math.floor(Math.random() * pcPts.length)] : null;
    var dynV = [];
    function tp(st, lx, ly, lz) {
      var y1 = ly * st.cp - lz * st.sp, z1 = ly * st.sp + lz * st.cp;
      var x2 = lx * st.cy + z1 * st.sy, z2 = -lx * st.sy + z1 * st.cy;
      return [st.x + x2, st.y + y1, st.z + z2];
    }
    function tquad(st, pts, col, uvRect, emi, spec) {
      var P = [], i;
      for (i = 0; i < 4; i++) P.push(tp(st, pts[i][0], pts[i][1], pts[i][2]));
      var ux = P[1][0] - P[0][0], uy = P[1][1] - P[0][1], uz = P[1][2] - P[0][2];
      var vx = P[2][0] - P[0][0], vy = P[2][1] - P[0][1], vz = P[2][2] - P[0][2];
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      var l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      quad(P[0], P[1], P[2], P[3], [nx / l, ny / l, nz / l], col, uvRect, emi, spec);
    }
    function tbox(st, w, h, d, col, uvRect, emi, spec) {
      var hw = w / 2, hh = h / 2, hd = d / 2;
      tquad(st, [[-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd]], col, uvRect, emi, spec);
      tquad(st, [[hw, -hh, -hd], [-hw, -hh, -hd], [-hw, hh, -hd], [hw, hh, -hd]], col, uvRect, emi, spec);
      tquad(st, [[hw, -hh, hd], [hw, -hh, -hd], [hw, hh, -hd], [hw, hh, hd]], col, uvRect, emi, spec);
      tquad(st, [[-hw, -hh, -hd], [-hw, -hh, hd], [-hw, hh, hd], [-hw, hh, -hd]], col, uvRect, emi, spec);
      tquad(st, [[-hw, hh, hd], [hw, hh, hd], [hw, hh, -hd], [-hw, hh, -hd]], col, uvRect, emi, spec);
      tquad(st, [[-hw, -hh, -hd], [hw, -hh, -hd], [hw, -hh, hd], [-hw, -hh, hd]], col, uvRect, emi, spec);
    }
    function buildDynamic(t, eye) {
      dynV.length = 0;
      Vout = dynV;
      var k, i;
      // Cubicle Sea: green light grows across the cubicles desk by desk
      for (k = 0; k < pcPts.length; k++) {
        var cxp = pcPts[k][0], czp = pcPts[k][1];
        var g = Math.max(0, Math.min(1, (t - 0.25 - k * 0.13) / 0.7));
        g = g * g * (3 - 2 * g);
        if (g > 0.02) {
          var hw = 0.62 * g;
          quad([cxp - hw, 1.39, czp - 0.482], [cxp + hw, 1.39, czp - 0.482],
               [cxp + hw, 1.45, czp - 0.482], [cxp - hw, 1.45, czp - 0.482],
               [0, 0, 1], C.acc, UV.solid, 1.9, 0);
        }
      }
      // Wired Sets: six graphite TVs hang from separate ceiling points around the room
      var tvSpots = [[-5.2, -4.6], [5.2, -4.8], [-6.2, 2.6], [6.2, 3.4], [-2.6, 6.6], [3.4, 6.2]];
      for (i = 0; i < 6; i++) {
        var spot = tvSpots[i];
        var a = i * 1.05 + 0.4;
        var L = 1.9 + (i % 2) * 0.2;
        var sw = 0.16 + 0.06 * Math.sin(t * 0.85 + i * 1.7) + 0.02 * Math.sin(t * 1.9 + i);
        var tvx = spot[0] + Math.cos(a) * L * Math.sin(sw);
        var tvz = spot[1] + Math.sin(a) * L * Math.sin(sw);
        var tvy = WH - 0.1 - L * Math.cos(sw);
        var dx = eye[0] - tvx, dz = eye[2] - tvz;
        var hd = Math.sqrt(dx * dx + dz * dz) || 1;
        var yaw = Math.atan2(dx, dz), pit = Math.atan2(tvy - eye[1], hd);
        var st = { x: tvx, y: tvy, z: tvz, sy: Math.sin(yaw), cy: Math.cos(yaw), sp: Math.sin(pit), cp: Math.cos(pit) };
        // wire from the pivot to the top of the set
        var top = tp(st, 0, 0.34, 0);
        rod(spot[0], WH - 0.1, spot[1], top[0], top[1], top[2], 0.012, 5, [0.1, 0.1, 0.11], UV.solid, 0, 0.3);
        // graphite TV body
        tbox(st, 0.86, 0.66, 0.46, [0.16, 0.17, 0.19], UV.solid, 0, 0.35);
        // emissive screen with its own feature label
        var tc = i % 3, tr = Math.floor(i / 3);
        var uvr = uvOf([320 + tc * 64, 232 + tr * 60, 64, 60]);
        tquad(st, [[-0.36, -0.26, 0.24], [0.36, -0.26, 0.24], [0.36, 0.26, 0.24], [-0.36, 0.26, 0.24]], [1, 1, 1], uvr, 1.15, 0.9);
      }
      Vout = V;
    }
    buildRoom();
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW);
    var tvBuf = gl.createBuffer();
    var qbuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, qbuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var A = {
      pos: gl.getAttribLocation(prog, 'aPos'), nor: gl.getAttribLocation(prog, 'aNor'),
      col: gl.getAttribLocation(prog, 'aCol'), uv: gl.getAttribLocation(prog, 'aUV'),
      emi: gl.getAttribLocation(prog, 'aEmi'), spec: gl.getAttribLocation(prog, 'aSpec')
    };
    var U = {
      vp: gl.getUniformLocation(prog, 'uVP'), cam: gl.getUniformLocation(prog, 'uCam'),
      time: gl.getUniformLocation(prog, 'uTime'), tex: gl.getUniformLocation(prog, 'uTex'),
      lp: gl.getUniformLocation(prog, 'uLP[0]'), lc: gl.getUniformLocation(prog, 'uLC[0]')
    };
    // point lights: screen glow, recessed can lights (8), pendant over desk, rack LEDs, idle monitor
    var LP = [
      0.0, 1.85, -4.55,
      -7.1, 1.6, -2.4, 6.4, 1.7, 1.75,
      0.0, 4.4, 1.0, 7.4, 2.4, 7.0
    ];
    var LC = [
      0.35, 0.8, 0.25,
      0.2, 0.5, 0.12, 0.16, 0.32, 0.22,
      0.5, 0.37, 0.24, 0.28, 0.42, 0.66
    ];

    // ---- post-processing: targets + shaders ----
    function makePost(vs, fs, names) {
      var p = glProgram(gl, vs, fs);
      if (!p) return null;
      var o = { p: p, a: gl.getAttribLocation(p, 'a') };
      for (var i = 0; i < names.length; i++) o[names[i]] = gl.getUniformLocation(p, names[i]);
      return o;
    }
    var pBright = makePost(SB_QUAD_VS, SB_BRIGHT_FS, ['uTex', 'uTexel']);
    var pBlur = makePost(SB_QUAD_VS, SB_BLUR_FS, ['uTex', 'uDir']);
    var pComp = makePost(SB_QUAD_VS, SB_COMP_FS, ['uScene', 'uBloom', 'uTime', 'uAspect']);
    var W = 0, H = 0, dpr = 1, vw = 0, vh = 0, sceneT = null, bA = null, bB = null, postOK = false;

    function makeTarget(w, h, depth) {
      var t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      var rb = null;
      if (depth) {
        rb = gl.createRenderbuffer();
        gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
      }
      var ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return { fb: fb, tex: t, rb: rb, w: w, h: h, ok: ok };
    }
    function dropTargets() {
      [sceneT, bA, bB].forEach(function (t) {
        if (!t) return;
        gl.deleteFramebuffer(t.fb); gl.deleteTexture(t.tex);
        if (t.rb) gl.deleteRenderbuffer(t.rb);
      });
      sceneT = bA = bB = null;
    }
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      vw = cv.clientWidth || window.innerWidth || 1280;
      vh = cv.clientHeight || window.innerHeight || 720;
      W = Math.max(2, Math.round(vw * dpr)); H = Math.max(2, Math.round(vh * dpr));
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      dropTargets();
      sceneT = makeTarget(W, H, true);
      bA = makeTarget(Math.max(1, W >> 1), Math.max(1, H >> 1), false);
      bB = makeTarget(Math.max(1, W >> 1), Math.max(1, H >> 1), false);
      postOK = !!(pBright && pBlur && pComp && sceneT.ok && bA.ok && bB.ok);
    }

    function mat4Persp(fovy, aspect, near, far) {
      var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
      return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
    }
    function mat4Look(eye, ctr, up) {
      var zx = eye[0] - ctr[0], zy = eye[1] - ctr[1], zz = eye[2] - ctr[2];
      var zl = Math.sqrt(zx * zx + zy * zy + zz * zz) || 1; zx /= zl; zy /= zl; zz /= zl;
      var xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
      var xl = Math.sqrt(xx * xx + xy * xy + xz * xz) || 1; xx /= xl; xy /= xl; xz /= xl;
      var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
      return [xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
        -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
        -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
        -(zx * eye[0] + zy * eye[1] + zz * eye[2]), 1];
    }
    function mat4Mul(a, b) {
      var o = new Array(16);
      for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
      return o;
    }

    // the room: where the player can walk, what blocks the way
    var P = { x: 0, z: 8.6, yaw: Math.PI, pitch: -0.02 };
    var target = { x: 0, y: 2.55, z: -5.0 };
    var stand = { x: 0, z: -1.9 };
    // target stays the main monitor; the maze PCs just flicker the Code Club logo
    target = { x: 0, y: 2.55, z: -5.0 };
    stand = { x: 0, z: -1.9 };
    var solids = [
      { x: 0, z: -5, r: 2.35 }, { x: 0, z: -3.05, r: 0.72 }, { x: 6.4, z: 1.4, r: 2.05 },
      { x: -8.2, z: -2.4, r: 1.15 }, { x: -8.2, z: 0.2, r: 1.15 }, { x: -8.2, z: 2.8, r: 1.15 },
      { x: 6.7, z: 6.0, r: 1.05 },
      { x: -6.2, z: -9.4, r: 0.7 }, { x: 7.4, z: -8.6, r: 0.7 }, { x: -6.8, z: 8.6, r: 0.7 },
      { x: 3.4, z: -11.3, r: 0.9 }
    ];
    for (var pci = 0; pci < pcPts.length; pci++) {
      solids.push({ x: pcPts[pci][0], z: pcPts[pci][1], r: 0.48 });
    }
    function blocked(x, z) {
      if (x < -RX + 0.6 || x > RX - 0.6 || z < -RZ + 0.9 || z > RZ - 0.8) return true;
      for (var i = 0; i < solids.length; i++) {
        var s = solids[i], dx = x - s.x, dz = z - s.z;
        if (dx * dx + dz * dz < (s.r + 0.3) * (s.r + 0.3)) return true;
      }
      return false;
    }
    function drawMap() {
      if (!mapCtx) return;
      var m = mapCtx, cw = mapCv.width, ch = mapCv.height;
      m.clearRect(0, 0, cw, ch);
      m.fillStyle = 'rgba(4,8,4,0.85)'; m.fillRect(0, 0, cw, ch);
      m.strokeStyle = 'rgba(102,255,0,0.35)'; m.strokeRect(1, 1, cw - 2, ch - 2);
      // walls of the lab
      var pad = 12, gx = (cw - pad * 2) / 12, gz = (ch - pad * 2) / 16;
      m.strokeStyle = 'rgba(102,255,0,0.5)'; m.lineWidth = 2;
      m.strokeRect(pad, pad, gx * 12, gz * 16);
      // PCs
      for (var k = 0; k < pcPts.length; k++) {
        var qx = pad + ((pcPts[k][0] + 9) / 18) * gx * 12;
        var qz = pad + ((pcPts[k][1] + 12) / 24) * gz * 16;
        m.fillStyle = 'rgba(102,255,0,0.45)';
        m.fillRect(qx - gx * 0.32, qz - gz * 0.32, gx * 0.64, gz * 0.64);
      }
      // main monitor (target)
      var tx = pad + ((0 + 9) / 18) * gx * 12;
      var tz = pad + ((-5 + 12) / 24) * gz * 16;
      m.fillStyle = '#66ff00';
      m.beginPath(); m.arc(tx, tz, 5, 0, Math.PI * 2); m.fill();
      m.strokeStyle = '#ffffff'; m.lineWidth = 2;
      m.beginPath(); m.arc(tx, tz, 9, 0, Math.PI * 2); m.stroke();
      // player
      var px = pad + ((P.x + 9) / 18) * gx * 12;
      var pz = pad + ((P.z + 12) / 24) * gz * 16;
      m.fillStyle = '#eaffd6';
      m.beginPath(); m.arc(px, pz, 4, 0, Math.PI * 2); m.fill();
      m.strokeStyle = '#66ff00'; m.lineWidth = 1.5;
      m.beginPath(); m.arc(px, pz, 6.5, 0, Math.PI * 2); m.stroke();
      m.fillStyle = 'rgba(200,255,170,0.85)';
      m.font = '9px monospace';
      m.fillText('LAB MAP // TARGET PC', 8, ch - 6);
    }

    var keys = {}, pad = { f: 0, b: 0, l: 0, r: 0 }, drag = null, idleAt = performance.now();
    var auto = false, autoDone = false, dead = false, raf = 0, last = 0, lastScr = -1e9, t0 = performance.now();
    var lastProj = null, hintTxt = '', goalTxt = '', labelShown = false;

    function cleanup() {
      if (dead) return;
      dead = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', resize);
      window.removeEventListener('blur', onBlur);
      cv.removeEventListener('pointerdown', onDown);
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerup', onUp);
      cv.removeEventListener('pointercancel', onUp);
      if (padEl) {
        padEl.removeEventListener('pointerdown', onPadDown);
        padEl.removeEventListener('pointerup', onPadUp);
        padEl.removeEventListener('pointercancel', onPadUp);
        padEl.removeEventListener('pointerleave', onPadUp);
      }
      if (targetBtn) targetBtn.onclick = null;
      if (mapCv && mapCv.parentNode) mapCv.parentNode.removeChild(mapCv);
      dropTargets();
      gl.deleteTexture(tex); gl.deleteBuffer(buf); gl.deleteBuffer(qbuf); gl.deleteBuffer(tvBuf);
    }
    function openSys() {
      if (dead) return;
      cleanup();
      onOpen();
    }
    function onKey(e) {
      var k = e.key, lk = k.length === 1 ? k.toLowerCase() : k;
      if (k === 'ArrowUp' || k === 'ArrowDown' || k === 'ArrowLeft' || k === 'ArrowRight' || k === ' ') e.preventDefault();
      keys[lk] = true; idleAt = performance.now(); auto = false;
    }
    function onKeyUp(e) {
      var k = e.key;
      keys[k.length === 1 ? k.toLowerCase() : k] = false;
    }
    function onBlur() { keys = {}; pad.f = pad.b = pad.l = pad.r = 0; drag = null; }
    function onDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: P.yaw, pitch: P.pitch, moved: 0 };
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
      P.yaw = drag.yaw - dx * 0.0038;
      P.pitch = Math.max(-0.6, Math.min(0.5, drag.pitch - dy * 0.003));
      idleAt = performance.now(); auto = false;
    }
    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var wasClick = drag.moved < 7, lx = e.clientX, ly = e.clientY;
      drag = null;
      if (wasClick && lastProj && lastProj.vis) {
        if (Math.abs(lx - lastProj.sx) < lastProj.rx && Math.abs(ly - lastProj.sy) < lastProj.ry) openSys();
      }
    }
    function onPadDown(e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-move]') : null;
      if (!b) return;
      e.preventDefault();
      pad[b.getAttribute('data-move')] = 1;
      idleAt = performance.now(); auto = false;
    }
    function onPadUp(e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-move]') : null;
      if (!b) return;
      pad[b.getAttribute('data-move')] = 0;
    }

    function postPass(target2, w, h, pr, setup) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target2);
      gl.viewport(0, 0, w, h);
      gl.useProgram(pr.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, qbuf);
      gl.enableVertexAttribArray(pr.a);
      gl.vertexAttribPointer(pr.a, 2, gl.FLOAT, false, 0, 0);
      setup(pr);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function frame(now) {
      if (dead) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      // walk input: keys, pad, or the auto guide after 5s idle
      var mf = (keys['arrowup'] || keys['w'] ? 1 : 0) - (keys['arrowdown'] || keys['s'] ? 1 : 0) + pad.f - pad.b;
      var ms = (keys['arrowright'] || keys['d'] ? 1 : 0) - (keys['arrowleft'] || keys['a'] ? 1 : 0) + pad.r - pad.l;
      if (!mf && !ms && !auto && !autoDone && now - idleAt > 5200) auto = true;
      if (auto) {
        var adx = stand.x - P.x, adz = stand.z - P.z, al = Math.sqrt(adx * adx + adz * adz);
        if (al < 0.3) {
          auto = false; autoDone = true;
          P.yaw = Math.atan2(target.x - P.x, target.z - P.z);
          P.pitch = 0.04;
        } else {
          var ux = adx / al, uz = adz / al;
          mf += ux * Math.sin(P.yaw) + uz * Math.cos(P.yaw);
          ms += -ux * Math.cos(P.yaw) + uz * Math.sin(P.yaw);
        }
      }
      if (Math.abs(mf) + Math.abs(ms) > 0.01) {
        var norm = Math.sqrt(mf * mf + ms * ms) || 1;
        if (norm > 1) { mf /= norm; ms /= norm; }
        var sp = auto ? 2.3 : 3.3;
        var dx = (Math.sin(P.yaw) * mf - Math.cos(P.yaw) * ms) * sp * dt;
        var dz = (Math.cos(P.yaw) * mf + Math.sin(P.yaw) * ms) * sp * dt;
        if (!blocked(P.x + dx, P.z)) P.x += dx;
        if (!blocked(P.x, P.z + dz)) P.z += dz;
      }
      // live terminal screen: retype every ~110ms
      if (now - lastScr > 110) {
        lastScr = now;
        drawScreen((now - t0) / 1000);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, RG.screen[0], RG.screen[1], gl.RGBA, gl.UNSIGNED_BYTE, scr);
      }
      // camera
      var cp = Math.cos(P.pitch);
      var eye = [P.x, EYE, P.z];
      var ctr = [P.x + Math.sin(P.yaw) * cp, EYE + Math.sin(P.pitch), P.z + Math.cos(P.yaw) * cp];
      var vp = mat4Mul(mat4Persp(FOV, vw / vh, 0.1, 80), mat4Look(eye, ctr, [0, 1, 0]));
      // scene pass into the offscreen target
      gl.bindFramebuffer(gl.FRAMEBUFFER, postOK ? sceneT.fb : null);
      gl.viewport(0, 0, W, H);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0.012, 0.017, 0.011, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      var st = 52;
      gl.enableVertexAttribArray(A.pos); gl.vertexAttribPointer(A.pos, 3, gl.FLOAT, false, st, 0);
      gl.enableVertexAttribArray(A.nor); gl.vertexAttribPointer(A.nor, 3, gl.FLOAT, false, st, 12);
      gl.enableVertexAttribArray(A.col); gl.vertexAttribPointer(A.col, 3, gl.FLOAT, false, st, 24);
      gl.enableVertexAttribArray(A.uv); gl.vertexAttribPointer(A.uv, 2, gl.FLOAT, false, st, 36);
      gl.enableVertexAttribArray(A.emi); gl.vertexAttribPointer(A.emi, 1, gl.FLOAT, false, st, 44);
      gl.enableVertexAttribArray(A.spec); gl.vertexAttribPointer(A.spec, 1, gl.FLOAT, false, st, 48);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(U.tex, 0);
      gl.uniformMatrix4fv(U.vp, false, new Float32Array(vp));
      gl.uniform3f(U.cam, P.x, EYE, P.z);
      gl.uniform1f(U.time, now / 1000);
      gl.uniform3fv(U.lp, LP);
      gl.uniform3fv(U.lc, LC);
      gl.drawArrays(gl.TRIANGLES, 0, V.length / 13);
      // dynamic pass: cubicle glow + swinging TV sets
      buildDynamic(now / 1000, eye);
      gl.bindBuffer(gl.ARRAY_BUFFER, tvBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dynV), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(A.pos); gl.vertexAttribPointer(A.pos, 3, gl.FLOAT, false, 52, 0);
      gl.enableVertexAttribArray(A.nor); gl.vertexAttribPointer(A.nor, 3, gl.FLOAT, false, 52, 12);
      gl.enableVertexAttribArray(A.col); gl.vertexAttribPointer(A.col, 3, gl.FLOAT, false, 52, 24);
      gl.enableVertexAttribArray(A.uv); gl.vertexAttribPointer(A.uv, 2, gl.FLOAT, false, 52, 36);
      gl.enableVertexAttribArray(A.emi); gl.vertexAttribPointer(A.emi, 1, gl.FLOAT, false, 52, 44);
      gl.enableVertexAttribArray(A.spec); gl.vertexAttribPointer(A.spec, 1, gl.FLOAT, false, 52, 48);
      gl.drawArrays(gl.TRIANGLES, 0, dynV.length / 13);
      gl.disable(gl.BLEND);
      if (postOK) {
        gl.disable(gl.DEPTH_TEST);
        // bright pass: scene -> half-res bloom A
        postPass(bA.fb, bA.w, bA.h, pBright, function (pr) {
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneT.tex);
          gl.uniform1i(pr.uTex, 0);
          gl.uniform2f(pr.uTexel, 1 / W, 1 / H);
        });
        // blur horizontal: A -> B
        postPass(bB.fb, bB.w, bB.h, pBlur, function (pr) {
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, bA.tex);
          gl.uniform1i(pr.uTex, 0);
          gl.uniform2f(pr.uDir, 1 / bA.w, 0);
        });
        // blur vertical: B -> A
        postPass(bA.fb, bA.w, bA.h, pBlur, function (pr) {
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, bB.tex);
          gl.uniform1i(pr.uTex, 0);
          gl.uniform2f(pr.uDir, 0, 1 / bB.h);
        });
        // one more H+V for a wider glow: A -> B -> A
        postPass(bB.fb, bB.w, bB.h, pBlur, function (pr) {
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, bA.tex);
          gl.uniform1i(pr.uTex, 0);
          gl.uniform2f(pr.uDir, 1.7 / bA.w, 0);
        });
        postPass(bA.fb, bA.w, bA.h, pBlur, function (pr) {
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, bB.tex);
          gl.uniform1i(pr.uTex, 0);
          gl.uniform2f(pr.uDir, 0, 1.7 / bB.h);
        });
        // composite + film finish to the screen
        postPass(null, W, H, pComp, function (pr) {
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneT.tex);
          gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, bA.tex);
          gl.uniform1i(pr.uScene, 0); gl.uniform1i(pr.uBloom, 1);
          gl.uniform1f(pr.uTime, now / 1000);
          gl.uniform1f(pr.uAspect, W / H);
        });
        gl.activeTexture(gl.TEXTURE0);
      }

      // system marker: project the point above the monitor to the screen
      var cx = vp[0] * target.x + vp[4] * target.y + vp[8] * target.z + vp[12];
      var cy = vp[1] * target.x + vp[5] * target.y + vp[9] * target.z + vp[13];
      var cw = vp[3] * target.x + vp[7] * target.y + vp[11] * target.z + vp[15];
      var dist = Math.sqrt((P.x - target.x) * (P.x - target.x) + (P.z - target.z) * (P.z - target.z));
      var ppu = vh / (2 * Math.max(1, dist) * Math.tan(FOV / 2));
      if (cw > 0.1) {
        var ndx = cx / cw, ndy = cy / cw;
        var sx = (ndx * 0.5 + 0.5) * vw, sy = (0.5 - ndy * 0.5) * vh;
        lastProj = { vis: ndx > -1.5 && ndx < 1.5 && ndy > -1.4 && ndy < 1.5, sx: sx, sy: sy + 34, rx: 1.2 * ppu, ry: 0.95 * ppu };
      } else if (lastProj) { lastProj.vis = false; }
      // HUD goal + hint: guide the user to the main monitor, then ask for the click
      var near = dist < 4.2;
      var ng = near ? 'CLICK ON THE MONITOR TO ENTER THE CLUB' : 'APPROACH THE MONITOR TO ENTER THE CLUB';
      if (ng !== goalTxt) {
        goalTxt = ng;
        if (goalEl) goalEl.textContent = ng;
        if (nowEl) { nowEl.classList.remove('is-new'); void nowEl.offsetWidth; nowEl.classList.add('is-new'); }
      }
      var nt = near ? 'SYSTEM // AT THE MONITOR — CLICK IT' : 'SYSTEM // ' + Math.round(dist) + ' M';
      if (nt !== hintTxt) { hintTxt = nt; if (hintEl) hintEl.textContent = nt; }
      if (mapCtx) drawMap();
      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', resize);
    window.addEventListener('blur', onBlur);
    cv.addEventListener('pointerdown', onDown);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerup', onUp);
    cv.addEventListener('pointercancel', onUp);
    if (padEl) {
      padEl.addEventListener('pointerdown', onPadDown);
      padEl.addEventListener('pointerup', onPadUp);
      padEl.addEventListener('pointercancel', onPadUp);
      padEl.addEventListener('pointerleave', onPadUp);
    }
    if (targetBtn) {
      targetBtn.onclick = function (e) { e.stopPropagation(); openSys(); };
    }
    idleAt = performance.now();
    raf = requestAnimationFrame(frame);
    return cleanup;
  }

  // One dot of the Code Club mark. Mark box is 595 x 335 units:
  // green <> brackets, stacked CO / DE, one diagonal arrow through D and O.
  function introLogoLit(px, py) {
    function seg(ax, ay, bx, by, hw) {
      var dx = bx - ax, dy = by - ay;
      var t = ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy);
      t = Math.max(0, Math.min(1, t));
      var qx = ax + dx * t, qy = ay + dy * t;
      return (px - qx) * (px - qx) + (py - qy) * (py - qy) <= hw * hw;
    }
    function ring(cx, cy, r0, r1) {
      var dx = px - cx, dy = py - cy, rr = dx * dx + dy * dy;
      return rr >= r0 * r0 && rr <= r1 * r1;
    }
    // < and >
    if (seg(135, 100, 25, 200, 21) || seg(25, 200, 135, 300, 21)) return 1;
    if (seg(505, 100, 620, 200, 21) || seg(620, 200, 505, 300, 21)) return 1;
    // C (open on the right)
    if (ring(262, 128, 32, 62) && !(px > 262 && Math.abs(Math.atan2(py - 128, px - 262)) < 0.75)) return 1;
    // O
    if (ring(390, 126, 31, 61)) return 1;
    // D: stem + right half bowl
    if (px >= 214 && px <= 252 && py >= 208 && py <= 336) return 1;
    if (px >= 252 && ring(252, 272, 32, 66)) return 1;
    // E: stem + three bars
    if (px >= 356 && px <= 390 && py >= 208 && py <= 336) return 1;
    if (px >= 390 && py >= 208 && py <= 242 && px <= 482) return 1;
    if (px >= 390 && py >= 258 && py <= 292 && px <= 460) return 1;
    if (px >= 390 && py >= 302 && py <= 336 && px <= 482) return 1;
    // the diagonal arrow from bottom-left below D to top-right above O
    if (seg(172, 360, 482, 32, 13)) return 1;
    return 0;
  }

  // Phase 3, the logo rushes out of the tunnel: concentric rings and
  // streaks fly outward, the dot-matrix mark grows from far away and
  // flashes hard as it arrives, then the site follows. Returns a cleanup function.
  function playIntroApproach(done) {
    var cv = $('#intro-logo');
    if (!cv || !cv.getContext) { done(); return function () {}; }
    var ctx = cv.getContext('2d');
    var CW = 72, CH = 40, lit = [];
    for (var gy = 0; gy < CH; gy++) {
      for (var gx = 0; gx < CW; gx++) {
        var mpx = 25 + ((gx + 0.5) / CW) * 595;
        var mpy = 30 + ((gy + 0.5) / CH) * 335;
        if (introLogoLit(mpx, mpy)) lit.push({ x: gx, y: gy });
      }
    }
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function fit() {
      var w = cv.clientWidth || 480, h = cv.clientHeight || 240;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    fit();
    window.addEventListener('resize', fit);
    var APPROACH = 1.55, FLASH = 0.3, END = APPROACH + FLASH + 0.35;
    var t0 = performance.now(), raf = 0, closed = false;

    function cleanup() {
      if (closed) return;
      closed = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', fit);
    }
    function frame(now) {
      var t = (now - t0) / 1000;
      var w = cv.clientWidth || 480, h = cv.clientHeight || 240;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#040503';
      ctx.fillRect(0, 0, w, h);
      var cx = w / 2, cy = h / 2, maxR = Math.sqrt(cx * cx + cy * cy);
      // tail of the tunnel fades out once the logo lands
      var tun = t < APPROACH ? 1 : Math.max(0, 1 - (t - APPROACH) / 0.3);
      if (tun > 0) {
        var i, ph, rr, al;
        // rings rushing out of the centre
        for (i = 0; i < 13; i++) {
          ph = ((t * 1.45 + i / 13) % 1);
          rr = Math.pow(ph, 2.3) * maxR * 1.08;
          al = 0.46 * (1 - ph) * tun;
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(102, 255, 0, ' + al.toFixed(3) + ')';
          ctx.lineWidth = 1 + ph * 2.4;
          ctx.arc(cx, cy, rr, 0, Math.PI * 2);
          ctx.stroke();
        }
        // speed streaks
        for (i = 0; i < 40; i++) {
          var a = i * 0.15708 + 0.05 * Math.sin(t * 2 + i);
          ph = ((t * 1.45 + (i * 37 % 13) / 13) % 1);
          var r0 = Math.pow(Math.max(0, ph - 0.14), 2.3) * maxR;
          var r1 = Math.pow(ph, 2.3) * maxR * 1.08;
          if (r1 < 6) continue;
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(184, 255, 128, ' + (0.3 * (1 - ph) * tun).toFixed(3) + ')';
          ctx.lineWidth = 1.4;
          ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
          ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
          ctx.stroke();
        }
      }
      // the mark: starts tiny at the far end, speeds up toward the camera
      var k = Math.max(0, Math.min(1, t / APPROACH));
      var sc = 0.045 + 0.955 * Math.pow(k, 2.5);
      var e = Math.min(1, t / 0.16);
      var cell = Math.min((w * (1 - 0.12 * 2)) / CW, (h * 0.78) / CH) * sc;
      var ox = cx - CW * cell / 2, oy = cy - CH * cell / 2;
      var strobe = t < APPROACH ? 0.4 + 0.6 * Math.pow(Math.abs(Math.sin(t * 13)), 2.2) : 1;
      var white = t >= APPROACH - 0.08 && t < APPROACH + 0.2;
      for (var j = 0; j < lit.length; j++) {
        var q = lit[j];
        var px = ox + (q.x + 0.5) * cell, py = oy + (q.y + 0.5) * cell;
        var s = cell * 0.64 * e;
        if (s < 0.4) continue;
        ctx.globalAlpha = 0.26 * strobe * e;
        ctx.fillStyle = '#66ff00';
        ctx.fillRect(px - s, py - s, s * 2, s * 2);
        ctx.globalAlpha = (0.75 + 0.25 * strobe) * e;
        ctx.fillStyle = white ? '#ffffff' : (strobe > 0.8 ? '#e6ffd2' : '#b8ff80');
        ctx.fillRect(px - s / 2, py - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      // arrival flash
      if (t >= APPROACH) {
        var fp = Math.min(1, (t - APPROACH) / FLASH);
        ctx.fillStyle = 'rgba(220, 255, 200, ' + (0.9 * (1 - fp)).toFixed(3) + ')';
        ctx.fillRect(0, 0, w, h);
      }
      if (t < END) raf = requestAnimationFrame(frame);
      else { cleanup(); done(); }
    }
    raf = requestAnimationFrame(frame);
    return cleanup;
  }

  function runBoot(force) {
    var boot = $('#boot');
    if (!boot) { document.body.classList.remove('booting'); return; }
    function hideBoot() {
      boot.classList.add('done');
      boot.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('booting');
      session('cc_booted', '1');
      revealHeroLead();
    }
    if (session('cc_booted') && !force) { hideBoot(); return; }
    if (reducedMotion()) { hideBoot(); return; }
    if (introRunning) return;

    var sandbox = $('#intro-sandbox'), tunnel = $('#intro-tunnel');
    var logoWrap = $('#intro-logo-wrap'), skipBtn = $('#boot-skip');
    var tcanvas = $('#tunnel-canvas');
    boot.classList.remove('done');
    boot.removeAttribute('aria-hidden');
    document.body.classList.add('booting');
    if (sandbox) { sandbox.hidden = false; sandbox.classList.remove('is-out'); }
    if (tunnel) tunnel.hidden = true;
    if (logoWrap) logoWrap.hidden = true;

    var phase = 'sandbox', cleanSandbox = null, cleanupApproach = null, tunnelField = null, rafT = 0;
    introRunning = true;

    function finish() {
      if (!introRunning) return;
      introRunning = false;
      if (cleanSandbox) cleanSandbox();
      if (cleanupApproach) cleanupApproach();
      if (rafT) cancelAnimationFrame(rafT);
      if (tunnelField) tunnelField.pause();
      document.removeEventListener('keydown', onKey);
      hideBoot();
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); finish(); }
    }
    // the click on the terminal: the room fades out while the zoom tunnel fades in over it
    function toTunnel() {
      if (phase !== 'sandbox') return;
      phase = 'tunnel';
      if (cleanSandbox) { cleanSandbox(); cleanSandbox = null; }
      if (sandbox) sandbox.classList.add('is-out');
      if (tunnel) tunnel.hidden = false;
      if (!tunnelField && tcanvas) {
        tunnelField = createDeepField(tcanvas, { total: DATA.club.warmOf, travel: 18, events: [], observeEl: tunnel, centered: true });
      }
      if (tunnelField) { tunnelField.resize(); tunnelField.resume(); tunnelField.reset(); }
      var t0 = performance.now(), DUR = 1350;
      function tf(now) {
        if (phase !== 'tunnel') return;
        var p = Math.min(1, (now - t0) / DUR);
        if (tunnelField) tunnelField.setProgress(Math.pow(p, 1.7));
        if (p < 1) rafT = requestAnimationFrame(tf);
        else toLogo();
      }
      rafT = requestAnimationFrame(tf);
    }
    function toLogo() {
      if (phase !== 'tunnel') return;
      phase = 'logo';
      if (tunnelField) tunnelField.pause();
      if (sandbox) sandbox.hidden = true;
      if (tunnel) tunnel.hidden = true;
      if (logoWrap) logoWrap.hidden = false;
      cleanupApproach = playIntroApproach(function () {
        if (!introRunning) return;
        introRunning = false;
        document.removeEventListener('keydown', onKey);
        hideBoot();
      });
    }
    document.addEventListener('keydown', onKey);
    if (skipBtn) skipBtn.onclick = function (e) { e.stopPropagation(); finish(); };
    var cv = $('#sandbox-canvas');
    if (cv) cleanSandbox = playIntroSandbox(cv, toTunnel);
    if (!cleanSandbox) { toTunnel(); return; } // no WebGL: go straight to the tunnel
  }

  // ---------- toast ----------
  var toastTimer = null;
  function toast(msg) {
    var el = $('#cc-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cc-toast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;bottom:calc(var(--dock-h) + 18px);transform:translateX(-50%);z-index:900;' +
        'background:var(--bg-2);border:1px solid var(--acc);color:var(--acc);padding:10px 14px;' +
        'font-family:var(--mono);font-size:10.5px;letter-spacing:0.1em;text-transform:uppercase;' +
        'box-shadow:var(--shadow);pointer-events:none;opacity:0;transition:opacity 0.2s ease;max-width:calc(100vw - 32px);text-align:center;';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.style.opacity = '0'; }, 2200);
  }

  // ---------- theme ----------
  function applyTheme(t, silent) {
    var name = t === 'paper' ? 'paper' : 'dark';
    document.documentElement.setAttribute('data-theme', name);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', name === 'paper' ? '#e9e5d8' : '#070806');
    var btn = $('#theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', name === 'paper' ? 'true' : 'false');
      btn.title = name === 'paper' ? 'Switch to lights off (T)' : 'Switch to lights on (T)';
    }
    if (deepField) deepField.setTheme(name === 'paper');
    if (!silent) store('cc_theme', name);
    return name;
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') === 'paper' ? 'paper' : 'dark';
    var next = applyTheme(cur === 'paper' ? 'dark' : 'paper');
    sfx.click();
    toast(next === 'paper' ? 'LAB LIGHTS ON' : 'LAB LIGHTS OFF');
    return next;
  }

  // ---------- LED boards ----------
  var ledFlow = null;

  // Hero board: a GitHub-style contribution matrix that rolls forever. 7 rows
  // of rounded squares in GitHub's five dark greens. Cells land in a diagonal
  // wave (column + row stagger, small overshoot), then the whole grid scrolls
  // left at a steady speed. Columns wrap from left to right and flash bright
  // green as they enter, so the motion never stops and has no seam.
  var GH_LEVELS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];
  var GH_LAND = '#56d364';
  var GH_CANVAS = '#0d1117';
  var GH_TEXT = '#7d8590';

  function ghRgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function ghMix(a, b, t) {
    var A = ghRgb(a), B = ghRgb(b);
    return 'rgb(' + Math.round(A[0] + (B[0] - A[0]) * t) + ',' + Math.round(A[1] + (B[1] - A[1]) * t) + ',' + Math.round(A[2] + (B[2] - A[2]) * t) + ')';
  }
  function ghBack(x) {
    var c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }
  function ghRR(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
    ctx.fill();
  }
  // 5x7 bitmap glyphs. A message letter becomes a block of bright green cells.
  var GH_FONT = {
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
    C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
    D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
    E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
    F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
    G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
    H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
    I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
    J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
    K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
    L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
    M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
    N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
    O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
    W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
    X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
    Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
    '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100']
  };
  // Build one period of the scrolling strip: the message in bright cells,
  // with quiet random activity around it so it still looks like a heat map.
  // Each letter is 5 cells wide plus 1 gap column. Returns { levels, cols }.
  function matrixLevels(seed, rows, text) {
    var h = (seed >>> 0) || 1;
    function rnd() {
      h ^= h << 13; h >>>= 0;
      h ^= h >> 17;
      h ^= h << 5; h >>>= 0;
      return h / 4294967296;
    }
    var msg = String(text || '').toUpperCase();
    var cols = Math.max(1, msg.length * 6), arr = [];
    for (var c = 0; c < cols; c++) {
      var glyph = GH_FONT[msg.charAt(Math.floor(c / 6))] || null;
      var gi = c % 6;
      for (var r = 0; r < rows; r++) {
        if (glyph && gi < 5 && r < 7 && glyph[r].charAt(gi) === '1') { arr.push(4); continue; }
        var q = rnd();
        arr.push(q < 0.28 ? 1 : q < 0.4 ? 2 : 0);
      }
    }
    return { levels: arr, cols: cols };
  }

  function initLed() {
    var canvas = $('#led-main');
    if (!canvas || !canvas.getContext) return;
    var cfg = DATA.matrix || {};
    var cols = cfg.weeks || 53, rows = 7;
    var strip = matrixLevels(cfg.seed || 2021, rows, cfg.message || 'CODE CLUB // MLRIT');
    var levels = strip.levels, dataCols = strip.cols;
    var months = cfg.months || [];
    var days = cfg.days || ['Mon', 'Wed', 'Fri'];
    var legend = cfg.legend || ['Less', 'More'];

    var SLOT = 20, CELL = 16, RAD = 3.5;
    var PAD_L = 38, PAD_T = 28, PAD_R = 12, PAD_B = 30;
    var gridW = cols * SLOT - 4, gridH = rows * SLOT - 4;
    var W = PAD_L + gridW + PAD_R, H = PAD_T + gridH + PAD_B;
    var SS = 2;
    canvas.width = W * SS;
    canvas.height = H * SS;
    canvas.style.aspectRatio = W + ' / ' + H;
    var ctx = canvas.getContext('2d');
    ctx.setTransform(SS, 0, 0, SS, 0, 0);

    var REVEAL = 560, STAGGER = 22, ROW_STAGGER = 14;
    var ROLL_START = 2000, SPEED = 52; // roll starts after the reveal wave; the message crosses in about 20 s
    var FLASH = 700, ROW_DELAY = 40, PERIOD = dataCols * SLOT;
    var MONO = '10px "JetBrains Mono", ui-monospace, monospace';

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = GH_CANVAS;
      ctx.fillRect(0, 0, W, H);

      // month labels
      ctx.font = MONO;
      ctx.fillStyle = GH_TEXT;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      for (var mi = 0; mi < months.length; mi++) {
        var mc = Math.round(mi * (cols - 4) / Math.max(1, months.length - 1));
        ctx.fillText(months[mi], PAD_L + mc * SLOT, PAD_T - 12);
      }
      // weekday labels
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (var di = 0; di < days.length; di++) {
        if (!days[di]) continue;
        var dr = di * 2;
        if (dr < rows) ctx.fillText(days[di], PAD_L - 8, PAD_T + dr * SLOT + CELL / 2);
      }

      // cells: a strip that scrolls left forever. Draw one spare column on each
      // side from the same levels, so a column leaving the left edge and the
      // same column entering the right edge are two separate draws: no jump.
      ctx.save();
      ctx.beginPath();
      ctx.rect(PAD_L, PAD_T, gridW, gridH);
      ctx.clip();
      // Unbounded scroll in pixels. The fractional part moves the columns;
      // the integer part selects which message column to show. This keeps
      // the motion continuous with no jump when the strip wraps.
      var offPx = Math.max(0, t - ROLL_START) * SPEED / 1000;
      var slotOff = offPx % SLOT;
      var colBase = Math.floor(offPx / SLOT);
      for (var ci = -1; ci <= cols; ci++) {
        var p = ci * SLOT - slotOff;
        if (p > gridW || p < -SLOT) continue;
        var c = ((colBase + ci) % dataCols + dataCols) % dataCols;
        // how long ago this column came in from the right edge
        var since = p <= gridW - 2 ? (gridW - 2 - p) / SPEED * 1000 : -1;
        var x = PAD_L + p;
        for (var r = 0; r < rows; r++) {
          var lvl = levels[c * rows + r];
          var y = PAD_T + r * SLOT;
          var pin = Math.max(0, Math.min(1, (t - (Math.max(0, ci) * STAGGER + r * ROW_STAGGER)) / REVEAL));
          if (pin <= 0) continue;
          // flash: 1 at the moment a column enters from the right, fading to 0
          var flash = lvl !== 0 && since >= 0 ? Math.max(0, 1 - Math.max(0, since - r * ROW_DELAY) / FLASH) : 0;
          var alpha = Math.min(pin * 1.6, 1);
          var s = 1, fill;
          if (lvl === 0) {
            fill = GH_LEVELS[0];
          } else {
            s = 0.2 + 0.8 * ghBack(pin);
            // mix 0 = bright land green, 1 = settled level colour
            var mix = pin < 1 ? pin : (flash > 0 ? 1 - flash : 1);
            fill = mix < 1 ? ghMix(GH_LAND, GH_LEVELS[lvl], mix) : GH_LEVELS[lvl];
          }
          var size = CELL * s;
          var bx = x + (SLOT - size) / 2, by = y + (SLOT - size) / 2;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = fill;
          ghRR(ctx, bx, by, size, size, RAD * s);
        }
      }
      ctx.restore();
      ctx.globalAlpha = 1;

      // legend: Less [] [] [] [] [] More
      ctx.font = MONO;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillStyle = GH_TEXT;
      var ly = PAD_T + gridH + 15;
      ctx.fillText(legend[1], W - PAD_R, ly);
      var moreW = ctx.measureText(legend[1]).width;
      var sq = 10, gap = 3;
      var sx = W - PAD_R - moreW - 10 - (5 * sq + 4 * gap);
      for (var k = 0; k < 5; k++) {
        ctx.fillStyle = GH_LEVELS[k];
        ghRR(ctx, sx + k * (sq + gap), ly - sq / 2, sq, sq, 2);
      }
      ctx.fillStyle = GH_TEXT;
      ctx.fillText(legend[0], sx - 8, ly);
    }

    if (reducedMotion()) { draw(ROLL_START); return; }
    var raf = 0, t0 = 0, running = false;
    function frame(now) {
      if (!t0) t0 = now;
      draw(now - t0);
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running || document.hidden) return;
      running = true; t0 = 0;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) start(); else stop(); });
      }, { threshold: 0.05 }).observe(canvas);
    } else start();
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  }
  // The track screen: an offscreen LED board feeds the 3D device texture.
  // If WebGL is missing, the flat LED strip in the dialog takes over.
  function initFlowBoard() {
    var def = 'CODE CLUB // PICK A TRACK';
    ledFlow = new LedBoard(document.createElement('canvas'), 32, 9);
    ledFlow.setStatic(def);
    var pc = $('#pult-canvas');
    pult = pc ? createPult(pc, ledFlow) : null;
    if (pult) return;
    document.body.classList.add('no-pult');
    var fb = $('#led-flow');
    if (fb && fb.getContext) {
      ledFlow = new LedBoard(fb, 32, 9);
      ledFlow.setStatic(def);
    }
  }

  // ============================================================
  // WebGL 1: DEEP FIELD — Abyme-style endless fall (full-screen shader)
  // A fall through glowing rings. Each ring is one world (one lab event).
  // No libraries: one full-screen quad and one fragment shader.
  // ============================================================
  var DEEP_VS = 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }';
  var DEEP_FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform vec2 uRes; uniform float uTime; uniform float uZ; uniform float uKick; uniform vec2 uPtr; uniform float uPaper; uniform vec2 uCenter;',
    'float h1(float n){ return fract(sin(n * 91.3458 + 1.7) * 47453.5453); }',
    'void main(){',
    '  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;',
    '  p -= uCenter;',
    // hand-held camera: slow roll and sway, plus pointer look-around
    '  float roll = sin(uTime * 0.17) * 0.05 + sin(uTime * 0.07) * 0.03;',
    '  float cr = cos(roll), sr = sin(roll);',
    '  p = mat2(cr, -sr, sr, cr) * p;',
    '  p.x += sin(uTime * 0.31) * 0.012 + uPtr.x * 0.045;',
    '  p.y += cos(uTime * 0.23) * 0.014 + uPtr.y * 0.045;',
    '  float d = length(p);',
    '  float ang = atan(p.y, p.x);',
    '  float K = 2.35;',
    '  float L = log(max(d, 0.0004)) * K - uZ;',
    '  float f = fract(L);',
    '  float id = floor(L);',
    '  vec3 bg = mix(vec3(0.027, 0.031, 0.024), vec3(0.914, 0.898, 0.847), uPaper);',
    '  vec3 green = mix(vec3(0.36, 1.0, 0.0), vec3(0.13, 0.45, 0.0), uPaper);',
    '  vec3 gold = mix(vec3(1.0, 0.78, 0.44), vec3(0.62, 0.42, 0.06), uPaper);',
    '  vec3 pale = mix(vec3(0.94, 1.0, 0.88), vec3(0.08, 0.13, 0.05), uPaper);',
    '  vec3 glow = vec3(0.0);',
    '  float vis = smoothstep(0.015, 0.09, d) * (1.0 - smoothstep(0.62, 1.05, d));',
    // rings: every ring is one night. Gate rings carry tick marks.
    '  float h = h1(id * 1.37 + 3.1);',
    '  float gate = step(0.72, h1(id * 3.9 + 0.7));',
    '  vec3 rc = h > 0.84 ? gold : (h > 0.66 ? mix(green, pale, 0.6) : green);',
    '  float ra = abs(f - 0.5);',
    '  float line = smoothstep(0.028, 0.0, ra) * 1.15 + exp(-ra * 16.0) * 0.24;',
    '  float dash = 1.0;',
    '  if (h1(id + 5.7) < 0.32) dash = smoothstep(0.35, 0.55, 0.5 + 0.5 * sin(ang * (5.0 + floor(h1(id + 2.2) * 9.0)) + id * 2.0 + uTime * 0.25));',
    '  float ticks = gate * smoothstep(0.010, 0.0, abs(f - 0.36)) * step(0.5, fract(ang * 2.5465 + id * 0.13)) * 0.55;',
    // rings brighten as they rush past the camera edge
    '  float edge = smoothstep(0.66, 1.02, d);',
    '  float pulse = 0.85 + 0.15 * sin(uTime * 1.4 + id * 1.7);',
    '  glow += rc * (line + ticks) * dash * (0.35 + 0.65 * h1(id + 9.2)) * (0.62 + 0.85 * edge) * vis * pulse;',
    // lamp orbs riding the rings
    '  float r = exp((id + 0.5 + uZ) / K);',
    '  float a = 6.2831 * h1(id + 0.33) + uTime * 0.12 * (h1(id + 4.4) - 0.5);',
    '  vec2 lp = vec2(cos(a), sin(a)) * r;',
    '  float dl = length(p - lp);',
    '  vec3 lc = h1(id + 7.7) > 0.45 ? gold : pale;',
    '  float lv = smoothstep(0.02, 0.10, r) * (1.0 - smoothstep(0.55, 0.95, r));',
    '  glow += lc * (exp(-dl * dl * 2000.0) * 0.8 + exp(-dl * dl * 22000.0) * 1.5) * lv * (0.75 + 0.25 * sin(uTime * 2.0 + id)) * (0.62 + 0.6 * edge);',
    // dust motes: streaks that fly outward through depth bins. This is the speed cue.
    '  float DS = 0.40;',
    '  float il0 = floor(L / DS);',
    '  for (int j = -1; j <= 1; j++) {',
    '    float lid = il0 + float(j);',
    '    float lc2 = (lid + 0.15 + 0.7 * h1(lid * 3.17 + 0.4)) * DS;',
    '    float r2 = exp((lc2 + uZ) / K);',
    '    float fv = smoothstep(0.03, 0.12, r2) * (1.0 - smoothstep(0.72, 1.10, r2));',
    '    if (fv > 0.001) {',
    '      float N = 12.0;',
    '      float ia0 = floor((ang + 3.14159) / 6.2831 * N);',
    '      for (int k = -1; k <= 1; k++) {',
    '        float ia = ia0 + float(k);',
    '        float hs = h1(lid * 17.31 + ia * 5.11);',
    '        float hs2 = h1(lid * 7.77 + ia * 2.31);',
    '        if (hs > 0.42) {',
    '          float a0 = ((ia + 0.25 + 0.5 * hs2) / N) * 6.2831 - 3.14159;',
    '          vec2 dir = vec2(cos(a0), sin(a0));',
    '          vec2 tng = vec2(-dir.y, dir.x);',
    '          vec2 rel = (d * vec2(cos(ang), sin(ang)) - dir * r2) / max(r2, 0.0001);',
    '          float w2 = 0.005 + 0.006 * hs2;',
    '          float ln = 0.02 + 0.07 * hs2;',
    '          float m2 = smoothstep(w2, 0.0, abs(dot(rel, dir))) * smoothstep(ln, 0.0, abs(dot(rel, tng)));',
    '          glow += (hs2 > 0.72 ? pale : green) * m2 * fv * (0.30 + 0.55 * hs2);',
    '        }',
    '      }',
    '    }',
    '  }',
    // far stars
    '  vec2 gp = p * 90.0;',
    '  vec2 sq = floor(gp);',
    '  float st2 = h1(sq.x * 7.3 + sq.y * 13.1);',
    '  float sdot = smoothstep(0.11, 0.0, length(fract(gp) - 0.5));',
    '  glow += pale * step(0.986, st2) * sdot * (0.30 + 0.30 * sin(uTime * 1.4 + st2 * 70.0)) * vis;',
    // dark tunnel mouth and a soft core
    '  float mouth = smoothstep(0.05, 0.10, d);',
    '  glow += mix(green, pale, 0.5) * exp(-d * d * 26.0) * 0.26 * mouth;',
    // pass-through wave: one ring just went by
    '  float wr = (1.0 - uKick) * 1.05;',
    '  glow += green * exp(-(d - wr) * (d - wr) * 130.0) * uKick * 0.8;',
    '  vec3 col = bg * (1.0 - 0.5 * (1.0 - uPaper) * smoothstep(0.14, 0.0, d));',
    // dark theme: light adds up. paper theme: the same light prints as dark ink.
    '  float gi = clamp(max(glow.r, max(glow.g, glow.b)), 0.0, 1.0);',
    '  vec3 ink = glow / max(max(glow.r, max(glow.g, glow.b)), 0.0001);',
    '  col = mix(col + glow, mix(bg, ink, gi), uPaper);',
    '  vec2 q = gl_FragCoord.xy / uRes - 0.5;',
    '  col *= 1.0 - (0.5 - 0.32 * uPaper) * smoothstep(0.55, 1.0, length(q) * 1.42);',
    '  col += (h1(gl_FragCoord.x * 0.73 + gl_FragCoord.y * 1.31) - 0.5) * (2.0 / 255.0);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  function glProgram(gl, vsSrc, fsSrc) {
    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, vsSrc), fs = sh(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    var p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    gl.useProgram(p);
    return p;
  }
  function glContext(canvas, opts) {
    try {
      return canvas.getContext('webgl', opts || {}) || canvas.getContext('experimental-webgl', opts || {});
    } catch (e) { return null; }
  }

  var deepField = null;

  function createDeepField(canvas, opts) {
    var gl = glContext(canvas, { antialias: false, alpha: false, powerPreference: 'low-power' });
    var U = null;
    if (gl) {
      var prog = glProgram(gl, DEEP_VS, DEEP_FS);
      if (!prog) {
        gl = null;
      } else {
        var buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        var loc = gl.getAttribLocation(prog, 'a');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        U = {};
        ['uRes', 'uTime', 'uZ', 'uKick', 'uPtr', 'uPaper', 'uCenter'].forEach(function (n) {
          U[n] = gl.getUniformLocation(prog, n);
        });
      }
    }

    var total = opts.total || 28;
    var travel = opts.travel || 15;      // rings crossed while the stage is pinned
    var events = opts.events || [];
    var els = opts.els || {};
    var ticks = els.rail ? Array.prototype.slice.call(els.rail.children) : [];
    if (els.totalEl) els.totalEl.textContent = pad(total, 2);
    var st = {
      paper: 0, progress: 0, extra: 0, drift: 0, time: 0, kick: 0, vel: 0, boost: 0,
      px: 0, py: 0, tx: 0, ty: 0, visible: true, dirty: true, last: 0, lt: 0, paused: false,
      world: 0, dragging: false, ly: 0, moved: 0
    };

    function worldOf(z) { return (((Math.floor(z) % total) + total) % total) + 1; }
    function depth() {
      return st.progress * travel + st.extra + (reducedMotion() ? 0 : st.drift);
    }

    // The label card names the ring you are in. Each ring maps to one lab event.
    function showWorld(w, first) {
      st.world = w;
      var ev = events.length ? events[(w - 1) % events.length] : null;
      if (els.worldEl) els.worldEl.textContent = pad(w, 2);
      if (els.countEl) els.countEl.textContent = pad(w, 2) + ' of ' + total;
      if (els.evEl) els.evEl.textContent = ev ? ev.title : 'NIGHT ' + pad(w, 2);
      if (els.metaEl) els.metaEl.textContent = ev ? (ev.day + ' ' + ev.mon + ' // ' + ev.type + ' // ' + (ev.archived ? 'ARCHIVED' : ev.status)) : '';
      ticks.forEach(function (t, i) {
        t.classList.toggle('is-on', i + 1 === w);
        t.classList.toggle('is-past', i + 1 < w);
        if (i + 1 === w) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      });
      if (els.nowEl) {
        els.nowEl.classList.remove('is-new');
        void els.nowEl.offsetWidth;
        els.nowEl.classList.add('is-new');
      }
      if (!first) { st.kick = 1; sfx.tick(); }
    }

    function resize() {
      if (!gl) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      var cw = Math.round(w * dpr), ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      gl.viewport(0, 0, cw, ch);
      st.dirty = true;
    }
    function draw() {
      var reduced = reducedMotion();
      var z = depth();
      if (gl) {
        gl.uniform2f(U.uRes, canvas.width, canvas.height);
        gl.uniform1f(U.uTime, reduced ? 0 : st.time);
        gl.uniform1f(U.uZ, z);
        gl.uniform1f(U.uKick, reduced ? 0 : st.kick);
        gl.uniform2f(U.uPtr, reduced ? 0 : st.px, reduced ? 0 : st.py);
        gl.uniform1f(U.uPaper, st.paper);
        // wide screens: the tunnel sits right of the text column (the intro tunnel stays centred)
        if (opts.centered) gl.uniform2f(U.uCenter, 0.0, 0.0);
        else gl.uniform2f(U.uCenter, canvas.clientWidth > 760 ? 0.07 : 0.0, canvas.clientWidth > 760 ? 0.02 : 0.05);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      st.dirty = false;
      var w = worldOf(z);
      if (w !== st.world) showWorld(w, false);
    }
    function loop(now) {
      requestAnimationFrame(loop);
      if (st.paused || !st.visible || document.hidden) { st.last = 0; return; }
      var dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 0;
      st.last = now;
      if (reducedMotion()) { if (st.dirty) draw(); return; }
      st.time += dt;
      st.drift += dt * 0.10;
      // drag inertia: a flick keeps falling, then slows down
      if (!st.dragging && st.vel) {
        st.extra += st.vel * dt;
        st.vel *= Math.exp(-2.6 * dt);
        if (Math.abs(st.vel) < 0.02) st.vel = 0;
      }
      // rail jump: fall fast, then ease into the chosen ring
      if (st.boost) {
        var cap = (7 + Math.abs(st.boost) * 3) * dt;
        var step = Math.abs(st.boost) <= cap ? st.boost : (st.boost > 0 ? cap : -cap);
        st.extra += step;
        st.boost -= step;
      }
      if (st.kick > 0) st.kick = Math.max(0, st.kick - dt * 2.6);
      st.px += (st.tx - st.px) * 0.06;
      st.py += (st.ty - st.py) * 0.06;
      draw();
    }
    function stepBy(n) {
      var z = depth();
      var dz = Math.floor(z) + n - z + 0.02;
      if (reducedMotion()) { st.extra += dz; st.kick = 0; draw(); return; }
      st.vel = 0;
      st.boost = dz;
    }
    function fallTo(w) {
      w = Math.max(1, Math.min(total, w));
      var z = depth();
      var d = ((w - worldOf(z)) + total) % total;
      if (d === 0) d = total;
      var delta = d - (z - Math.floor(z)) + 0.02;
      if (reducedMotion()) { st.extra += delta; st.kick = 0; draw(); return; }
      st.vel = 0;
      st.boost = delta;
    }

    resize();
    showWorld(worldOf(0), true);
    draw();
    requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { st.visible = en.isIntersecting; });
      }, { threshold: 0.02 }).observe(opts.observeEl || canvas);
    }
    document.addEventListener('pointermove', function (e) {
      if (!st.visible) return;
      var r = canvas.getBoundingClientRect();
      if (!r.width) return;
      st.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      st.ty = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - 0.5) * 2));
    }, { passive: true });
    // drag up to fall forward, drag down to fall back. A flick keeps going.
    canvas.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      st.dragging = true; st.ly = e.clientY; st.lt = 0; st.moved = 0; st.vel = 0; st.boost = 0;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      try { canvas.focus({ preventScroll: true }); } catch (err) { canvas.focus(); }
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!st.dragging || reducedMotion()) return;
      var dy = e.clientY - st.ly;
      if (!dy) return;
      var now = performance.now();
      var dtm = st.lt ? Math.max(8, now - st.lt) / 1000 : 0.016;
      st.lt = now; st.ly = e.clientY; st.moved += Math.abs(dy);
      var dz = -dy * 0.012;
      st.extra += dz;
      st.vel = st.vel * 0.55 + (dz / dtm) * 0.45;
      st.vel = Math.max(-14, Math.min(14, st.vel));
    });
    canvas.addEventListener('pointerup', function () {
      if (!st.dragging) return;
      st.dragging = false; st.lt = 0;
      if (reducedMotion()) { st.vel = 0; draw(); }
    });
    canvas.addEventListener('pointercancel', function () { st.dragging = false; st.lt = 0; st.vel = 0; });
    canvas.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); stepBy(1); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); stepBy(-1); }
      else if (e.key === 'Enter' || e.key === ' ') {
        if (els.openEl) { e.preventDefault(); els.openEl.click(); }
      }
    });
    if (els.rail) {
      els.rail.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.deep__tick') : null;
        if (!b) return;
        sfx.click();
        fallTo(parseInt(b.getAttribute('data-w'), 10));
      });
    }

    return {
      hasGL: !!gl,
      world: function () { return st.world; },
      fallTo: fallTo,
      pause: function () { st.paused = true; },
      resume: function () { st.paused = false; st.dirty = true; },
      reset: function () {
        st.progress = 0; st.extra = 0; st.drift = 0; st.vel = 0; st.boost = 0; st.kick = 0;
        st.px = 0; st.py = 0; st.world = 0;
        showWorld(worldOf(0), true);
        draw();
      },
      setProgress: function (p) { st.progress = p; st.dirty = true; },
      setTheme: function (paper) { st.paper = paper ? 1 : 0; st.dirty = true; },
      resize: resize
    };
  }

  function initDeep() {
    var canvas = $('#deep-canvas');
    if (!canvas) return;
    var total = DATA.club.warmOf;
    var rail = $('#deep-rail');
    if (rail) {
      var html = '';
      for (var i = 1; i <= total; i++) {
        var ev = DATA.events.length ? DATA.events[(i - 1) % DATA.events.length] : null;
        html += '<li><button class="deep__tick" type="button" data-w="' + i + '" aria-label="Fall to ring ' + pad(i, 2) + (ev ? ': ' + esc(ev.title) : '') + '" title="RING ' + pad(i, 2) + (ev ? ' // ' + esc(ev.title) : '') + '"></button></li>';
      }
      rail.innerHTML = html;
    }
    var openEl = $('#deep-open');
    // Open the ring's night in the mission log and flash its row.
    function openWorld(w) {
      var idx = DATA.events.length ? (w - 1) % DATA.events.length : -1;
      evFilter = 'all';
      renderTabs();
      renderEvents();
      var list = $('#ev-list');
      var row = idx >= 0 && list && list.children ? list.children[idx] : null;
      if (row) {
        row.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
        row.classList.remove('is-hit');
        void row.offsetWidth;
        row.classList.add('is-hit');
        setTimeout(function () { row.classList.remove('is-hit'); }, 2400);
      } else {
        var evSec = document.getElementById('events');
        if (evSec) evSec.scrollIntoView();
      }
    }
    deepField = createDeepField(canvas, {
      total: total, travel: 15, events: DATA.events, observeEl: canvas.parentNode,
      els: {
        countEl: $('#deep-count'), worldEl: $('#deep-world'), totalEl: $('#deep-total'),
        evEl: $('#deep-ev'), metaEl: $('#deep-meta'), nowEl: $('#deep-now'), rail: rail, openEl: openEl
      }
    });
    if (!deepField.hasGL) document.body.classList.add('no-field');
    if (openEl) openEl.addEventListener('click', function (e) {
      e.preventDefault();
      if (!deepField) return;
      sfx.ok();
      openWorld(deepField.world());
    });
  }

  // ============================================================
  // 04 FIELD LOG — the build spiral
  // An endless 3D helix of captures around one spine. Scroll falls
  // through it. Drag in any direction: up/down falls, left/right
  // turns it, with inertia. Every visible tile is a button.
  // ============================================================
  var spiral = null;

  function initSpiral() {
    var root = $('#spiral'), scene = $('#spiral-scene'), axis = $('#spiral-axis'), cap = $('#spiral-cap');
    if (!root || !scene || !axis || !DATA.captures.length) return;
    var pool = $$('.orb', axis);
    if (pool.length < 2) return;
    var N = DATA.captures.length, M = pool.length;
    var A = Math.PI * 2 / N;             // one full turn every N tiles
    var TRAVEL = 6;                      // tiles crossed while the stage is pinned
    var SPIN = 0.85;                     // extra turn while pinned
    var pitch = 190, R = 250;
    var els = { code: $('#spiral-cap-code'), title: $('#spiral-cap-title'), sub: $('#spiral-cap-sub'), count: $('#spiral-count') };
    var st = {
      progress: 0, extra: 0, velT: 0, boost: 0, spinExtra: 0, vSpin: 0,
      dragging: false, lx: 0, ly: 0, lt: 0, moved: 0, visible: true, dirty: true, last: 0, sel: -1
    };

    function measure() {
      var cs = getComputedStyle(scene);
      pitch = parseFloat(cs.getPropertyValue('--pitch')) || 190;
      var w = pool[0].offsetWidth || 300;
      R = Math.round(w * 0.84);
      st.dirty = true;
    }

    function select(i, silent) {
      i = ((i % N) + N) % N;
      if (st.sel === i) return;
      st.sel = i;
      pool.forEach(function (b) { b.classList.toggle('is-on', parseInt(b.getAttribute('data-i'), 10) === i); });
      var c = DATA.captures[i];
      if (els.code) els.code.textContent = c.code;
      if (els.title) els.title.textContent = c.title;
      if (els.sub) els.sub.textContent = c.sub;
      if (els.count) els.count.textContent = pad(i + 1, 2) + ' / ' + pad(N, 2);
      if (cap) {
        cap.classList.remove('is-new');
        void cap.offsetWidth;
        cap.classList.add('is-new');
      }
      if (!silent) sfx.click();
    }

    function render() {
      var tt = st.progress * TRAVEL + st.extra;
      var frac = tt - Math.floor(tt);
      var spin = st.progress * SPIN + st.spinExtra;
      var lim = scene.clientHeight / 2 + pitch * 2.1;
      for (var j = 0; j < M; j++) {
        var b = pool[j];
        var raw = j - frac;
        var u = raw - Math.floor(raw / M) * M;       // 0 .. M, wraps endlessly
        var v = u - (M - 1) / 2;
        var y = v * pitch;
        var show = Math.abs(y) < lim;
        if (b._show !== show) {
          b._show = show;
          b.style.visibility = show ? 'visible' : 'hidden';
          b.tabIndex = show ? 0 : -1;
          if (show) b.removeAttribute('aria-hidden'); else b.setAttribute('aria-hidden', 'true');
        }
        if (!show) continue;
        var th = v * A + spin;
        var cs = Math.cos(th);
        b.style.transform = 'translate(-50%, -50%) translate3d(0,' + y.toFixed(1) + 'px,0) rotateY(' + th.toFixed(4) + 'rad) translateZ(' + R + 'px)';
        b.style.opacity = (0.34 + 0.66 * (0.5 + 0.5 * cs)).toFixed(3);
      }
      st.dirty = false;
    }

    function loop(now) {
      requestAnimationFrame(loop);
      if (!st.visible || document.hidden) { st.last = 0; return; }
      var dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 0;
      st.last = now;
      if (reducedMotion()) { if (st.dirty) render(); return; }
      var moving = false;
      if (!st.dragging) {
        if (st.velT) { st.extra += st.velT * dt; st.velT *= Math.exp(-2.8 * dt); if (Math.abs(st.velT) < 0.01) st.velT = 0; moving = true; }
        if (st.vSpin) { st.spinExtra += st.vSpin * dt; st.vSpin *= Math.exp(-2.8 * dt); if (Math.abs(st.vSpin) < 0.01) st.vSpin = 0; moving = true; }
      }
      if (st.boost) {
        var capT = (5 + Math.abs(st.boost) * 2.5) * dt;
        var sT = Math.abs(st.boost) <= capT ? st.boost : (st.boost > 0 ? capT : -capT);
        st.extra += sT; st.boost -= sT; moving = true;
      }
      if (moving) st.dirty = true;
      if (st.dirty) render();
    }

    function stepT(n) {
      var tt = st.progress * TRAVEL + st.extra;
      var d = Math.floor(tt + 0.0001) + n - tt + 0.02;
      if (reducedMotion()) { st.extra += d; st.dirty = true; return; }
      st.velT = 0;
      st.boost = d;
    }

    // drag in any direction: up/down falls through the helix, left/right turns it
    scene.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      st.dragging = true; st.lx = e.clientX; st.ly = e.clientY; st.lt = 0; st.moved = 0;
      st.velT = 0; st.vSpin = 0; st.boost = 0;
      scene.classList.add('is-drag');
      try { scene.focus({ preventScroll: true }); } catch (err) { /* ignore */ }
    });
    window.addEventListener('pointermove', function (e) {
      if (!st.dragging) return;
      var dx = e.clientX - st.lx, dy = e.clientY - st.ly;
      if (!dx && !dy) return;
      st.lx = e.clientX; st.ly = e.clientY;
      st.moved += Math.abs(dx) + Math.abs(dy);
      if (reducedMotion()) return;
      var now = performance.now();
      var dtm = st.lt ? Math.max(8, now - st.lt) / 1000 : 0.016;
      st.lt = now;
      var dt = -dy / pitch;
      var ds = dx * 0.006;
      st.extra += dt;
      st.spinExtra += ds;
      st.velT = Math.max(-9, Math.min(9, st.velT * 0.55 + (dt / dtm) * 0.45));
      st.vSpin = Math.max(-7, Math.min(7, st.vSpin * 0.55 + (ds / dtm) * 0.45));
      st.dirty = true;
    });
    function endDrag() {
      if (!st.dragging) return;
      st.dragging = false; st.lt = 0;
      scene.classList.remove('is-drag');
    }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', function () { endDrag(); st.velT = 0; st.vSpin = 0; });
    axis.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.orb') : null;
      if (!b) return;
      if (st.moved > 6) { st.moved = 0; return; }     // a drag is not a pick
      select(parseInt(b.getAttribute('data-i'), 10));
    });
    axis.addEventListener('focusin', function (e) {
      var b = e.target.closest ? e.target.closest('.orb') : null;
      if (b) select(parseInt(b.getAttribute('data-i'), 10), true);
    });
    scene.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); stepT(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); stepT(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); if (!reducedMotion()) st.vSpin = Math.min(7, st.vSpin + 2.4); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); if (!reducedMotion()) st.vSpin = Math.max(-7, st.vSpin - 2.4); }
      st.moved = 0;
    });

    measure();
    select(0, true);
    render();
    requestAnimationFrame(loop);
    window.addEventListener('resize', measure);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { st.visible = en.isIntersecting; if (st.visible) st.dirty = true; });
      }, { threshold: 0.02 }).observe(root);
    }
    spiral = {
      setProgress: function (p) {
        if (st.progress !== p) { st.progress = p; st.dirty = true; }
      }
    };
  }

  // ============================================================
  // COUNCIL — dust hologram badges
  // Each badge is a pixel identicon made of dust. Pass the cursor
  // through it and the dots blow apart, then drift back home.
  // ============================================================
  function initHolo() {
    var canvases = $$('.member__avatar .holo');
    if (!canvases.length || !holoCells.length) return;
    var SIZE = 76, CELL = SIZE / 7, OFF = CELL;
    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var badges = [], raf = 0, lastT = 0;

    canvases.forEach(function (cv) {
      var idx = parseInt(cv.getAttribute('data-holo'), 10) || 0;
      var cells = holoCells[idx] || [];
      if (!cv.getContext) return;
      cv.width = SIZE * DPR; cv.height = SIZE * DPR;
      var b = { canvas: cv, ctx: cv.getContext('2d'), dots: [], moving: false, hot: false };
      cells.forEach(function (c) {
        var bx = OFF + c.x * CELL, by = OFF + c.y * CELL;
        for (var gy = 0; gy < 4; gy++) {
          for (var gx = 0; gx < 4; gx++) {
            var hx = bx + CELL * (0.16 + gx * 0.215), hy = by + CELL * (0.16 + gy * 0.215);
            b.dots.push({ hx: hx, hy: hy, x: hx, y: hy, vx: 0, vy: 0, r: 0.9 + ((gx + gy + c.x) & 1) * 0.3 });
          }
        }
      });
      badges.push(b);
    });

    function draw(b, time) {
      var ctx = b.ctx;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.fillStyle = '#66ff00';
      for (var i = 0; i < b.dots.length; i++) {
        var d = b.dots[i];
        ctx.globalAlpha = b.hot ? 0.68 + 0.32 * Math.sin(time * 3.4 + d.hx * 0.45 + d.hy * 0.3) : 0.92;
        ctx.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
      }
      ctx.globalAlpha = 1;
    }
    function step(b, dt) {
      var moving = false, dots = b.dots;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.vx += ((d.hx - d.x) * 70 - d.vx * 7.5) * dt;
        d.vy += ((d.hy - d.y) * 70 - d.vy * 7.5) * dt;
        d.vx = Math.max(-420, Math.min(420, d.vx));
        d.vy = Math.max(-420, Math.min(420, d.vy));
        d.x += d.vx * dt; d.y += d.vy * dt;
        if (Math.abs(d.hx - d.x) > 0.12 || Math.abs(d.hy - d.y) > 0.12 || Math.abs(d.vx) + Math.abs(d.vy) > 1.2) moving = true;
      }
      b.moving = moving;
    }
    function loop(now) {
      raf = 0;
      var dt = Math.min(0.033, lastT ? (now - lastT) / 1000 : 0.016);
      lastT = now;
      var more = false;
      for (var i = 0; i < badges.length; i++) {
        var b = badges[i];
        if (!b.moving && !b.hot) continue;
        if (b.moving) step(b, dt);
        draw(b, now / 1000);
        if (b.moving || b.hot) more = true;
      }
      if (more) raf = requestAnimationFrame(loop); else lastT = 0;
    }
    function kick() { if (!raf) { lastT = 0; raf = requestAnimationFrame(loop); } }
    function local(b, e) {
      var r = b.canvas.getBoundingClientRect();
      if (!r.width) return null;
      return { x: (e.clientX - r.left) / r.width * SIZE, y: (e.clientY - r.top) / r.height * SIZE };
    }
    function scatter(b, p, radius, power, burst) {
      for (var i = 0; i < b.dots.length; i++) {
        var d = b.dots[i];
        var dx = d.x - p.x, dy = d.y - p.y;
        var dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
        if (dist > radius) continue;
        var f = burst ? Math.max(0.3, 1 - dist / radius) : 1 - dist / radius;
        d.vx += (dx / dist) * f * power;
        d.vy += (dy / dist) * f * power;
      }
    }
    badges.forEach(function (b) {
      var card = b.canvas.closest ? b.canvas.closest('.member') : null;
      if (!card) return;
      card.addEventListener('pointermove', function (e) {
        if (reducedMotion()) return;
        var p = local(b, e);
        if (!p || p.x < -20 || p.y < -20 || p.x > SIZE + 20 || p.y > SIZE + 20) return;
        b.hot = true;
        scatter(b, p, 20, 150, false);
        b.moving = true;
        kick();
      }, { passive: true });
      card.addEventListener('pointerleave', function () { b.hot = false; kick(); });
      card.addEventListener('pointerdown', function (e) {
        if (reducedMotion()) return;
        var p = local(b, e);
        if (!p || p.x < -26 || p.y < -26 || p.x > SIZE + 26 || p.y > SIZE + 26) return;
        b.hot = true;
        scatter(b, p, 52, 300, true);
        b.moving = true;
        kick();
      });
    });
    badges.forEach(function (b) { draw(b, 0); });
  }

  // ============================================================
  // WebGL 2: LAB DECK — Verdiqt-style 3D handheld device
  // Rounded slab, live dot-matrix screen texture, pad and buttons.
  // Tilt follows the pointer; drag to turn it. No libraries.
  // ============================================================
  var PULT_VS = [
    'attribute vec3 aPos; attribute vec3 aNormal; attribute vec2 aUV; attribute vec3 aColor; attribute float aTex;',
    'uniform mat3 uRot; uniform vec2 uHalf; uniform float uCamZ;',
    'varying vec3 vN; varying vec2 vUV; varying vec3 vC; varying float vT;',
    'void main(){',
    '  vec3 p = uRot * aPos;',
    '  float k = uCamZ / (uCamZ - p.z);',
    '  gl_Position = vec4(p.x * k / uHalf.x, p.y * k / uHalf.y, -p.z * 0.008, 1.0);',
    '  vN = uRot * aNormal; vUV = aUV; vC = aColor; vT = aTex;',
    '}'
  ].join('\n');
  var PULT_FS = [
    'precision mediump float;',
    'uniform sampler2D uTex;',
    'varying vec3 vN; varying vec2 vUV; varying vec3 vC; varying float vT;',
    'void main(){',
    '  if (vT > 0.5) {',
    '    vec4 t = texture2D(uTex, vUV);',
    '    gl_FragColor = vec4(t.rgb * t.a + vec3(0.016, 0.020, 0.012), 1.0);',
    '    return;',
    '  }',
    '  vec3 n = normalize(vN);',
    '  vec3 l1 = normalize(vec3(-0.45, 0.75, 0.55));',
    '  vec3 l2 = normalize(vec3(0.6, -0.3, 0.5));',
    '  float d1 = max(dot(n, l1), 0.0);',
    '  float d2 = max(dot(n, l2), 0.0);',
    '  float rim = pow(1.0 - max(n.z, 0.0), 2.5);',
    '  vec3 col = vC * (0.34 + 0.78 * d1 + 0.22 * d2);',
    '  col += vec3(0.75, 1.0, 0.55) * rim * 0.22;',
    '  vec3 h = normalize(l1 + vec3(0.0, 0.0, 1.0));',
    '  col += vec3(1.0) * pow(max(dot(n, h), 0.0), 28.0) * 0.5;',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  var pult = null;

  function createPult(canvas, led) {
    if (!led || !led.canvas) return null;
    var gl = glContext(canvas, { antialias: true, alpha: true });
    if (!gl) return null;
    var prog = glProgram(gl, PULT_VS, PULT_FS);
    if (!prog) return null;

    var data = [];
    var C = {
      body: [0.38, 0.84, 0.06], side: [0.24, 0.56, 0.05], dark: [0.045, 0.06, 0.035],
      light: [0.905, 0.91, 0.86], mid: [0.30, 0.34, 0.27], green: [0.40, 1.0, 0.10], greenD: [0.2, 0.5, 0.08], white: [1, 1, 1]
    };
    function v(px, py, pz, nx, ny, nz, u, vv, c, tex) {
      data.push(px, py, pz, nx, ny, nz, u, vv, c[0], c[1], c[2], tex ? 1 : 0);
    }
    function outline(w, h, r, seg) {
      var pts = [], cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180], [w / 2 - r, -h / 2 + r, 270]];
      for (var k = 0; k < 4; k++) {
        for (var i = 0; i <= seg; i++) {
          var a = (cs[k][2] + (90 * i) / seg) * Math.PI / 180;
          pts.push([cs[k][0] + Math.cos(a) * r, cs[k][1] + Math.sin(a) * r]);
        }
      }
      return pts;
    }
    function face(cx, cy, z, w, h, r, col, tex) {
      var pts = outline(w, h, r, 4);
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length];
        v(cx, cy, z, 0, 0, 1, 0.5, 0.5, col, tex);
        v(cx + b[0], cy + b[1], z, 0, 0, 1, (b[0] + w / 2) / w, 1 - (b[1] + h / 2) / h, col, tex);
        v(cx + a[0], cy + a[1], z, 0, 0, 1, (a[0] + w / 2) / w, 1 - (a[1] + h / 2) / h, col, tex);
      }
    }
    function prism(cx, cy, w, h, r, zF, zB, col) {
      var pts = outline(w, h, r, 5);
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length];
        var dx = b[0] - a[0], dy = b[1] - a[1];
        var l = Math.sqrt(dx * dx + dy * dy) || 1;
        var nx = dy / l, ny = -dx / l;
        var ax = cx + a[0], ay = cy + a[1], bx = cx + b[0], by = cy + b[1];
        v(ax, ay, zF, nx, ny, 0, 0, 0, C.side, 0); v(bx, by, zF, nx, ny, 0, 0, 0, C.side, 0); v(bx, by, zB, nx, ny, 0, 0, 0, C.side, 0);
        v(ax, ay, zF, nx, ny, 0, 0, 0, C.side, 0); v(bx, by, zB, nx, ny, 0, 0, 0, C.side, 0); v(ax, ay, zB, nx, ny, 0, 0, 0, C.side, 0);
      }
    }
    function disc(cx, cy, z, r, col, seg) {
      seg = seg || 28;
      for (var i = 0; i < seg; i++) {
        var a0 = (i / seg) * Math.PI * 2, a1 = ((i + 1) / seg) * Math.PI * 2;
        v(cx, cy, z, 0, 0, 1, 0, 0, col, 0);
        v(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, z, 0, 0, 1, 0, 0, col, 0);
        v(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, z, 0, 0, 1, 0, 0, col, 0);
      }
    }

    // body slab
    prism(0, 0, 340, 200, 32, 12, -12, C.body);
    face(0, 0, 12.01, 340, 200, 32, C.body);
    // screen bezel + live LED screen
    face(0, 42, 12.3, 300, 100, 16, C.dark);
    face(0, 42, 12.6, 284, 80, 10, C.white, true);
    // big pad
    disc(98, -52, 12.2, 39, C.dark);
    disc(98, -52, 12.6, 34, C.light);
    disc(98, -52, 12.9, 13, C.dark);
    disc(98, -52, 13.1, 9, C.mid);
    // four buttons
    [[-80, -34, C.green], [-42, -34, C.light], [-80, -72, C.mid], [-42, -72, C.greenD]].forEach(function (b) {
      disc(b[0], b[1], 12.2, 14, C.dark);
      disc(b[0], b[1], 12.6, 11, b[2]);
    });
    // speaker dots
    for (var sy = -88; sy <= -70; sy += 9) {
      for (var sx = -150; sx <= -118; sx += 10) disc(sx, sy, 12.3, 2.4, C.dark, 10);
    }

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    var STR = 48;
    function attr(name, size, off) {
      var a = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, size, gl.FLOAT, false, STR, off);
    }
    attr('aPos', 3, 0); attr('aNormal', 3, 12); attr('aUV', 2, 24); attr('aColor', 3, 32); attr('aTex', 1, 44);
    var U = {
      rot: gl.getUniformLocation(prog, 'uRot'), half: gl.getUniformLocation(prog, 'uHalf'),
      camZ: gl.getUniformLocation(prog, 'uCamZ'), tex: gl.getUniformLocation(prog, 'uTex')
    };
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(U.tex, 0);
    // painter's algorithm: parts are built back-to-front (sides, body, bezel, screen, pad, buttons)
    gl.disable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);

    var CAM_Z = 470, HALF_T = Math.tan(16 * Math.PI / 180);
    var active = false, ptrX = 0, ptrY = 0, dragYaw = 0, dragPitch = 0, dragging = false, lx = 0, ly = 0;

    function rotMat(yaw, pitch) {
      var cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
      return new Float32Array([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
    }
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      var cw = Math.round(w * dpr), ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      gl.viewport(0, 0, cw, ch);
    }
    function draw(now) {
      resize();
      if (!canvas.width || !canvas.height) return;
      var reduced = reducedMotion();
      var t = reduced ? 0 : now / 1000;
      var yaw = -0.36 + dragYaw + (reduced ? 0 : Math.sin(t * 0.55) * 0.08 + ptrX * 0.10);
      var pitch = 0.10 + dragPitch + (reduced ? 0 : Math.sin(t * 0.4) * 0.03 + ptrY * 0.06);
      var halfH = HALF_T * CAM_Z;
      var aspect = canvas.width / Math.max(1, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix3fv(U.rot, false, rotMat(yaw, pitch));
      gl.uniform2f(U.half, halfH * aspect, halfH);
      gl.uniform1f(U.camZ, CAM_Z);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, led.canvas);
      gl.drawArrays(gl.TRIANGLES, 0, data.length / 12);
    }
    function loop(now) {
      if (!active) return;
      requestAnimationFrame(loop);
      if (document.hidden || canvas.offsetParent === null) return;
      draw(now || performance.now());
    }

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true; lx = e.clientX; ly = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      sfx.click();
    });
    canvas.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      ptrX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      ptrY = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - 0.5) * 2));
      if (!dragging) return;
      dragYaw = Math.max(-0.7, Math.min(1.25, dragYaw + (e.clientX - lx) * 0.008));
      dragPitch = Math.max(-0.4, Math.min(0.4, dragPitch + (e.clientY - ly) * 0.005));
      lx = e.clientX; ly = e.clientY;
    });
    function endDrag() { dragging = false; }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', function () { if (active) draw(performance.now()); });

    return {
      setActive: function (on) {
        active = !!on;
        if (active) { resize(); draw(performance.now()); requestAnimationFrame(loop); }
      },
      refresh: function () { draw(performance.now()); }
    };
  }

  // ---------- track-select flow (Verdiqt device) ----------
  var flow = {
    open: false, step: 'pick', track: -1, serial: '', lockedAt: '', lastFocus: null,
    steps: [
      { id: 'pick', label: 'PICK' },
      { id: 'confirm', label: 'LOCK IT IN?' },
      { id: 'locked', label: 'SIGNED' },
      { id: 'share', label: 'PASS IT ON' }
    ]
  };

  function flowSerial() {
    var d = new Date(), chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 4; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
    return 'CC-' + pad(d.getFullYear() % 100, 2) + pad(d.getMonth() + 1, 2) + '-' + s;
  }

  function flowShareText() {
    var d = DATA.domains[flow.track];
    if (!d) return '';
    return 'I picked TRACK ' + d.num + ' // ' + d.code + ' — ' + d.title + ' — at Code Club MLRIT. Serial ' + flow.serial + '. Where curiosity compiles into reality.';
  }

  function barcode(serial) {
    var h = 0, out = '';
    for (var i = 0; i < serial.length; i++) h = (h * 31 + serial.charCodeAt(i)) >>> 0;
    for (var b = 0; b < 34; b++) {
      h = (h * 1103515245 + 12345) >>> 0;
      var w = 1 + (h >> 16) % 3;
      var ht = 60 + (h >> 8) % 41;
      out += '<i style="width:' + w + 'px;height:' + ht + '%"></i>';
    }
    return out;
  }

  function flowSign() {
    return '<svg viewBox="0 0 118 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
      '<path d="M4 24c6-14 10-16 12-6s4 10 8-2 8-12 10 0 6 10 10 0 6-8 10 2 8 8 12-2 8-8 10 2 6 8 10 2 8-6 12 0"/>' +
      '<path d="M6 30h106" stroke-opacity="0.45"/></svg>';
  }

  function flowToday() {
    if (flow.lockedAt) return flow.lockedAt;
    var d = new Date();
    var mon = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    flow.lockedAt = pad(d.getDate(), 2) + ' ' + mon[d.getMonth()] + ' ' + d.getFullYear() + ' // ' + pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2);
    return flow.lockedAt;
  }

  function renderFlow() {
    var stepsEl = $('#flow-steps'), panel = $('#flow-panel'), rail = $('#flow-rail');
    if (!stepsEl || !panel || !rail) return;
    var d = DATA.domains[flow.track];
    var curIdx = flow.steps.map(function (s) { return s.id; }).indexOf(flow.step);

    stepsEl.innerHTML = flow.steps.map(function (s, i) {
      var cls = 'fstep' + (i === curIdx ? ' on' : '') + (i < curIdx ? ' done' : '');
      return '<div class="' + cls + '"><i aria-hidden="true"></i>' + pad(i + 1, 2) + ' ' + esc(s.label) + '</div>';
    }).join('');

    rail.innerHTML = '<div class="rail__label">Tracks // pick one</div>' + DATA.domains.map(function (t, i) {
      return '<button class="rail__btn' + (i === flow.track ? ' on' : '') + '" type="button" data-rail="' + i + '"><b>' + esc(t.num) + '</b>' + esc(t.title) + '</button>';
    }).join('');

    if (flow.step === 'pick') {
      panel.innerHTML = '<div class="flow__eyebrow">01 / PICK</div>' +
        '<h3 class="flow__h" id="flow-h">' + (d ? 'TRACK ' + esc(d.num) + ' // ' + esc(d.code) : 'PICK YOUR TRACK') + '</h3>' +
        '<p class="flow__p">' + (d ? esc(d.desc) : 'Four lanes, four ways to build. Choose one on the rail. You are not locked in yet.') + '</p>' +
        (d ? '<div class="flow__tags">' + d.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
        '<div class="flow__actions">' +
        (d ? '<button class="btn btn--primary" type="button" data-flow="confirm">LOCK IT IN <span aria-hidden="true">→</span></button>' : '') +
        '<button class="btn" type="button" data-flow="close">NOT NOW</button></div>';
    } else if (flow.step === 'confirm') {
      panel.innerHTML = '<div class="flow__eyebrow">02 / LOCK IT IN?</div>' +
        '<h3 class="flow__h" id="flow-h">LOCK IN ' + esc(d ? d.code : '') + '?</h3>' +
        '<p class="flow__p">A track is a promise to show up and build. You will get a <b>signed card</b> with a serial to show at the lab. You can change the track later.</p>' +
        '<div class="flow__actions"><button class="btn btn--primary" type="button" data-flow="lock">YES, LOCK IT IN</button>' +
        '<button class="btn" type="button" data-flow="back">← BACK</button></div>';
    } else if (flow.step === 'locked') {
      panel.innerHTML = '<div class="flow__eyebrow">03 / SIGNED</div>' +
        '<div class="locked">' +
        '<div class="locked__top"><span class="locked__code">TRACK ' + esc(d.num) + ' // ' + esc(d.code) + '</span>' +
        '<span class="locked__serial">SERIAL ' + esc(flow.serial) + '</span></div>' +
        '<div class="locked__title">' + esc(d.title) + '</div>' +
        '<div class="locked__row"><div class="locked__sign">' + flowSign() + '<span>SIGNED — VISITOR</span></div>' +
        '<div class="locked__date"><b>' + esc(flowToday()) + '</b><span>ISSUED AT CC-LAB-01</span></div></div>' +
        '<div class="barcode" aria-hidden="true">' + barcode(flow.serial) + '</div>' +
        '</div>' +
        '<div class="flow__actions"><button class="btn btn--primary" type="button" data-flow="share">PASS IT ON <span aria-hidden="true">→</span></button>' +
        '<button class="btn" type="button" data-flow="repick">PICK ANOTHER</button></div>';
    } else {
      var canShare = !!(navigator.share);
      panel.innerHTML = '<div class="flow__eyebrow">04 / PASS IT ON</div>' +
        '<h3 class="flow__h" id="flow-h">TELL YOUR TEAM</h3>' +
        '<p class="flow__quote share__quote">' + esc(flowShareText()) + '</p>' +
        '<div class="flow__actions"><button class="btn btn--primary" type="button" data-flow="copy">COPY MESSAGE</button>' +
        (canShare ? '<button class="btn" type="button" data-flow="native">SHARE</button>' : '') +
        '<button class="btn" type="button" data-flow="close">DONE</button></div>';
    }

    var msg = d ? d.led : 'CODE CLUB // TRACK SELECT';
    if (d) {
      if (flow.step === 'confirm') msg = 'LOCK IN ' + d.code + ' ?';
      else if (flow.step === 'locked') msg = 'SIGNED // ' + (flow.serial || 'CC');
      else if (flow.step === 'share') msg = 'PASS IT ON // ' + d.code;
    }
    if (ledFlow) ledFlow.setMessages([msg]);
    if (pult) pult.refresh();
    var h = $('#flow-panel .btn--primary');
    // keep focus inside the dialog without stealing focus on every rail click
    if (h && flow.shouldFocus) { try { h.focus(); } catch (e) { /* ignore */ } }
    flow.shouldFocus = false;
  }

  function setFlowStep(step) {
    flow.step = step;
    flow.shouldFocus = true;
    renderFlow();
  }

  function openFlow(trackIdx) {
    var el = $('#flow');
    if (!el) return;
    flow.lastFocus = document.activeElement;
    flow.open = true;
    flow.track = typeof trackIdx === 'number' ? trackIdx : -1;
    flow.serial = flow.serial || '';
    flow.step = 'pick';
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (flow.track < 0) {
      // pick the first track so the rail and board are never empty on small screens
      flow.track = 0;
    }
    flow.shouldFocus = true;
    if (pult) pult.setActive(true);
    renderFlow();
    sfx.click();
    var close = $('#flow-close');
    if (close) { try { close.focus(); } catch (e) { /* ignore */ } }
  }

  function closeFlow() {
    var el = $('#flow');
    if (!el || !flow.open) return;
    flow.open = false;
    if (pult) pult.setActive(false);
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (flow.lastFocus && flow.lastFocus.focus) { try { flow.lastFocus.focus(); } catch (e) { /* ignore */ } }
    sfx.click();
  }

  function initFlow() {
    var el = $('#flow');
    if (!el) return;
    var grid = $('#domains-grid');
    if (grid) {
      grid.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.domain') : null;
        if (!b) return;
        openFlow(parseInt(b.getAttribute('data-track'), 10) || -1);
      });
    }
    el.addEventListener('click', function (e) {
      var t = e.target;
      if (!t.closest) return;
      if (t.closest('#flow-close') || t.closest('[data-flow-close]')) { closeFlow(); return; }
      var rail = t.closest('[data-rail]');
      if (rail) {
        flow.track = parseInt(rail.getAttribute('data-rail'), 10) || 0;
        flow.step = 'pick';
        flow.serial = '';
        renderFlow();
        sfx.tick();
        return;
      }
      var b = t.closest('[data-flow]');
      if (!b) return;
      var act = b.getAttribute('data-flow');
      if (act === 'close') closeFlow();
      else if (act === 'confirm') { sfx.click(); setFlowStep('confirm'); }
      else if (act === 'back') { sfx.click(); setFlowStep('pick'); }
      else if (act === 'repick') { sfx.click(); flow.serial = ''; flow.lockedAt = ''; setFlowStep('pick'); }
      else if (act === 'lock') {
        if (flow.track < 0) { setFlowStep('pick'); return; }
        flow.serial = flow.serial || flowSerial();
        flow.lockedAt = '';
        flowToday();
        sfx.ok();
        setFlowStep('locked');
      }
      else if (act === 'share') { sfx.click(); setFlowStep('share'); }
      else if (act === 'copy') {
        copyText(flowShareText()).then(function () { sfx.ok(); toast('TRACK CARD COPIED'); });
      }
      else if (act === 'native') {
        if (navigator.share) {
          navigator.share({ title: 'Code Club MLRIT — track card', text: flowShareText() }).catch(function () { /* cancelled */ });
        }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (!flow.open) return;
      if (e.key === 'Escape') { e.preventDefault(); closeFlow(); return; }
      if (e.key === 'Tab') {
        var f = $$('button, a[href], input, select, textarea', el).filter(function (n) { return !n.disabled && n.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  // ---------- terminal ----------
  var TERM_CMDS = ['help', 'domains', 'events', 'team', 'stats', 'join', 'whoami', 'date', 'open', 'theme', 'boot', 'sfx', 'ls', 'cat', 'echo', 'clear', 'sudo', 'rm'];
  var termHist = [], histPos = 0;
  var SECTION_IDS = ['home', 'readme', 'domains', 'events', 'team', 'terminal', 'contact'];

  function termPrint(html, cls) {
    var body = $('#term-body');
    if (!body) return;
    var p = document.createElement('p');
    p.className = 't-line' + (cls ? ' ' + cls : '');
    p.innerHTML = html;
    body.appendChild(p);
    body.scrollTop = body.scrollHeight;
  }
  function termPrintLines(arr, cls) {
    arr.forEach(function (l) { termPrint(l, cls); });
  }
  function scrollToSection(id) {
    var el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    return true;
  }

  function runCommand(raw) {
    var input = raw.trim();
    termPrint('<span class="t-green">visitor@cc-lab-01:~$</span> <span class="t-cmd">' + esc(raw) + '</span>');
    if (!input) return;
    var parts = input.split(/\s+/);
    var cmd = parts[0].toLowerCase();
    var arg = parts.slice(1).join(' ');

    if (cmd === 'help') {
      termPrintLines([
        '<span class="t-green">COMMANDS</span>',
        'help              list this help',
        'domains           the four build tracks',
        'events            upcoming + archived events',
        'team              the club team',
        'stats             club readout',
        'join              how to join',
        'whoami            who you are on this machine',
        'open &lt;section&gt;   jump to a section',
        'theme             toggle lab lights (on / off)',
        'boot              replay the boot screen',
        'sfx               toggle sound effects',
        'date              current date and time',
        'ls, cat readme.md, echo &lt;text&gt;, clear',
        'sudo, rm -rf /   try them'
      ]);
    } else if (cmd === 'domains') {
      termPrintLines(DATA.domains.map(function (d) {
        return '<span class="t-green">' + esc(d.num) + '</span>  ' + esc(d.code) + ' — ' + esc(d.title) + '  <span class="t-dim">[' + esc(d.tags.join(', ')) + ']</span>';
      }));
      termPrint('<span class="t-dim">Pick one in the TRACKS section on the page.</span>');
    } else if (cmd === 'events') {
      var up = DATA.events.filter(function (e) { return !e.archived; });
      var ar = DATA.events.filter(function (e) { return e.archived; });
      termPrint('<span class="t-green">UPCOMING (' + up.length + ')</span>');
      up.forEach(function (e) { termPrint('  ' + esc(e.day + ' ' + e.mon) + '  ' + esc(e.title) + '  <span class="t-dim">' + esc(e.status) + '</span>'); });
      termPrint('<span class="t-green">ARCHIVE (' + ar.length + ')</span>');
      ar.forEach(function (e) { termPrint('  ' + esc(e.day + ' ' + e.mon) + '  ' + esc(e.title), 't-dim'); });
    } else if (cmd === 'team') {
      DATA.team.forEach(function (m) {
        termPrint('<span class="t-green">ID-' + esc(m.no) + '</span>  ' + esc(m.name) + ' <span class="t-dim">// ' + esc(m.tag) + ' // ' + esc(m.domain) + '</span>');
      });
      if (DATA.openSeat) termPrint('<span class="t-dim">' + esc(DATA.openSeat.tag) + ' // ' + esc(DATA.openSeat.title) + ' // OPEN — type join</span>');
    } else if (cmd === 'stats') {
      DATA.stats.forEach(function (s) { termPrint('<span class="t-green">' + esc(fmtStat(s.num, s)) + '</span>  ' + esc(s.label)); });
    } else if (cmd === 'join') {
      termPrint('<span class="t-green">JOIN THE CLUB</span>');
      termPrint('1. Walk into ' + esc(DATA.club.room) + ' on a lab night (Wed + Fri, 5:30 PM).');
      termPrint('2. Pick a track, show up to two sessions.');
      termPrint('3. Send a message from the CONTACT form, or write to ' + esc(DATA.club.email) + '.');
    } else if (cmd === 'whoami') {
      termPrint('visitor // guest session // not a member yet. Type <span class="t-green">join</span>.');
    } else if (cmd === 'date') {
      termPrint(esc(new Date().toString()));
    } else if (cmd === 'open') {
      var id = arg.toLowerCase().replace(/[^a-z]/g, '');
      if (arg === 'readme.md' || arg === '../readme') id = 'readme';
      if (!id) { termPrint('usage: open &lt;' + SECTION_IDS.join('|') + '&gt;', 't-dim'); }
      else if (SECTION_IDS.indexOf(id) > -1) { termPrint('opening /' + esc(id) + ' ...', 't-green'); scrollToSection(id); }
      else { termPrint('no such section: ' + esc(arg) + '. Try: ' + SECTION_IDS.join(', '), 't-err'); }
    } else if (cmd === 'theme') {
      var want = arg.toLowerCase();
      var cur = document.documentElement.getAttribute('data-theme') === 'paper' ? 'paper' : 'dark';
      var next;
      if (want === 'on' || want === 'paper' || want === 'light') next = 'paper';
      else if (want === 'off' || want === 'dark') next = 'dark';
      else next = cur === 'paper' ? 'dark' : 'paper';
      applyTheme(next);
      termPrint('lab lights: <span class="t-green">' + (next === 'paper' ? 'ON' : 'OFF') + '</span>', 't-dim');
    } else if (cmd === 'boot') {
      termPrint('rebooting cc-os ...', 't-dim');
      closeFlow();
      window.scrollTo(0, 0);
      runBoot(true);
    } else if (cmd === 'sfx') {
      var nv = !sfx.isEnabled();
      sfx.setEnabled(nv);
      syncSfx();
      termPrint('sfx: <span class="t-green">' + (nv ? 'ON' : 'OFF') + '</span>', 't-dim');
    } else if (cmd === 'ls') {
      termPrint('readme.md   domains/   events/   team/   terminal/   contact/   secrets.txt');
    } else if (cmd === 'cat') {
      if (arg === 'readme.md' || arg === 'readme') {
        termPrintLines([
          '<span class="t-green"># CODE CLUB // MLRIT</span>',
          'Where curiosity compiles into reality.',
          '',
          '01. Build in public. Every project ships with its source open and a demo that runs.',
          '02. Teach to learn. Every senior runs a session every semester.',
          '03. Ship real things. Tools, sites and hardware that other students use.',
          '',
          'Room ' + esc(DATA.club.room) + ' // Wed + Fri // 5:30 PM // ' + esc(DATA.club.email)
        ]);
      } else if (arg === 'secrets.txt') {
        termPrint('there are no secrets here. the lab stays open.', 't-dim');
      } else {
        termPrint('cat: ' + esc(arg || '?') + ': no such file. Try: readme.md', 't-err');
      }
    } else if (cmd === 'echo') {
      termPrint(esc(arg));
    } else if (cmd === 'clear') {
      var body = $('#term-body');
      if (body) body.innerHTML = '';
    } else if (cmd === 'sudo') {
      termPrint('visitor is not in the sudoers file. the team keeps the root password.', 't-err');
    } else if (cmd === 'rm') {
      if (/rf/.test(arg) && /(\/|\*)/.test(arg)) {
        termPrint('nice try. this lab is read-only from the visitor seat.', 't-err');
      } else {
        termPrint('rm: nothing to remove here. the lab printer is already broken.', 't-dim');
      }
    } else {
      termPrint(esc(cmd) + ': command not found. Type <span class="t-green">help</span>.', 't-err');
    }
  }

  function initTerminal() {
    var body = $('#term-body'), form = $('#term-form'), input = $('#term-input');
    if (!body || !form || !input) return;
    body.innerHTML = '';
    DATA.terminalIntro.forEach(function (l) { termPrint(esc(l.text), l.cls); });
    body.addEventListener('click', function () {
      if (window.getSelection && String(window.getSelection())) return;
      input.focus();
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = input.value;
      if (raw.trim()) { termHist.push(raw.trim()); histPos = termHist.length; }
      runCommand(raw);
      input.value = '';
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!termHist.length) return;
        histPos = Math.max(0, histPos - 1);
        input.value = termHist[histPos] || '';
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!termHist.length) return;
        histPos = Math.min(termHist.length, histPos + 1);
        input.value = termHist[histPos] || '';
      } else if (e.key === 'Tab') {
        e.preventDefault();
        var v = input.value;
        var cands = v.indexOf(' ') > -1 ? [] : TERM_CMDS.filter(function (c) { return c.indexOf(v.toLowerCase()) === 0; });
        if (v.indexOf('open ') === 0) cands = SECTION_IDS.filter(function (s) { return s.indexOf(v.slice(5).toLowerCase()) === 0; }).map(function (s) { return 'open ' + s; });
        if (!cands.length) return;
        if (cands.length === 1) { input.value = cands[0] + (cands[0].indexOf(' ') > -1 ? '' : ' '); return; }
        // complete the common prefix, show options when it does not grow
        var pre = cands[0];
        cands.forEach(function (c) { while (c.indexOf(pre) !== 0) pre = pre.slice(0, -1); });
        if (pre.length > v.length) { input.value = pre; return; }
        termPrint('<span class="t-dim">' + cands.map(esc).join('   ') + '</span>');
      }
    });
  }

  // ---------- HUD: clock, scroll progress, dock, menus ----------
  function initHud() {
    var clock = $('#clock');
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    } catch (e) { fmt = null; }
    function tickClock() {
      if (!clock) return;
      if (fmt) clock.textContent = fmt.format(new Date()) + ' IST';
      else clock.textContent = new Date().toTimeString().slice(0, 8) + ' LOCAL';
    }
    tickClock();
    setInterval(tickClock, 1000);

    var bar = $('#scroll-progress');
    var dockLinks = $$('#dock [data-dock]');
    var sections = SECTION_IDS.map(function (id) { return document.getElementById(id); });
    function onScroll() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar) bar.style.width = (p * 100).toFixed(2) + '%';
      var fieldEl = document.getElementById('field');
      if (fieldEl && deepField) {
        // pinned stage: fall progress runs from the section top hitting the viewport top
        // to the section bottom hitting the viewport bottom.
        var fr = fieldEl.getBoundingClientRect();
        var span = fr.height - window.innerHeight;
        var fp = span > 0 ? -fr.top / span : (fr.top <= 0 ? 1 : 0);
        deepField.setProgress(Math.min(1, Math.max(0, fp)));
      }
      var spiralEl = document.getElementById('spiral');
      if (spiralEl && spiral) {
        var sr = spiralEl.getBoundingClientRect();
        var sspan = sr.height - window.innerHeight;
        var sp = sspan > 0 ? -sr.top / sspan : (sr.top <= 0 ? 1 : 0);
        spiral.setProgress(Math.min(1, Math.max(0, sp)));
      }
      var line = window.innerHeight * 0.42;
      var active = 'home';
      sections.forEach(function (s) {
        if (s && s.getBoundingClientRect().top <= line) active = s.id;
      });
      // when we reach the footer, keep the last section active
      dockLinks.forEach(function (a) {
        var on = a.getAttribute('data-dock') === active;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }
    var raf = null;
    window.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = null; onScroll(); });
    }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    var top = $('#to-top');
    if (top) top.addEventListener('click', function () {
      sfx.click();
      window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
    });
    // zero gravity: the hero status windows follow the pointer with a lag
    var desk = $('.desk');
    if (desk && !reducedMotion()) {
      var parX = 0, parY = 0, parQueued = false;
      document.addEventListener('pointermove', function (e) {
        parX = (e.clientX / window.innerWidth - 0.5) * 2;
        parY = (e.clientY / window.innerHeight - 0.5) * 2;
        if (parQueued) return;
        parQueued = true;
        requestAnimationFrame(function () {
          parQueued = false;
          desk.style.setProperty('--par-x', parX.toFixed(3));
          desk.style.setProperty('--par-y', parY.toFixed(3));
        });
      }, { passive: true });
    }
  }

  function initMenus() {
    var btns = $$('.menu__btn');
    function closeAll(except) {
      btns.forEach(function (b) {
        var m = b.closest('.menu');
        if (!m || m === except) return;
        m.classList.remove('open');
        b.setAttribute('aria-expanded', 'false');
      });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var m = b.closest('.menu');
        var willOpen = !m.classList.contains('open');
        closeAll(m);
        m.classList.toggle('open', willOpen);
        b.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        sfx.tick();
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('.menu')) closeAll(null);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAll(null);
    });
    $$('.menu__drop a').forEach(function (a) {
      a.addEventListener('click', function () { closeAll(null); });
    });
    $$('.menu__drop [data-action]').forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-action');
        closeAll(null);
        if (act === 'copy-email') {
          copyText(DATA.club.email).then(function () { sfx.ok(); toast('EMAIL COPIED // ' + DATA.club.email); });
        } else if (act === 'theme') {
          toggleTheme();
        } else if (act === 'reboot') {
          window.scrollTo(0, 0);
          runBoot(true);
        }
      });
    });
  }

  function initThemeControls() {
    var tt = $('#theme-toggle');
    if (tt) tt.addEventListener('click', function () { toggleTheme(); });
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target || {};
      var tag = (t.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || t.isContentEditable) return;
      if (e.key === 't' || e.key === 'T') { toggleTheme(); }
    });
  }

  function syncSfx() {
    var b = $('#sfx-toggle');
    if (!b) return;
    var on = sfx.isEnabled();
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.textContent = on ? 'SFX ON' : 'SFX OFF';
  }
  function initSfx() {
    var b = $('#sfx-toggle');
    if (b) b.addEventListener('click', function () { sfx.setEnabled(!sfx.isEnabled()); syncSfx(); sfx.click(); });
    syncSfx();
  }

  // ---------- SUMMON form (mailto, no backend) ----------
  function initContact() {
    var form = $('#contact-form');
    if (!form) return;
    var name = $('#cf-name'), email = $('#cf-email'), topic = $('#cf-topic'), msg = $('#cf-msg'), note = $('#cf-note');
    function setNote(text, ok) {
      if (!note) return;
      note.textContent = text;
      note.classList.toggle('ok', !!ok);
    }
    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
    [name, email].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', function () { el.classList.remove('bad'); el.removeAttribute('aria-invalid'); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (name) { name.classList.remove('bad'); name.removeAttribute('aria-invalid'); }
      if (email) { email.classList.remove('bad'); email.removeAttribute('aria-invalid'); }
      var ok = true;
      if (!name || name.value.trim().length < 2) { ok = false; if (name) { name.classList.add('bad'); name.setAttribute('aria-invalid', 'true'); } }
      if (!email || !validEmail(email.value.trim())) { ok = false; if (email) { email.classList.add('bad'); email.setAttribute('aria-invalid', 'true'); } }
      if (!ok) {
        sfx.nope();
        setNote('Check the marked fields: name and a valid email are needed.', false);
        var bad = form.querySelector('.bad');
        if (bad) bad.focus();
        return;
      }
      var subject = '[Code Club] ' + (topic ? topic.value : 'Hello') + ' — ' + name.value.trim();
      var body = (msg && msg.value.trim() ? msg.value.trim() : 'Hi Code Club,') + '\n\n— ' + name.value.trim() + '\n' + email.value.trim();
      var href = 'mailto:' + DATA.club.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      sfx.ok();
      setNote('Opening your mail app. If nothing opens, write to ' + DATA.club.email + '.', true);
      toast('OPENING MAIL APP');
      window.location.href = href;
    });
  }

  // ---------- tile wall: big tiles that first spell a message, then flip to the Code Club logo ----------
  // 3x5 pixel glyphs for the message tiles (C O D E are used by the default message).
  var TILE_FONT = {
    C: ['111', '100', '100', '100', '111'],
    O: ['111', '101', '101', '101', '111'],
    D: ['110', '101', '101', '101', '110'],
    E: ['111', '100', '110', '100', '111'],
    L: ['100', '100', '100', '100', '111'],
    B: ['110', '101', '110', '101', '110'],
    U: ['101', '101', '101', '101', '111'],
    S: ['111', '100', '111', '001', '111'],
    J: ['001', '001', '001', '101', '111'],
    I: ['111', '010', '010', '010', '111'],
    N: ['101', '111', '111', '101', '101']
  };
  function initTiles() {
    var sec = document.getElementById('meet');
    var grid = document.getElementById('tiles-grid');
    if (!sec || !grid) return;

    var T = DATA.tiles || {};
    var LOGO = T.logo || '/assets/code-logo.png';
    var MSG = String(T.message || 'CODE').toUpperCase();

    // Big tiles. The message needs 1 gap column between letters, so the number
    // of visible letters follows the column count: 4 on desktop, 2 on tablet, 1 on phone.
    function cfgFor(w) {
      if (w < 640) return { cols: 5, rows: 5 };
      if (w < 1024) return { cols: 8, rows: 5 };
      return { cols: 12, rows: 6 };
    }

    var img = new Image();
    var imgReady = false;
    img.onload = function () { imgReady = true; render(); };
    img.onerror = function () { imgReady = true; render(); };
    img.src = LOGO;

    var QUOTES = (DATA.quotes && DATA.quotes.length) ? DATA.quotes : [{ text: 'Talk is cheap. Show me the code.', by: 'Linus Torvalds' }];
    var phases = ['quote', 'msg', 'logo'];
    var DUR = { quote: 4200, msg: 1700, logo: 7000 };
    var io = null, started = false, key = '', tP = null;
    var qT = null, qBy = null, lastQ = -1, step = 0;

    function clearTimers() {
      if (tP) { clearTimeout(tP); tP = null; }
    }
    function wipe() {
      clearTimers();
      if (io) { io.disconnect(); io = null; }
    }
    function nextQuote() {
      var n = QUOTES.length, k = lastQ;
      if (n > 1) { while (k === lastQ) k = Math.floor(Math.random() * n); }
      else k = 0;
      lastQ = k;
      if (qT) qT.textContent = QUOTES[k].text;
      if (qBy) qBy.textContent = '\u2014 ' + QUOTES[k].by;
    }
    function flip() {
      grid.classList.remove('is-flip');
      void grid.offsetWidth;
      grid.classList.add('is-flip');
    }
    function show(p, animate) {
      if (p === 'quote') nextQuote();
      sec.setAttribute('data-screen', p);
      if (animate) flip(); else grid.classList.remove('is-flip');
    }
    // quote -> CODE tiles -> logo -> next quote ...
    function runPhase(i, animate) {
      clearTimers();
      step = i % phases.length;
      var p = phases[step];
      show(p, animate);
      tP = setTimeout(function () { runPhase(step + 1, true); }, DUR[p]);
    }

    function render() {
      if (!sec || !grid || !imgReady) return;
      var cfg = cfgFor(window.innerWidth || 1440);
      var k = cfg.cols + 'x' + cfg.rows + ':' + MSG;
      if (k === key) return;
      key = k;
      wipe();
      started = false;
      grid.classList.remove('is-flip');
      sec.setAttribute('data-screen', 'msg');
      grid.style.setProperty('--cols', cfg.cols);

      // message glyph cells: 3 wide x 5 tall, 1 gap column between letters
      var MW = 3, MH = 5, MC = 4;
      var maxChars = Math.floor((cfg.cols + 1) / MC);
      var msg = MSG.slice(0, Math.max(1, maxChars));
      var msgW = msg.length * MC - 1;
      var mc0 = Math.floor((cfg.cols - msgW) / 2);
      var mr0 = Math.round((cfg.rows - MH) / 2);
      var msgMap = {};
      for (var mi = 0; mi < msg.length; mi++) {
        var gl = TILE_FONT[msg.charAt(mi)];
        if (!gl) continue;
        for (var gy = 0; gy < MH; gy++) {
          for (var gx = 0; gx < MW; gx++) {
            if (gl[gy].charAt(gx) === '1') msgMap[gy + '.' + (mi * MC + gx)] = 1;
          }
        }
      }
      // All tiles stay on and act as one LCD screen. The wall fits one image
      // over the whole grid at its own shape, then draws the tile seams above
      // it. Any image plays across the wall as one picture, with no tiles
      // switched off and no pieces fitted into squares.
      var cs = getComputedStyle(grid);
      var pad = parseFloat(cs.paddingLeft) || 0;
      var gap = parseFloat(cs.columnGap) || parseFloat(cs.gap) || 0;
      var W = grid.clientWidth || window.innerWidth || 1000;
      var tileW = (W - 2 * pad - (cfg.cols - 1) * gap) / cfg.cols;
      if (!(tileW > 0)) tileW = 80;
      var tileH = tileW;
      var H = 2 * pad + cfg.rows * tileH + (cfg.rows - 1) * gap;
      var iw = img.naturalWidth || 1, ih = img.naturalHeight || 1;
      var fit = Math.min((W * 0.88) / iw, (H * 0.88) / ih);
      var lw = iw * fit, lh = ih * fit;
      var lx = (W - lw) / 2, ly = (H - lh) / 2;

      var html = '';
      var r, c;
      for (r = 0; r < cfg.rows; r++) {
        for (c = 0; c < cfg.cols; c++) {
          var mMy = r - mr0, mMyCol = c - mc0;
          var isMsg = mMy >= 0 && mMy < MH && mMyCol >= 0 && mMyCol < msgW && msgMap[mMy + '.' + mMyCol];
          html += '<span class="tiles__cell' + (isMsg ? ' tiles__cell--msg' : '') + '" style="--fd:' + (c * 45 + r * 22) + 'ms"></span>';
        }
      }
      html += '<span class="tiles__quote" aria-hidden="true"><span class="tiles__quote-t"></span><span class="tiles__quote-by"></span></span>';
      html += '<span class="tiles__art" aria-hidden="true" style="left:' + lx.toFixed(2) + 'px;top:' + ly.toFixed(2) + 'px;width:' + lw.toFixed(2) + 'px;height:' + lh.toFixed(2) + 'px"><img src="' + LOGO + '" alt=""></span>';
      html += '<span class="tiles__seams" aria-hidden="true" style="--pad:' + pad + 'px;--tw:' + tileW.toFixed(2) + 'px;--pitch:' + (tileW + gap).toFixed(2) + 'px"></span>';
      grid.innerHTML = html;
      qT = grid.querySelector('.tiles__quote-t');
      qBy = grid.querySelector('.tiles__quote-by');
      lastQ = -1;

      if (reducedMotion() || !('IntersectionObserver' in window)) {
        nextQuote();
        sec.setAttribute('data-screen', 'logo');
        return;
      }
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            if (!started) { started = true; runPhase(0, true); }
          } else {
            started = false;
            clearTimers();
          }
        });
      }, { threshold: 0.25 });
      io.observe(grid);
    }

    var rz = null;
    window.addEventListener('resize', function () {
      clearTimeout(rz);
      rz = setTimeout(render, 160);
    });
  }

  // React Bits title entrance: words settle into place once the intro is gone.
  function revealHeroLead() {
    var h = document.querySelector('.hero-x__lead');
    if (!h) return;
    requestAnimationFrame(function () { h.classList.add('in'); });
  }

  // ---------- init ----------
  function init() {
    applyTheme(store('cc_theme') === 'paper' ? 'paper' : 'dark', true);
    renderNotices();
    renderRibbon();
    renderReadout();
    renderDomains();
    renderSocials();
    renderTabs();
    renderEvents();
    bindTabs();
    renderNext();
    renderTeam();
    renderGallery();
    initHolo();
    initSpiral();
    startTyped();
    initReveal();
    initTiles();
    initCountUp();
    startCountdown();
    initLed();
    initDeep();
    initFlowBoard();
    initFlow();
    initTerminal();
    initHud();
    initMenus();
    initThemeControls();
    initSfx();
    initContact();
    runBoot(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
