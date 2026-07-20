/* ==========================================================================
   DAILY PUSH-UP CHALLENGE - CORE APPLICATION LOGIC
   ========================================================================== */

// 1. MOTIVATIONAL QUOTES LIST (100 Distinct Quotes)
const MOTIVATIONAL_QUOTES = [
  "The only bad workout is the one that didn't happen.",
  "Your body can stand almost anything. It's your mind that you have to convince.",
  "Success isn't always about greatness. It's about consistency.",
  "You don't have to be extreme, just consistent.",
  "Push yourself because no one else is going to do it for you.",
  "Streaks are built one rep, one day at a time.",
  "Small daily improvements over time lead to stunning results.",
  "The secret of your future is hidden in your daily routine.",
  "Action is the foundational key to all success.",
  "Energy and persistence conquer all things.",
  "If you get tired, learn to rest, not to quit.",
  "Do something today that your future self will thank you for.",
  "It never gets easier, you just get better.",
  "Your comfort zone is a beautiful place, but nothing ever grows there.",
  "Focus on progress, not perfection.",
  "The difference between try and triumph is just a little umph.",
  "Great things are done by a series of small things brought together.",
  "Do not let what you cannot do interfere with what you can do.",
  "It is hard to fail, but it is worse never to have tried to succeed.",
  "Believe you can and you're halfway there.",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Dream it. Wish it. Do it.",
  "Don't stop when you're tired. Stop when you're done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Little things make big days.",
  "The key to success is to focus on goals, not obstacles.",
  "You are one workout away from a good mood.",
  "Today is another chance to get stronger.",
  "Strength does not come from winning. Your struggles develop your strengths.",
  "What hurts today makes you stronger tomorrow.",
  "If it doesn't challenge you, it doesn't change you.",
  "The clock is ticking. Are you becoming the person you want to be?",
  "Discipline is choosing between what you want now and what you want most.",
  "The pain you feel today will be the strength you feel tomorrow.",
  "You don't get what you wish for. You get what you work for.",
  "Success is what happens after you survive all of your mistakes.",
  "Make each day your masterpiece.",
  "There are no shortcuts to any place worth going.",
  "Hard work beats talent when talent doesn't work hard.",
  "The best way to predict the future is to create it.",
  "Look in the mirror. That's your competition.",
  "A year from now you may wish you had started today.",
  "You miss 100% of the shots you don't take.",
  "The power to complete this challenge is already inside you.",
  "Great works are performed not by strength but by perseverance.",
  "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
  "Be stronger than your strongest excuse.",
  "You do not find happy life. You make it.",
  "You must expect great things of yourself before you can do them.",
  "Commitment means staying loyal to what you said you were going to do.",
  "The starting point of all achievement is desire.",
  "It always seems impossible until it's done.",
  "Failure is simply the opportunity to begin again, this time more intelligently.",
  "Continuous improvement is better than delayed perfection.",
  "Do what you can, with what you have, where you are.",
  "The best time to plant a tree was 20 years ago. The second best time is now.",
  "Our greatest glory is not in never falling, but in rising every time we fall.",
  "Start where you are. Use what you have. Do what you can.",
  "Everything you've ever wanted is on the other side of fear.",
  "Don't count the days, make the days count.",
  "You must do the things you think you cannot do.",
  "Build your body, build your mind, build your character.",
  "Success is the sum of small efforts, repeated day in and day out.",
  "Be not afraid of going slowly, be afraid only of standing still.",
  "The willpower to press up is the willpower to press on.",
  "Only you can change your life. No one can do it for you.",
  "Your life does not get better by chance, it gets better by change.",
  "Set your goals high, and don't stop till you get there.",
  "If you want to live a happy life, tie it to a goal.",
  "If you can dream it, you can do it.",
  "The only limit to our realization of tomorrow will be our doubts of today.",
  "Do it now. Sometimes later becomes never.",
  "Pushups are a meeting between your hands and your grit.",
  "Every rep is a small victory.",
  "Sweat is just fat crying.",
  "A dynamic body supports a dynamic mind.",
  "Keep your face always toward the sunshine, and shadows will fall behind you.",
  "You are far stronger than you realize.",
  "Small gains accumulate into major victories.",
  "Champions keep playing until they get it right.",
  "You have power over your mind, not outside events. Realize this, and you will find strength.",
  "Energy follows action. Start moving.",
  "Perseverance is not a long race; it is many short races one after the other.",
  "Motivation gets you started. Habit keeps you going.",
  "Defeat is not the worst of failures. Not to have tried is the true failure.",
  "He who has a why to live can bear almost any how.",
  "The only person you should try to be better than is the person you were yesterday.",
  "Nothing will work unless you do.",
  "The level of your success is determined by the level of your discipline.",
  "Action cures fear.",
  "Never expect change without action.",
  "It is never too late to be what you might have been.",
  "Your goals are closer than you think, just keep pushing.",
  "The push-up is the ultimate indicator of upper body ownership.",
  "Do not pray for an easy life, pray for the strength to endure a difficult one.",
  "Every drop of sweat takes you one step closer.",
  "Patience, persistence, and perspiration make an unbeatable combination.",
  "Quietly build your strength. Let your results speak.",
  "Celebrate your progress, no matter how small.",
  "You did not wake up today to be mediocre. Push up!"
];

// 2. STATE MANAGEMENT & LOCAL STORAGE SCHEMA
const STORAGE_KEYS = {
  SETTINGS: 'pushup_challenge_settings',
  STREAK: 'pushup_challenge_streak',
  HISTORY: 'pushup_challenge_history',
  ACTIVE_SESSION: 'pushup_challenge_active_session',
  UNLOCKED_ACHIEVEMENTS: 'pushup_challenge_unlocked_achievements'
};

