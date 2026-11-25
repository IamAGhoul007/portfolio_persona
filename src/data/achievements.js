export const ACHIEVEMENT_STORAGE_KEY = 'p3_device_achievements_v1';

export const ACHIEVEMENT_TIERS = {
  EASY: { label: 'EASY', color: '#00D2FF', bg: 'rgba(0, 210, 255, 0.14)' },
  MEDIUM: { label: 'MEDIUM', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.14)' },
  HARD: { label: 'HARD', color: '#FF1E44', bg: 'rgba(255, 30, 68, 0.16)' },
  IMPOSSIBLE: { label: 'IMPOSSIBLE', color: '#FFE600', bg: 'rgba(255, 230, 0, 0.15)' },
};

export const ACHIEVEMENTS = [
  // EASY (4)
  {
    id: 'first-contact',
    title: 'S.E.E.S. OPERATIVE',
    tier: 'EASY',
    xp: 50,
    description: 'Explore at least 4 different tactical tabs across the portfolio.',
    progressKey: 'tabsVisitedCount',
    progressTarget: 4,
  },
  {
    id: 'aegis-briefing',
    title: 'INTEL BRIEFING',
    tier: 'EASY',
    xp: 50,
    description: 'Query the Aegis Tactical Intel terminal on the HOME deck.',
    progressKey: 'aegisQueries',
    progressTarget: 1,
  },
  {
    id: 'sound-check',
    title: 'IWATODAI FREQUENCY',
    tier: 'EASY',
    xp: 50,
    description: 'Adjust the BGM Volume slider or toggle audio/scanline settings in SYSTEM.',
    progressKey: 'systemTuned',
    progressTarget: 1,
  },
  {
    id: 'arcana-inspector',
    title: 'ARCANA INSPECTOR',
    tier: 'EASY',
    xp: 50,
    description: 'Inspect a certification or toggle "Featured Arcana Only" in EQUIP.',
    progressKey: 'equipChecked',
    progressTarget: 1,
  },

  // MEDIUM (4)
  {
    id: 'skill-overclock-15',
    title: 'PERSONA AWAKENING',
    tier: 'MEDIUM',
    xp: 120,
    description: 'Overclock 15 unique technical skills in the SKILL arsenal.',
    progressKey: 'skillsClickedCount',
    progressTarget: 15,
  },
  {
    id: 'sim-trinity',
    title: 'VELVET SIMULATIONIST',
    tier: 'MEDIUM',
    xp: 150,
    description: 'Launch all 3 live AI simulators (Ecommerce, Telecom, Sentiment) in PERSONA.',
    progressKey: 'simsLaunchedCount',
    progressTarget: 3,
  },
  {
    id: 'all-sectors-cleared',
    title: 'TARTARUS EXPLORER',
    tier: 'MEDIUM',
    xp: 150,
    description: 'Visit all 9 main sectors (HOME through SYSTEM including ACHIEVEMENTS).',
    progressKey: 'tabsVisitedCount',
    progressTarget: 9,
  },
  {
    id: 'archive-critic',
    title: 'SOCIAL LINK RANK MAX',
    tier: 'MEDIUM',
    xp: 150,
    description: 'Award a 5-Star rating in COMMU AND prepare a Direct Dispatch in Contact.',
    progressKey: 'socialLinkMax',
    progressTarget: 2,
  },

  // HARD (4)
  {
    id: 'arsenal-lv15',
    title: 'OMNIPOTENT ARSENAL',
    tier: 'HARD',
    xp: 350,
    description: 'Overclock all 28 skills on this device AND reach Operative LV 15 in one session.',
    progressKey: 'arsenalAndLv15',
    progressTarget: 2,
  },
  {
    id: 'tri-bench-master',
    title: 'ZERO-TOLERANCE SENTINEL',
    tier: 'HARD',
    xp: 350,
    description: 'Master all 3 simulators: trigger HITL + toggle guard, run Telecom RF at 95% threshold with both checks on, and analyze a 20+ char custom review.',
    progressKey: 'triBenchMastery',
    progressTarget: 3,
  },
  {
    id: 'shadow-conqueror',
    title: 'SHADOW CONQUEROR',
    tier: 'HARD',
    xp: 400,
    description: 'Unlock [SECRET] Tic-Tac-Toe (20 Celebrate bursts) and defeat Shadow AI 5 times on Balanced or Ruthless.',
    progressKey: 'shadowWins',
    progressTarget: 5,
  },
  {
    id: 'konami-sees',
    title: 'THE WILD CARD OVERRIDE',
    tier: 'HARD',
    xp: 400,
    description: 'Enter ↑ ↑ ↓ ↓ ← → ← → B A on keyboard, or tap the Moon Phase HUD 12 times rapidly.',
    progressKey: 'wildCardTriggered',
    progressTarget: 1,
  },

  // IMPOSSIBLE (4)
  {
    id: 'overdrive-300',
    title: 'TARTARUS MARATHON 300',
    tier: 'IMPOSSIBLE',
    xp: 1000,
    description: 'Unleash 300 Celebrate Confetti bursts in SYSTEM (persisted on this device).',
    progressKey: 'celebrateTotal',
    progressTarget: 300,
  },
  {
    id: 'ruthless-gauntlet',
    title: 'VELVET GRANDMASTER',
    tier: 'IMPOSSIBLE',
    xp: 1500,
    description: 'Hold 10 consecutive undefeated games (win or draw) vs Ruthless Shadow AI. Any loss resets streak to 0.',
    progressKey: 'ruthlessStreak',
    progressTarget: 10,
  },
  {
    id: 'dark-hour-ritual',
    title: 'MIDNIGHT HOUR RITUAL',
    tier: 'IMPOSSIBLE',
    xp: 1500,
    description: 'During the Dark Hour (00:00–00:59 local time), overclock a skill, launch a simulator, AND finish a [SECRET] Shadow match.',
    progressKey: 'darkHourRitual',
    progressTarget: 3,
  },
  {
    id: 'messiah-ascension',
    title: 'MESSIAH // THE FOOL’S PEAK',
    tier: 'IMPOSSIBLE',
    xp: 2500,
    description: 'Reach Operative LV 30 in a single session AND unlock at least 12 other trophies on this device.',
    progressKey: 'messiahPeak',
    progressTarget: 2,
  },
];

