import { create } from 'zustand';
import type { CoachId } from '../content/coaches';
import { isYesterday, todayKey } from '../lib/dates';
import { loadJSON, saveJSON } from '../lib/storage';

type DayLog = {
  date: string; // YYYY-MM-DD
  waterMl: number; // total em ml
  trained: boolean;
  ran: boolean;
  workoutNote: string; // o que treinou
  note: string; // diário geral
  submitted: boolean; // dia finalizado
};

type Settings = {
  coachId: CoachId;
  intensity: 0 | 1 | 2;
  remindersEnabled: boolean;
};

type Streak = {
  current: number;
  lastCompletedDate: string | null;
};

type CustomCoach = {
  unlocked: boolean;
  name: string;
  imageUri: string | null;
  phrases: string[];
};

export type State = {
  hydrated: boolean;

  settings: Settings;
  streak: Streak;
  logs: Record<string, DayLog>;
  customCoach: CustomCoach;

  hydrate: () => Promise<void>;
  setCoach: (coachId: CoachId) => void;

  ensureToday: () => void;

  setNote: (text: string) => void;
  setWorkoutNote: (text: string) => void;

  addWater: (ml: number) => void;
  resetWater: () => void;

  toggleTrained: () => void;
  toggleRan: () => void;

  submitDay: () => void;

  setCustomCoachUnlocked: (value: boolean) => void;
  setCustomCoachName: (name: string) => void;
  setCustomCoachImageUri: (uri: string | null) => void;
  setCustomCoachPhrase: (index: number, text: string) => void;
};

const KEY = 'azstreak:v1';

const defaultState = {
  hydrated: false,
  settings: { coachId: 'flow' as CoachId, intensity: 1 as const, remindersEnabled: false },
  streak: { current: 0, lastCompletedDate: null as string | null },
  logs: {} as Record<string, DayLog>,
  customCoach: {
  unlocked: false,
  name: '',
  imageUri: null,
  phrases: ['', '', '', '', ''],
},
};

// migração simples: suporta dados antigos (waterCount/done)
function migrateIfNeeded(raw: any): typeof defaultState {
  if (!raw || typeof raw !== 'object') return defaultState;

  const out: typeof defaultState = {
  ...defaultState,
  ...raw,
  settings: { ...defaultState.settings, ...(raw.settings ?? {}) },
  streak: { ...defaultState.streak, ...(raw.streak ?? {}) },
  logs: { ...(raw.logs ?? {}) },
  customCoach: {
    ...defaultState.customCoach,
    ...(raw.customCoach ?? {}),
  },
  hydrated: false,
};

  const migratedLogs: Record<string, DayLog> = {};
  for (const [k, v] of Object.entries(out.logs)) {
    const anyLog = v as any;

    // se já está no formato novo
    if (typeof anyLog?.waterMl === 'number' && typeof anyLog?.submitted === 'boolean') {
      migratedLogs[k] = anyLog as DayLog;
      continue;
    }

    // formato antigo -> novo
    const waterCount = typeof anyLog?.waterCount === 'number' ? anyLog.waterCount : 0;
    migratedLogs[k] = {
      date: anyLog?.date ?? k,
      waterMl: waterCount * 250, // assume 1 "copo" antigo = 250ml
      trained: Boolean(anyLog?.trained),
      ran: Boolean(anyLog?.ran),
      workoutNote: '',
      note: typeof anyLog?.note === 'string' ? anyLog.note : '',
      submitted: Boolean(anyLog?.done), // done antigo vira submitted
    };

    
  }

  out.logs = migratedLogs;
  return out;
}