const DEFAULT_SETTINGS = {
  minPushups: 25,
  maxPushups: 80,
  theme: 'theme-dark',
  soundEnabled: true,
  notificationsEnabled: false,
  notificationTime: '19:00'
};

const DEFAULT_STREAK = {
  currentStreak: 0,
  longestStreak: 0,
  totalDays: 0,
  totalPushups: 0
};

// 3. SOUND SYNTHESIZER (Fallback if audio assets are missing)
const AUDIO_SYNTH = {
  ctx: null,
  
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  play(type) {
    if (!state.settings.soundEnabled) return;
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      const now = this.ctx.currentTime;

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.08);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'complete') {
        // High energetic double chime
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
        osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.4); // C6
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.linearRampToValueAtTime(0.25, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
      } else if (type === 'achievement') {
        // Glorious arpeggio chime
        osc.type = 'sine';
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
          const t = now + idx * 0.08;
          osc.frequency.setValueAtTime(freq, t);
        });
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.3, now + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.7);
        osc.start(now);
        osc.stop(now + 0.7);
      }
    } catch (e) {
      console.warn("Sound generation failed: ", e);
    }
  }
};

// 4. CANVAS CONFETTI ENGINE (Vanilla JS Particles)
const CONFETTI = {
  canvas: null,
  ctx: null,
  particles: [],
  animationId: null,
  active: false,

  init() {
    this.canvas = document.getElementById('confetti-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  },

  resize() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  },

  createParticle() {
    const colors = ['#00e676', '#00b0ff', '#ffeb3b', '#ff5252', '#e040fb'];
    return {
      x: Math.random() * this.canvas.width,
      y: -20,
      size: Math.random() * 8 + 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 5 + 4,
      speedX: Math.random() * 3 - 1.5,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 4 - 2
    };
  },

  start() {
    this.init();
    this.active = true;
    this.particles = [];
    for (let i = 0; i < 150; i++) {
      this.particles.push(this.createParticle());
    }
    if (this.animationId) cancelAnimationFrame(this.animationId);
    this.animate();
    // Auto stop after 4 seconds
    setTimeout(() => {
      this.active = false;
    }, 4000);
  },

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    let alive = false;
    this.particles.forEach((p, idx) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;

      if (p.y < this.canvas.height) {
        alive = true;
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.fillStyle = p.color;
        this.ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        this.ctx.restore();
      } else if (this.active) {
        // Recycle particle
        this.particles[idx] = this.createParticle();
        alive = true;
      }
    });

    if (alive) {
      this.animationId = requestAnimationFrame(() => this.animate());
    } else {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
};

// 5. MEMORY STATE INITIALIZER
let state = {
  settings: {},
  streak: {},
  history: {},
  activeSession: {
    date: "",
    completed: 0,
    target: 0,
    isFinished: false
  },
  unlockedAchievements: []
};

// Seed-based pseudo-random number generator for stable challenge targets
function seedRandom(seedString) {
  let hash = 0;
  for (let i = 0; i < seedString.length; i++) {
    hash = seedString.charCodeAt(i) + ((hash << 5) - hash);
  }
  return () => {
    let x = Math.sin(hash++) * 10000;
    return x - Math.floor(x);
  };
}

// Generate Date Strings
function getTodayDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const date = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${date}`;
}

// Format readable dates
function formatReadableDate(dateStr) {
  const parts = dateStr.split('-');
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

// Load state from LocalStorage
function loadStateFromStorage() {
  state.settings = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS)) || { ...DEFAULT_SETTINGS };
  state.streak = JSON.parse(localStorage.getItem(STORAGE_KEYS.STREAK)) || { ...DEFAULT_STREAK };
  state.history = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY)) || {};
  state.unlockedAchievements = JSON.parse(localStorage.getItem(STORAGE_KEYS.UNLOCKED_ACHIEVEMENTS)) || [];
  
  const todayStr = getTodayDateString();
  const activeLocal = JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION));
  
  if (activeLocal && activeLocal.date === todayStr) {
    state.activeSession = activeLocal;
  } else {
    // Generate new active session for the day
    const generator = seedRandom(todayStr);
    const range = state.settings.maxPushups - state.settings.minPushups + 1;
    const target = Math.floor(generator() * range) + state.settings.minPushups;
    
    // Check if challenge was already logged in history (e.g. app was loaded later in the day)
    const alreadyLogged = state.history[todayStr];
    
    state.activeSession = {
      date: todayStr,
      completed: alreadyLogged ? alreadyLogged.completed : 0,
      target: target,
      isFinished: alreadyLogged ? alreadyLogged.isFinished : false
    };
    saveActiveSession();
  }
}

function saveSettings() { localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings)); }
function saveStreak() { localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(state.streak)); }
function saveHistory() { localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history)); }
function saveActiveSession() { localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(state.activeSession)); }
function saveAchievements() { localStorage.setItem(STORAGE_KEYS.UNLOCKED_ACHIEVEMENTS, JSON.stringify(state.unlockedAchievements)); }

// UI Notification System
function showToast(title, desc, type = 'success') {
  const container = document.getElementById('toast-notification-container');
  const toast = document.createElement('div');
  toast.className = `toast-message ${type}`;
  
  let icon = ``;
  if (type === 'success') {
    icon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
  } else if (type === 'achievement') {
    icon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
  } else if (type === 'error') {
    icon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
  }

  toast.innerHTML = `
    <div class="toast-icon-wrapper">${icon}</div>
    <div class="toast-details">
      <span class="toast-title">${title}</span>
      <span class="toast-desc">${desc}</span>
    </div>
  `;
  container.appendChild(toast);
  
  // Audio chime
  if (type === 'achievement') {
    AUDIO_SYNTH.play('achievement');
  } else if (type === 'success') {
    AUDIO_SYNTH.play('click');
  }

  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s reverse ease-out forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

// 6. ACHIEVEMENTS CONFIGURATION
const SYSTEM_ACHIEVEMENTS = [
  { id: 'first_day', name: 'First Day', desc: 'Complete your very first challenge.', condition: (st) => st.streak.totalDays >= 1, icon: '🔥' },
  { id: 'streak_7', name: '7-Day Streak', desc: 'Reach a streak of 7 consecutive days.', condition: (st) => st.streak.longestStreak >= 7, icon: '🏆' },
  { id: 'streak_30', name: '30-Day Streak', desc: 'Reach a streak of 30 consecutive days.', condition: (st) => st.streak.longestStreak >= 30, icon: '👑' },
  { id: 'streak_365', name: '365-Day Streak', desc: 'Reach a streak of 365 consecutive days.', condition: (st) => st.streak.longestStreak >= 365, icon: '🌌' },
  { id: 'pushups_100', name: 'Centurion', desc: 'Complete 100 push-ups in total.', condition: (st) => st.streak.totalPushups >= 100, icon: '🦾' },
  { id: 'pushups_500', name: 'Elite Warrior', desc: 'Complete 500 push-ups in total.', condition: (st) => st.streak.totalPushups >= 500, icon: '⚔️' },
  { id: 'pushups_1000', name: 'Push-Up Master', desc: 'Complete 1,000 push-ups in total.', condition: (st) => st.streak.totalPushups >= 1000, icon: '💎' }
];

function checkAchievements() {
  let newlyUnlocked = false;
  SYSTEM_ACHIEVEMENTS.forEach(ach => {
    if (!state.unlockedAchievements.includes(ach.id)) {
      if (ach.condition(state)) {
        state.unlockedAchievements.push(ach.id);
        newlyUnlocked = true;
        showToast("Achievement Unlocked!", `${ach.icon} ${ach.name}: ${ach.desc}`, 'achievement');
      }
    }
  });
  if (newlyUnlocked) {
    saveAchievements();
    populateAchievements();
  }
}

// 7. COMPONENT: DASHBOARD RENDERING
let undoStack = [];

function updateDashboardUI() {
  // Target setup
  document.getElementById('challenge-target-num').innerText = state.activeSession.target;
  document.getElementById('current-target-val').innerText = state.activeSession.target;
  document.getElementById('current-completed-val').innerText = state.activeSession.completed;
  
  // Streak displaying
  document.getElementById('mini-streak-val').innerText = state.streak.currentStreak;
  document.getElementById('mini-stat-total-pushups').innerText = state.streak.totalPushups;
  document.getElementById('mini-stat-longest-streak').innerText = state.streak.longestStreak;
  
  // Target calculation
  const completed = state.activeSession.completed;
  const target = state.activeSession.target;
  const percent = Math.min(Math.round((completed / target) * 100), 100);
  
  document.getElementById('current-percent-val').innerText = `${percent}%`;
  
  // Progress Ring logic (dashoffset)
  const circle = document.getElementById('progress-ring-fill');
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  circle.style.strokeDashoffset = offset;

  // Remaining counts
  const remaining = Math.max(target - completed, 0);
  const remainingText = document.getElementById('remaining-text');
  const actionButton = document.getElementById('btn-complete-challenge');
  const helperMsg = document.getElementById('completion-helper-msg');
  
  if (state.activeSession.isFinished) {
    remainingText.innerText = "Challenge completed today!";
    actionButton.disabled = true;
    actionButton.querySelector('span').innerText = "Completed Today";
    helperMsg.innerText = "Check back tomorrow for a new challenge!";
  } else {
    if (remaining > 0) {
      remainingText.innerText = `Remaining: ${remaining} pushups`;
      actionButton.disabled = true;
      helperMsg.innerText = `Complete remaining ${remaining} pushups to unlock completion.`;
    } else {
      remainingText.innerText = "Daily goal reached! Finish up.";
      actionButton.disabled = false;
      helperMsg.innerText = "Goal achieved! Click complete to lock your daily streak.";
    }
  }

  // Quote Generation
  const dateStr = state.activeSession.date;
  const generator = seedRandom(dateStr + "_quote");
  const quoteIdx = Math.floor(generator() * MOTIVATIONAL_QUOTES.length);
  document.getElementById('motivational-quote').innerText = `"${MOTIVATIONAL_QUOTES[quoteIdx]}"`;
  document.getElementById('challenge-date-str').innerText = formatReadableDate(dateStr);
}

function handleAddCount(amt) {
  if (state.activeSession.isFinished) return;
  AUDIO_SYNTH.play('click');
  
  // Push state to undo stack before changes
  undoStack.push(state.activeSession.completed);
  if (undoStack.length > 20) undoStack.shift(); // Cap stack
  
  state.activeSession.completed += amt;
  saveActiveSession();
  updateDashboardUI();
}

function handleUndo() {
  if (state.activeSession.isFinished || undoStack.length === 0) return;
  AUDIO_SYNTH.play('click');
  state.activeSession.completed = undoStack.pop();
  saveActiveSession();
  updateDashboardUI();
}

function handleResetToday() {
  if (state.activeSession.isFinished) return;
  if (confirm("Reset current pushup count to 0?")) {
    AUDIO_SYNTH.play('click');
    undoStack.push(state.activeSession.completed);
    state.activeSession.completed = 0;
    saveActiveSession();
    updateDashboardUI();
  }
}

function completeChallenge() {
  if (state.activeSession.isFinished) return;
  
  // Verify completion range
  if (state.activeSession.completed < state.activeSession.target) {
    showToast("Goal not reached", "Complete your goal before registering it.", "error");
    return;
  }

  state.activeSession.isFinished = true;
  saveActiveSession();

  // Log to history
  const todayStr = state.activeSession.date;
  state.history[todayStr] = {
    date: todayStr,
    completed: state.activeSession.completed,
    target: state.activeSession.target,
    isFinished: true,
    timeCompleted: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  };
  saveHistory();

  // Calculate streaks
  calculateStreaks();
  
  // UI chimes and confetti particles
  AUDIO_SYNTH.play('complete');
  CONFETTI.start();
  showToast("Congratulations!", "Today's push-up challenge successfully completed!", "success");

  // Re-check system milestones
  checkAchievements();
  
  updateDashboardUI();
}

// 8. STREAKS ANALYSIS ALGORITHM
function calculateStreaks() {
  const sortedDates = Object.keys(state.history).filter(d => state.history[d].isFinished).sort();
  if (sortedDates.length === 0) {
    state.streak = { currentStreak: 0, longestStreak: 0, totalDays: 0, totalPushups: 0 };
    saveStreak();
    return;
  }

  let totalReps = 0;
  Object.values(state.history).forEach(item => {
    totalReps += item.completed;
  });

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  
  const todayStr = getTodayDateString();
  yesterday.setDate(yesterday.getDate()); // Normalize
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth()+1).padStart(2,'0')}-${String(yesterday.getDate()).padStart(2,'0')}`;

  // Analyze chronological order items
  let prevDate = null;
  sortedDates.forEach((dateStr) => {
    if (!prevDate) {
      tempStreak = 1;
    } else {
      const prev = new Date(prevDate);
      const curr = new Date(dateStr);
      const diffTime = Math.abs(curr - prev);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        tempStreak++;
      } else if (diffDays > 1) {
        if (tempStreak > longestStreak) longestStreak = tempStreak;
        tempStreak = 1;
      }
    }
    prevDate = dateStr;
  });

  if (tempStreak > longestStreak) longestStreak = tempStreak;

  // Active streak verification
  const hasCompletedToday = state.history[todayStr] && state.history[todayStr].isFinished;
  const hasCompletedYesterday = state.history[yesterdayStr] && state.history[yesterdayStr].isFinished;
  
  if (hasCompletedToday || hasCompletedYesterday) {
    // Current streak is valid
    let runningStreak = 0;
    let checkDate = new Date();
    
    // If not completed today, start counting back from yesterday
    if (!hasCompletedToday) {
      checkDate.setDate(checkDate.getDate() - 1);
    }
    
    while (true) {
      const checkStr = `${checkDate.getFullYear()}-${String(checkDate.getMonth()+1).padStart(2,'0')}-${String(checkDate.getDate()).padStart(2,'0')}`;
      if (state.history[checkStr] && state.history[checkStr].isFinished) {
        runningStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    currentStreak = runningStreak;
  } else {
    currentStreak = 0;
  }

  state.streak = {
    currentStreak: currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    totalDays: sortedDates.length,
    totalPushups: totalReps
  };
  saveStreak();
}

// 9. COMPONENT: HISTORY CALENDAR & SEARCH LOGS
let calendarCurrentMonth = new Date().getMonth();
let calendarCurrentYear = new Date().getFullYear();

function drawCalendarGrid() {
  const gridContainer = document.getElementById('calendar-days-grid');
  gridContainer.innerHTML = '';

  const label = document.getElementById('calendar-month-year-label');
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  label.innerText = `${monthNames[calendarCurrentMonth]} ${calendarCurrentYear}`;

  const firstDayIndex = new Date(calendarCurrentYear, calendarCurrentMonth, 1).getDay();
  const totalDays = new Date(calendarCurrentYear, calendarCurrentMonth + 1, 0).getDate();

  // Draw empty cells for initial offsets
  for (let i = 0; i < firstDayIndex; i++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'calendar-day-cell empty';
    gridContainer.appendChild(emptyCell);
  }

  // Draw dates
  const todayStr = getTodayDateString();
  const currentMonthToday = new Date().getMonth();
  const currentYearToday = new Date().getFullYear();
  const currentDateToday = new Date().getDate();

  for (let dateVal = 1; dateVal <= totalDays; dateVal++) {
    const cell = document.createElement('div');
    cell.className = 'calendar-day-cell';
    cell.innerText = dateVal;

    const cellDateStr = `${calendarCurrentYear}-${String(calendarCurrentMonth + 1).padStart(2, '0')}-${String(dateVal).padStart(2, '0')}`;
    
    // Determine visual status
    const isFuture = (calendarCurrentYear > currentYearToday) || 
                     (calendarCurrentYear === currentYearToday && calendarCurrentMonth > currentMonthToday) ||
                     (calendarCurrentYear === currentYearToday && calendarCurrentMonth === currentMonthToday && dateVal > currentDateToday);

    const log = state.history[cellDateStr];

    if (log && log.isFinished) {
      cell.classList.add('completed');
    } else if (isFuture) {
      cell.classList.add('future');
    } else if (cellDateStr === todayStr) {
      cell.classList.add('today');
    } else {
      // In past and not completed
      cell.classList.add('missed');
    }

    if (!isFuture) {
      cell.addEventListener('click', () => showDayDetails(cellDateStr, log));
    }

    gridContainer.appendChild(cell);
  }
}

function showDayDetails(dateStr, log) {
  const overlay = document.getElementById('day-dialogue-overlay');
  document.getElementById('dialogue-date-title').innerText = formatReadableDate(dateStr);
  
  const targetEl = document.getElementById('dialogue-target-pushups');
  const compEl = document.getElementById('dialogue-completed-pushups');
  const statusEl = document.getElementById('dialogue-completion-status');
  const timeRow = document.getElementById('dialogue-time-completed-row');
  const timeEl = document.getElementById('dialogue-time-completed');

  if (log) {
    targetEl.innerText = log.target;
    compEl.innerText = log.completed;
    statusEl.innerText = "Completed";
    statusEl.className = "status-badge completed";
    if (log.timeCompleted) {
      timeRow.style.display = 'flex';
      timeEl.innerText = log.timeCompleted;
    } else {
      timeRow.style.display = 'none';
    }
  } else {
    // Generate the stats if today
    const todayStr = getTodayDateString();
    if (dateStr === todayStr) {
      targetEl.innerText = state.activeSession.target;
      compEl.innerText = state.activeSession.completed;
      statusEl.innerText = "In Progress";
      statusEl.className = "status-badge missed";
      timeRow.style.display = 'none';
    } else {
      // Past missed day
      const generator = seedRandom(dateStr);
      const range = state.settings.maxPushups - state.settings.minPushups + 1;
      const target = Math.floor(generator() * range) + state.settings.minPushups;
      
      targetEl.innerText = target;
      compEl.innerText = 0;
      statusEl.innerText = "Missed / Incomplete";
      statusEl.className = "status-badge missed";
      timeRow.style.display = 'none';
    }
  }

  overlay.style.display = 'flex';
  overlay.setAttribute('aria-hidden', 'false');
}

function populateHistoryList(filterType = 'all', searchQuery = '') {
  const container = document.getElementById('history-log-list');
  container.innerHTML = '';

  const logs = Object.values(state.history).sort((a, b) => b.date.localeCompare(a.date));
  let filtered = [...logs];

  // Apply filters
  const now = new Date();
  if (filterType === 'week') {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(now.getDate() - 7);
    filtered = filtered.filter(item => new Date(item.date) >= oneWeekAgo);
  } else if (filterType === 'month') {
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    filtered = filtered.filter(item => new Date(item.date) >= startOfMonth);
  } else if (filterType === 'year') {
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    filtered = filtered.filter(item => new Date(item.date) >= startOfYear);
  }

  // Apply search query
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(item => {
      const readableDate = formatReadableDate(item.date).toLowerCase();
      const count = String(item.completed);
      return readableDate.includes(query) || count.includes(query);
    });
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state" style="text-align:center; padding:30px; color:var(--text-muted); font-size:0.9rem;">No completions found.</div>`;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'glass-panel log-item';
    
    card.innerHTML = `
      <div class="log-left-details">
        <span class="log-date">${formatReadableDate(item.date)}</span>
        <span class="log-meta-info">Goal was ${item.target} reps • Checked off at ${item.timeCompleted || "PM"}</span>
      </div>
      <div class="log-right-count">
        <span class="log-number-pill completed">+${item.completed}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

// 10. COMPONENT: STATISTICS VIEWS & GRAPH RENDERING
function drawStatsGraph() {
  const chartSvg = document.getElementById('stats-chart');
  chartSvg.innerHTML = '';

  // Get past 30 days data
  const data = [];
  const now = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(now.getDate() - i);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const log = state.history[dateStr];
    data.push({
      dateLabel: d.getDate(),
      value: log && log.isFinished ? log.completed : 0,
      fullDate: dateStr
    });
  }

  const svgWidth = 600;
  const svgHeight = 200;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = svgWidth - paddingLeft - paddingRight;
  const chartHeight = svgHeight - paddingTop - paddingBottom;

  const maxVal = Math.max(...data.map(d => d.value), 60); // min range scale reference

  // Generate dynamic grid line paths
  const gridLinesCount = 4;
  for (let i = 0; i <= gridLinesCount; i++) {
    const yVal = paddingTop + (chartHeight / gridLinesCount) * i;
    const labelVal = Math.round(maxVal - (maxVal / gridLinesCount) * i);
    
    // Grid Lines
    const gridLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    gridLine.setAttribute('x1', paddingLeft);
    gridLine.setAttribute('y1', yVal);
    gridLine.setAttribute('x2', svgWidth - paddingRight);
    gridLine.setAttribute('y2', yVal);
    gridLine.setAttribute('class', 'chart-grid-line');
    chartSvg.appendChild(gridLine);

    // Left Y Axis Label
    const textLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textLabel.setAttribute('x', paddingLeft - 8);
    textLabel.setAttribute('y', yVal + 4);
    textLabel.setAttribute('class', 'chart-axis-label');
    textLabel.setAttribute('text-anchor', 'end');
    textLabel.textContent = labelVal;
    chartSvg.appendChild(textLabel);
  }

  // Draw area & line gradient definitions
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--accent-color)" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="var(--accent-color)" stop-opacity="0"/>
    </linearGradient>
  `;
  chartSvg.appendChild(defs);

  // Compute SVG Points coordinates
  const points = [];
  data.forEach((d, idx) => {
    const x = paddingLeft + (chartWidth / (data.length - 1)) * idx;
    const y = paddingTop + chartHeight - (d.value / maxVal) * chartHeight;
    points.push({ x, y, val: d.value, label: d.dateLabel, fullDate: d.fullDate });
  });

  // Construct Area Path
  let areaD = `M ${points[0].x} ${paddingTop + chartHeight} `;
  points.forEach(p => {
    areaD += `L ${p.x} ${p.y} `;
  });
  areaD += `L ${points[points.length - 1].x} ${paddingTop + chartHeight} Z`;

  const areaPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  areaPath.setAttribute('d', areaD);
  areaPath.setAttribute('class', 'chart-area');
  chartSvg.appendChild(areaPath);

  // Construct Line Path
  let lineD = `M ${points[0].x} ${points[0].y} `;
  for (let i = 1; i < points.length; i++) {
    lineD += `L ${points[i].x} ${points[i].y} `;
  }

  const linePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  linePath.setAttribute('d', lineD);
  linePath.setAttribute('class', 'chart-line');
  chartSvg.appendChild(linePath);

  // Add dots & labels
  points.forEach((p, idx) => {
    // Only show X label for subset to avoid clutter
    if (idx % 3 === 0 || idx === points.length - 1) {
      const textLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      textLabel.setAttribute('x', p.x);
      textLabel.setAttribute('y', paddingTop + chartHeight + 18);
      textLabel.setAttribute('class', 'chart-axis-label');
      textLabel.setAttribute('text-anchor', 'middle');
      textLabel.textContent = p.label;
      chartSvg.appendChild(textLabel);
    }

    // Draw non-zero interactive points
    if (p.val > 0) {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', p.x);
      circle.setAttribute('cy', p.y);
      circle.setAttribute('r', 4);
      circle.setAttribute('class', 'chart-dot');
      
      // Interactive Tooltip Title
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = `${p.val} reps on ${p.fullDate}`;
      circle.appendChild(title);

      chartSvg.appendChild(circle);
    }
  });
}

function updateStatisticsUI() {
  document.getElementById('stat-current-streak').innerText = state.streak.currentStreak;
  document.getElementById('stat-longest-streak').innerText = state.streak.longestStreak;
  document.getElementById('stat-total-completed-days').innerText = state.streak.totalDays;
  document.getElementById('stat-total-pushups').innerText = state.streak.totalPushups;

  // Streak encouraging message
  const current = state.streak.currentStreak;
  const msgEl = document.getElementById('stat-streak-msg');
  if (current === 0) {
    msgEl.innerText = "Start your streak today!";
    msgEl.className = "trend";
  } else {
    msgEl.innerText = "Keep up the grind!";
    msgEl.className = "trend positive";
  }

  // Completion percentage
  const totalDaysLog = Object.keys(state.history).length;
  let completionPct = 0;
  if (totalDaysLog > 0) {
    completionPct = Math.round((state.streak.totalDays / totalDaysLog) * 100);
  }
  document.getElementById('stat-completion-pct-text').innerText = `${completionPct}% completion rate`;

  // Reps average
  let activeAvg = 0;
  if (state.streak.totalDays > 0) {
    activeAvg = Math.round(state.streak.totalPushups / state.streak.totalDays);
  }
  document.getElementById('stat-average-pushups').innerText = `Avg: ${activeAvg} reps / active day`;

  drawStatsGraph();
}

// 11. COMPONENT: ACHIEVEMENTS POPULATION
function populateAchievements() {
  const container = document.getElementById('achievements-list-grid');
  container.innerHTML = '';

  const unlockedCount = state.unlockedAchievements.length;
  const totalCount = SYSTEM_ACHIEVEMENTS.length;
  
  document.getElementById('achievement-unlocked-ratio').innerText = `${unlockedCount} of ${totalCount} Unlocked`;
  
  const percentage = Math.round((unlockedCount / totalCount) * 100);
  document.getElementById('achievement-progress-bar').style.width = `${percentage}%`;

  SYSTEM_ACHIEVEMENTS.forEach(ach => {
    const isUnlocked = state.unlockedAchievements.includes(ach.id);
    const card = document.createElement('div');
    card.className = `glass-panel achievement-card ${isUnlocked ? 'unlocked' : ''}`;
    
    card.innerHTML = `
      <div class="achievement-icon-wrapper">
        <span style="font-size: 1.5rem;">${ach.icon}</span>
      </div>
      <div class="achievement-details">
        <h4>${ach.name}</h4>
        <p>${ach.desc}</p>
        ${isUnlocked ? `<span class="achievement-unlock-date">✓ Milestone unlocked</span>` : ''}
      </div>
    `;
    container.appendChild(card);
  });
}

// 12. COMPONENT: SETTINGS INTERACTIVE CONTROLS
function initSettingsHandlers() {
  const minInput = document.getElementById('settings-min-pushups');
  const maxInput = document.getElementById('settings-max-pushups');
  const themeSelect = document.getElementById('settings-theme-select');
  const soundToggle = document.getElementById('settings-sound-toggle');
  const notifyToggle = document.getElementById('settings-notification-toggle');
  const notifyTimeInput = document.getElementById('settings-notification-time');

  // Load defaults
  minInput.value = state.settings.minPushups;
  maxInput.value = state.settings.maxPushups;
  themeSelect.value = state.settings.theme;
  soundToggle.checked = state.settings.soundEnabled;
  notifyToggle.checked = state.settings.notificationsEnabled;
  notifyTimeInput.value = state.settings.notificationTime;

  // Toggle rows
  document.getElementById('notification-time-row').style.display = notifyToggle.checked ? 'flex' : 'none';

  // Apply visual theme
  document.body.className = state.settings.theme;

  // Listeners
  minInput.addEventListener('change', () => {
    const minVal = Math.max(5, parseInt(minInput.value) || 5);
    minInput.value = minVal;
    if (minVal > state.settings.maxPushups) {
      state.settings.maxPushups = minVal;
      maxInput.value = minVal;
    }
    state.settings.minPushups = minVal;
    saveSettings();
  });

  maxInput.addEventListener('change', () => {
    const maxVal = Math.max(5, parseInt(maxInput.value) || 5);
    maxInput.value = maxVal;
    if (maxVal < state.settings.minPushups) {
      state.settings.minPushups = maxVal;
      minInput.value = maxVal;
    }
    state.settings.maxPushups = maxVal;
    saveSettings();
  });

  themeSelect.addEventListener('change', () => {
    const selection = themeSelect.value;
    state.settings.theme = selection;
    document.body.className = selection;
    saveSettings();
    showToast("Theme Updated", `Changed to ${selection.split('-')[1].toUpperCase()} mode.`);
  });

  soundToggle.addEventListener('change', () => {
    state.settings.soundEnabled = soundToggle.checked;
    saveSettings();
    updateVolumeIcon();
  });

  notifyToggle.addEventListener('change', () => {
    state.settings.notificationsEnabled = notifyToggle.checked;
    document.getElementById('notification-time-row').style.display = notifyToggle.checked ? 'flex' : 'none';
    saveSettings();

    if (notifyToggle.checked) {
      requestNotificationPermission();
    }
  });

  notifyTimeInput.addEventListener('change', () => {
    state.settings.notificationTime = notifyTimeInput.value;
    saveSettings();
    showToast("Notification Time set", `Reminders scheduled for ${notifyTimeInput.value}`);
  });

  // Re-generate target button
  document.getElementById('btn-generate-new-challenge').addEventListener('click', () => {
    if (state.activeSession.isFinished) {
      showToast("Cannot Reset Completed Challenge", "Today's challenge has already been completed.", "error");
      return;
    }
    if (confirm("Reset current progress and generate a new target value?")) {
      const todayStr = getTodayDateString();
      const generator = seedRandom(todayStr + "_regenerated_" + Date.now()); // Break seed to force new random
      const range = state.settings.maxPushups - state.settings.minPushups + 1;
      const target = Math.floor(generator() * range) + state.settings.minPushups;
      
      state.activeSession.completed = 0;
      state.activeSession.target = target;
      saveActiveSession();
      updateDashboardUI();
      showToast("New Challenge Generated", `Goal set to ${target} reps.`);
    }
  });

  // Backup handlers
  document.getElementById('btn-export-data').addEventListener('click', exportBackupJSON);
  document.getElementById('btn-import-trigger').addEventListener('click', () => {
    document.getElementById('file-import-input').click();
  });
  document.getElementById('file-import-input').addEventListener('change', importBackupJSON);

  // Clear data triggers
  document.getElementById('btn-reset-achievements').addEventListener('click', () => {
    if (confirm("Are you sure you want to lock all achievements? This will reset your unlocked medals progress.")) {
      state.unlockedAchievements = [];
      saveAchievements();
      populateAchievements();
      showToast("Achievements Reset", "All badges are locked again.", "success");
    }
  });

  document.getElementById('btn-reset-all').addEventListener('click', () => {
    if (confirm("CRITICAL WARNING: This will permanently delete ALL progress history, streaks, and reset app settings. This cannot be undone. Proceed?")) {
      localStorage.clear();
      // Reload defaults
      state.settings = { ...DEFAULT_SETTINGS };
      state.streak = { ...DEFAULT_STREAK };
      state.history = {};
      state.unlockedAchievements = [];
      
      const todayStr = getTodayDateString();
      const range = state.settings.maxPushups - state.settings.minPushups + 1;
      const target = Math.floor(Math.random() * range) + state.settings.minPushups;
      
      state.activeSession = {
        date: todayStr,
        completed: 0,
        target: target,
        isFinished: false
      };
      
      saveSettings();
      saveStreak();
      saveHistory();
      saveActiveSession();
      saveAchievements();
      
      // Update displays
      document.body.className = state.settings.theme;
      minInput.value = state.settings.minPushups;
      maxInput.value = state.settings.maxPushups;
      themeSelect.value = state.settings.theme;
      soundToggle.checked = state.settings.soundEnabled;
      notifyToggle.checked = state.settings.notificationsEnabled;
      notifyTimeInput.value = state.settings.notificationTime;
      
      updateDashboardUI();
      populateAchievements();
      
      showToast("Data Wiped", "All progress data has been successfully cleared.", "success");
    }
  });
}

function updateVolumeIcon() {
  const icon = document.getElementById('volume-icon');
  if (state.settings.soundEnabled) {
    icon.innerHTML = `
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    `;
  } else {
    icon.innerHTML = `
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <line x1="23" y1="9" x2="17" y2="15"></line>
      <line x1="17" y1="9" x2="23" y2="15"></line>
    `;
  }
}

// 13. COMPONENT: DATA IMPORT / EXPORT BACKUPS
function exportBackupJSON() {
  const backup = {
    settings: state.settings,
    streak: state.streak,
    history: state.history,
    unlockedAchievements: state.unlockedAchievements
  };
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
  const dlAnchorElem = document.createElement('a');
  dlAnchorElem.setAttribute("href", dataStr);
  dlAnchorElem.setAttribute("download", `daily_pushup_backup_${getTodayDateString()}.json`);
  dlAnchorElem.click();
  showToast("Backup Created", "Data successfully exported to JSON.");
}

function importBackupJSON(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const parsed = JSON.parse(evt.target.result);
      if (parsed.settings && parsed.history && parsed.streak) {
        state.settings = parsed.settings;
        state.history = parsed.history;
        state.streak = parsed.streak;
        state.unlockedAchievements = parsed.unlockedAchievements || [];
        
        saveSettings();
        saveHistory();
        saveStreak();
        saveAchievements();
        
        // Sync active session today
        const todayStr = getTodayDateString();
        if (state.history[todayStr]) {
          state.activeSession = {
            date: todayStr,
            completed: state.history[todayStr].completed,
            target: state.history[todayStr].target,
            isFinished: state.history[todayStr].isFinished
          };
          saveActiveSession();
        }

        // Refresh app layout
        updateDashboardUI();
        initSettingsHandlers();
        populateAchievements();
        showToast("Backup Restored", "All tracking values successfully synced.", "success");
      } else {
        showToast("Import Failed", "Invalid backup structure format.", "error");
      }
    } catch (err) {
      showToast("Parsing Error", "Could not parse JSON file contents.", "error");
    }
  };
  reader.readAsText(file);
}