export function createInitialAchievementState() {
  return {
    unlocked: {}, // { [id]: ISOString }
    stats: {
      tabsVisited: ['HOME'],
      skillsClicked: [],
      simsLaunched: [],
      aegisQueries: 0,
      systemTuned: 0,
      equipChecked: 0,
      hitlEscalated: false,
      hitlToggled: false,
      ratedFiveStars: 0,
      contactDispatched: 0,
      telecomMastered: 0,
      sentimentCustomAnalyzed: 0,
      shadowWins: 0,
      ruthlessStreak: 0,
      celebrateTotal: 0,
      wildCardTriggered: 0,
      darkHourSkill: false,
      darkHourSim: false,
      darkHourShadow: false,
    },
  };
}

export function loadAchievementState() {
  const base = createInitialAchievementState();
  if (typeof window === 'undefined') return base;
  try {
    const raw = window.localStorage.getItem(ACHIEVEMENT_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    return {
      unlocked: parsed.unlocked && typeof parsed.unlocked === 'object' ? parsed.unlocked : {},
      stats: {
        ...base.stats,
        ...(parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {}),
        tabsVisited: Array.isArray(parsed.stats?.tabsVisited) ? parsed.stats.tabsVisited : ['HOME'],
        skillsClicked: Array.isArray(parsed.stats?.skillsClicked) ? parsed.stats.skillsClicked : [],
        simsLaunched: Array.isArray(parsed.stats?.simsLaunched) ? parsed.stats.simsLaunched : [],
      },
    };
  } catch (e) {
    return base;
  }
}

export function saveAchievementState(state) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

export function getAchievementProgress(achievement, stats, context = {}) {
  const sessionLevel = Number(context.sessionLevel || 0);
  const unlockedOtherCount = Number(context.unlockedCountExcludingMessiah || 0);

  switch (achievement.progressKey) {
    case 'tabsVisitedCount':
      return Math.min(achievement.progressTarget, (stats.tabsVisited || []).length);
    case 'skillsClickedCount':
      return Math.min(achievement.progressTarget, (stats.skillsClicked || []).length);
    case 'simsLaunchedCount':
      return Math.min(achievement.progressTarget, (stats.simsLaunched || []).length);
    case 'socialLinkMax':
      return (stats.ratedFiveStars ? 1 : 0) + (stats.contactDispatched ? 1 : 0);
    case 'arsenalAndLv15':
      return ((stats.skillsClicked || []).length >= 28 ? 1 : 0) + (sessionLevel >= 15 ? 1 : 0);
    case 'triBenchMastery':
      return (
        (stats.hitlEscalated && stats.hitlToggled ? 1 : 0) +
        (stats.telecomMastered ? 1 : 0) +
        (stats.sentimentCustomAnalyzed ? 1 : 0)
      );
    case 'darkHourRitual':
      return (
        (stats.darkHourSkill ? 1 : 0) +
        (stats.darkHourSim ? 1 : 0) +
        (stats.darkHourShadow ? 1 : 0)
      );
    case 'messiahPeak':
      return (sessionLevel >= 30 ? 1 : 0) + (unlockedOtherCount >= 12 ? 1 : 0);
    default:
      return Math.min(achievement.progressTarget, Number(stats[achievement.progressKey] || 0));
  }
}

export function getAchievementSublabel(achievement, stats, context = {}) {
  const sessionLevel = Number(context.sessionLevel || 0);
  const unlockedOtherCount = Number(context.unlockedCountExcludingMessiah || 0);

  if (achievement.id === 'arsenal-lv15') {
    return `Skills ${(stats.skillsClicked || []).length}/28 · Session LV ${Math.min(15, sessionLevel)}/15`;
  }
  if (achievement.id === 'messiah-ascension') {
    return `Trophies ${Math.min(12, unlockedOtherCount)}/12 · Session LV ${Math.min(30, sessionLevel)}/30`;
  }
  if (achievement.id === 'dark-hour-ritual') {
    return `00:xx Steps: Skill ${stats.darkHourSkill ? '✓' : '·'} | Sim ${stats.darkHourSim ? '✓' : '·'} | Shadow ${stats.darkHourShadow ? '✓' : '·'}`;
  }
  if (achievement.id === 'tri-bench-master') {
    return `Ecom ${stats.hitlEscalated && stats.hitlToggled ? '✓' : '·'} | Telecom ${stats.telecomMastered ? '✓' : '·'} | NLP ${stats.sentimentCustomAnalyzed ? '✓' : '·'}`;
  }
  return null;
}

export function evaluateAchievements(state, context = {}) {
  const nextUnlocked = { ...state.unlocked };
  const newlyUnlocked = [];
  const nowIso = new Date().toISOString();

  const nonMessiahUnlocked = () =>
    Object.keys(nextUnlocked).filter((id) => id !== 'messiah-ascension').length;

  for (const ach of ACHIEVEMENTS) {
    if (nextUnlocked[ach.id]) continue;
    const val = getAchievementProgress(ach, state.stats, {
      ...context,
      unlockedCountExcludingMessiah: nonMessiahUnlocked(),
    });
    if (val >= ach.progressTarget) {
      nextUnlocked[ach.id] = nowIso;
      newlyUnlocked.push(ach);
    }
  }

  // Re-check messiah-ascension in case another trophy in this same tick pushed unlocked count to 12
  const messiah = ACHIEVEMENTS.find((a) => a.id === 'messiah-ascension');
  if (messiah && !nextUnlocked[messiah.id]) {
    const val = getAchievementProgress(messiah, state.stats, {
      ...context,
      unlockedCountExcludingMessiah: nonMessiahUnlocked(),
    });
    if (val >= messiah.progressTarget) {
      nextUnlocked[messiah.id] = nowIso;
      newlyUnlocked.push(messiah);
    }
  }

  return {
    nextState: {
      ...state,
      unlocked: nextUnlocked,
    },
    newlyUnlocked,
  };
}