export const useAppStore = create<State>((set, get) => ({
  ...defaultState,

  hydrate: async () => {
    const savedRaw = await loadJSON<any>(KEY, defaultState);
    const saved = migrateIfNeeded(savedRaw);
    set({ ...saved, hydrated: true });
  },

  setCoach: (coachId) => {
    set((s) => ({ settings: { ...s.settings, coachId } }));
    saveJSON(KEY, { ...get(), hydrated: false });
  },

  ensureToday: () => {
    const k = todayKey();
    const { logs } = get();
    if (!logs[k]) {
      set((s) => ({
        logs: {
          ...s.logs,
          [k]: {
            date: k,
            waterMl: 0,
            trained: false,
            ran: false,
            workoutNote: '',
            note: '',
            submitted: false,
          },
        },
      }));
      saveJSON(KEY, { ...get(), hydrated: false });
    }
  },

  setNote: (text) => {
    const k = todayKey();
    get().ensureToday();
    set((s) => ({
      logs: { ...s.logs, [k]: { ...s.logs[k], note: text } },
    }));
    saveJSON(KEY, { ...get(), hydrated: false });
  },

  setWorkoutNote: (text) => {
    const k = todayKey();
    get().ensureToday();
    set((s) => ({
      logs: { ...s.logs, [k]: { ...s.logs[k], workoutNote: text } },
    }));
    saveJSON(KEY, { ...get(), hydrated: false });
  },

  addWater: (ml) => {
    const k = todayKey();
    get().ensureToday();
    set((s) => {
      const cur = s.logs[k];
      return {
        logs: {
          ...s.logs,
          [k]: { ...cur, waterMl: cur.waterMl + ml },
        },
      };
    });
    saveJSON(KEY, { ...get(), hydrated: false });
  },

  resetWater: () => {
    const k = todayKey();
    get().ensureToday();
    set((s) => ({
      logs: {
        ...s.logs,
        [k]: { ...s.logs[k], waterMl: 0 },
      },
    }));
    saveJSON(KEY, { ...get(), hydrated: false });
  },

  toggleTrained: () => {
    const k = todayKey();
    get().ensureToday();
    set((s) => {
      const cur = s.logs[k];
      return {
        logs: { ...s.logs, [k]: { ...cur, trained: !cur.trained } },
      };
    });
    saveJSON(KEY, { ...get(), hydrated: false });
  },

  toggleRan: () => {
    const k = todayKey();
    get().ensureToday();
    set((s) => {
      const cur = s.logs[k];
      return {
        logs: { ...s.logs, [k]: { ...cur, ran: !cur.ran } },
      };
    });
    saveJSON(KEY, { ...get(), hydrated: false });
  },

  submitDay: () => {
    const k = todayKey();
    get().ensureToday();

    const state = get();
    const today = state.logs[k];

    const didSomething =
      today.waterMl > 0 ||
      today.trained ||
      today.ran ||
      today.workoutNote.trim().length > 0 ||
      today.note.trim().length > 0;

    if (!didSomething) return;

    if (today.submitted && state.streak.lastCompletedDate === k) return;

    const last = state.streak.lastCompletedDate;

    let nextStreak = 1;
    if (last && isYesterday(last, k)) {
      nextStreak = state.streak.current + 1;
    }

    set({
      streak: { current: nextStreak, lastCompletedDate: k },
      logs: {
        ...state.logs,
        [k]: { ...today, submitted: true },
      },
    });

    saveJSON(KEY, { ...get(), hydrated: false });
  },
  setCustomCoachUnlocked: (value) => {
  set((s) => ({
    customCoach: {
      ...s.customCoach,
      unlocked: value,
    },
  }));
  saveJSON(KEY, { ...get(), hydrated: false });
},

setCustomCoachName: (name) => {
  set((s) => ({
    customCoach: {
      ...s.customCoach,
      name,
    },
  }));
  saveJSON(KEY, { ...get(), hydrated: false });
},

setCustomCoachImageUri: (uri) => {
  set((s) => ({
    customCoach: {
      ...s.customCoach,
      imageUri: uri,
    },
  }));
  saveJSON(KEY, { ...get(), hydrated: false });
},

setCustomCoachPhrase: (index, text) => {
  set((s) => {
    const nextPhrases = [...s.customCoach.phrases];
    nextPhrases[index] = text;

    return {
      customCoach: {
        ...s.customCoach,
        phrases: nextPhrases,
      },
    };
  });
  saveJSON(KEY, { ...get(), hydrated: false });
},
}));