// 14. COMPONENT: SYSTEM PUSH REMINDER NOTIFICATIONS
function requestNotificationPermission() {
  if (!('Notification' in window)) {
    showToast("Notifications not supported", "This browser does not support reminders.", "error");
    return;
  }
  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      showToast("Permission Granted", "You will now receive daily push up challenges.");
    } else {
      document.getElementById('settings-notification-toggle').checked = false;
      state.settings.notificationsEnabled = false;
      saveSettings();
    }
  });
}

// Mock browser trigger checks for demonstration
function checkNotificationReminders() {
  if (!state.settings.notificationsEnabled || Notification.permission !== 'granted') return;
  
  // Real PWAs schedule background syncs. In simple SPA PWA, verify time triggers
  const now = new Date();
  const timeParts = state.settings.notificationTime.split(':');
  const targetHour = parseInt(timeParts[0]);
  const targetMin = parseInt(timeParts[1]);

  if (now.getHours() === targetHour && now.getMinutes() === targetMin) {
    if (!state.activeSession.isFinished) {
      new Notification("Daily Push-Up Challenge", {
        body: `Today's challenge target is ${state.activeSession.target} pushups! Get on it.`,
        icon: 'assets/icons/icon-192.png'
      });
    }
  }
}

// 15. INITIALIZATION & SINGLE PAGE NAVIGATION NAVIGATION
document.addEventListener('DOMContentLoaded', () => {
  loadStateFromStorage();
  
  // Confetti Init
  CONFETTI.init();

  // Navigation Logic
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.app-view');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      AUDIO_SYNTH.play('click');
      const targetViewId = item.getAttribute('data-target');
      
      // Update Nav active
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      // Update active view
      views.forEach(v => {
        if (v.id === targetViewId) {
          v.classList.add('active-view');
          v.setAttribute('aria-hidden', 'false');
        } else {
          v.classList.remove('active-view');
          v.setAttribute('aria-hidden', 'true');
        }
      });

      // Special page load hooks
      if (targetViewId === 'view-history') {
        drawCalendarGrid();
        populateHistoryList();
      } else if (targetViewId === 'view-statistics') {
        calculateStreaks();
        updateStatisticsUI();
      } else if (targetViewId === 'view-achievements') {
        populateAchievements();
      }
    });
  });

  // Mute Header toggle button
  document.getElementById('mute-toggle-btn').addEventListener('click', () => {
    state.settings.soundEnabled = !state.settings.soundEnabled;
    saveSettings();
    updateVolumeIcon();
    document.getElementById('settings-sound-toggle').checked = state.settings.soundEnabled;
    showToast("Volume", state.settings.soundEnabled ? "Sounds Unmuted" : "Sounds Muted");
  });

  // Circular progress adjustments buttons
  document.getElementById('btn-add-1').addEventListener('click', () => handleAddCount(1));
  document.getElementById('btn-add-5').addEventListener('click', () => handleAddCount(5));
  document.getElementById('btn-add-10').addEventListener('click', () => handleAddCount(10));
  document.getElementById('btn-undo').addEventListener('click', handleUndo);
  document.getElementById('btn-reset').addEventListener('click', handleResetToday);
  document.getElementById('btn-complete-challenge').addEventListener('click', completeChallenge);

  // Close popup details overlay
  document.getElementById('btn-close-dialogue').addEventListener('click', () => {
    const overlay = document.getElementById('day-dialogue-overlay');
    overlay.style.display = 'none';
    overlay.setAttribute('aria-hidden', 'true');
  });

  // Close when clicking overlay backdrop
  document.getElementById('day-dialogue-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'day-dialogue-overlay') {
      const overlay = document.getElementById('day-dialogue-overlay');
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
    }
  });

  // History Page - Search & Filtering
  document.getElementById('history-search-input').addEventListener('input', (e) => {
    const activeFilter = document.querySelector('.filter-tab.active').getAttribute('data-filter');
    populateHistoryList(activeFilter, e.target.value);
  });

  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      AUDIO_SYNTH.play('click');
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');
      const query = document.getElementById('history-search-input').value;
      populateHistoryList(filter, query);
    });
  });

  // Calendar prev/next buttons
  document.getElementById('cal-prev-month').addEventListener('click', () => {
    AUDIO_SYNTH.play('click');
    calendarCurrentMonth--;
    if (calendarCurrentMonth < 0) {
      calendarCurrentMonth = 11;
      calendarCurrentYear--;
    }
    drawCalendarGrid();
  });

  document.getElementById('cal-next-month').addEventListener('click', () => {
    AUDIO_SYNTH.play('click');
    calendarCurrentMonth++;
    if (calendarCurrentMonth > 11) {
      calendarCurrentMonth = 0;
      calendarCurrentYear++;
    }
    drawCalendarGrid();
  });

  // Register Settings Handlers
  initSettingsHandlers();
  updateVolumeIcon();

  // Load default UI values
  updateDashboardUI();

  // Register service worker if supported
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js')
        .then(reg => console.log('ServiceWorker registration successful with scope: ', reg.scope))
        .catch(err => console.error('ServiceWorker registration failed: ', err));
    });
  }

  // capture browser check reminder triggers
  setInterval(checkNotificationReminders, 60000); // Check every minute
});

// 16. PWA INSTALL BANNER EVENT HANDLING
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent Chrome 67 and earlier from automatically showing the prompt
  e.preventDefault();
  // Stash the event so it can be triggered later.
  deferredPrompt = e;
  // Update UI notify parent
  const installBtn = document.getElementById('pwa-install-btn');
  if (installBtn) {
    installBtn.style.display = 'flex';
    installBtn.addEventListener('click', () => {
      // Hide button
      installBtn.style.display = 'none';
      // Show the prompt
      deferredPrompt.prompt();
      // Wait for the user to respond to the prompt
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the A2HS prompt');
        } else {
          console.log('User dismissed the A2HS prompt');
        }
        deferredPrompt = null;
      });
    });
  }
});
