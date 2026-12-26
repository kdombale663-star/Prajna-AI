import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEMO_USER,
  INITIAL_DIAGNOSES,
  INITIAL_DOCUMENTS,
  INITIAL_HISTORY,
  INITIAL_QUIZ_RESULTS,
  INITIAL_WEEKLY_PROGRESS,
  TOPICS,
} from '../data/seedData.js';
import { buildDiagnosisFromResult, scoreQuizAttempt } from '../utils/aiEngine.js';

const STORAGE_KEY = 'prajna_ai_state_v1';

function createInitialState() {
  return {
    auth: {
      isAuthenticated: false,
      rememberMe: true,
      currentUserEmail: DEMO_USER.email,
    },
    user: DEMO_USER,
    accounts: [DEMO_USER],
    documents: INITIAL_DOCUMENTS,
    topicMastery: Object.fromEntries(
      Object.entries(TOPICS).map(([id, t]) => [id, t.mastery])
    ),
    quizResults: INITIAL_QUIZ_RESULTS,
    diagnoses: INITIAL_DIAGNOSES,
    reteachCompleted: {},
    history: INITIAL_HISTORY,
    weeklyProgress: INITIAL_WEEKLY_PROGRESS,
    settings: {
      reducedMotion: false,
      highQuality3D: true,
      defaultExplanationLevel: 'beginner',
    },
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      auth: { ...base.auth, ...(parsed.auth || {}) },
      user: { ...base.user, ...(parsed.user || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) },
      topicMastery: { ...base.topicMastery, ...(parsed.topicMastery || {}) },
      diagnoses: { ...base.diagnoses, ...(parsed.diagnoses || {}) },
    };
  } catch {
    return createInitialState();
  }
}

const PrajnaContext = createContext(null);

export function PrajnaProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const appendHistory = useCallback((entry) => {
    setState((prev) => ({
      ...prev,
      history: [
        {
          id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: new Date().toISOString(),
          ...entry,
        },
        ...prev.history,
      ],
    }));
  }, []);

  const login = useCallback((email, password, rememberMe = true) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    const account = state.accounts.find(
      (a) => a.email.toLowerCase() === normalizedEmail
    );
    if (!account) {
      return { ok: false, error: 'No account found with that email. Try student@prajna.ai.' };
    }
    if (account.passwordHash !== password) {
      return { ok: false, error: 'Incorrect password. Demo password is prajna123.' };
    }
    setState((prev) => ({
      ...prev,
      auth: { isAuthenticated: true, rememberMe, currentUserEmail: account.email },
      user: account,
    }));
    return { ok: true };
  }, [state.accounts]);

  const signup = useCallback(({ name, email, password, role }) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    if (!name.trim() || !normalizedEmail || !password) {
      return { ok: false, error: 'Please complete all required fields.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    const exists = state.accounts.some(
      (a) => a.email.toLowerCase() === normalizedEmail
    );
    if (exists) {
      return { ok: false, error: 'An account with that email already exists.' };
    }
    const newUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: password,
      role: role?.trim() || 'Student Learner',
      institution: 'Independent Academy',
      goal: 'Build strong foundations in Python and problem solving',
      preferredLevel: 'beginner',
      dailyGoalMinutes: 30,
      streakDays: 1,
      joinedDate: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      accounts: [...prev.accounts, newUser],
      user: newUser,
      auth: { isAuthenticated: true, rememberMe: true, currentUserEmail: newUser.email },
      history: [
        {
          id: `hist-${Date.now()}`,
          type: 'profile',
          title: `Created account for ${newUser.name}`,
          detail: 'Ready to upload PDFs and begin adaptive learning',
          timestamp: new Date().toISOString(),
        },
        ...prev.history,
      ],
    }));
    return { ok: true };
  }, [state.accounts]);

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      auth: { ...prev.auth, isAuthenticated: false },
    }));
  }, []);

  const addDocument = useCallback((doc) => {
    setState((prev) => ({
      ...prev,
      documents: [doc, ...prev.documents],
      history: [
        {
          id: `hist-${Date.now()}`,
          type: 'upload',
          title: `Uploaded ${doc.title}`,
          detail: `${doc.pages} pages analyzed · ${doc.chapters.length} chapters extracted`,
          timestamp: new Date().toISOString(),
          documentId: doc.id,
          topicId: doc.chapters[0]?.topicId || 'topic-python-loops',
        },
        ...prev.history,
      ],
    }));
  }, []);

  const deleteDocument = useCallback((docId) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.filter((d) => d.id !== docId),
    }));
  }, []);

  const submitQuiz = useCallback((topicId, questions, selectedAnswers, mode = 'initial', durationSeconds = 0) => {
    const topic = TOPICS[topicId] || TOPICS['topic-python-loops'];
    const scored = scoreQuizAttempt(questions, selectedAnswers, mode);
    const resultId = `res-${Date.now()}`;
    const resultRecord = {
      id: resultId,
      topicId: topic.id,
      topicTitle: topic.title,
      mode,
      scorePercent: scored.scorePercent,
      correctCount: scored.correctCount,
      totalCount: scored.totalCount,
      passed: scored.passed,
      durationSeconds,
      completedAt: new Date().toISOString(),
      answers: scored.answers,
      concepts: scored.concepts,
      weakConcepts: scored.weakConcepts,
    };

    const diagnosis = buildDiagnosisFromResult(topic, resultRecord);

    setState((prev) => {
      const currentMastery = prev.topicMastery[topic.id] ?? 50;
      const updatedMastery =
        mode === 'verification'
          ? Math.min(100, Math.max(currentMastery, Math.round(currentMastery * 0.35 + scored.scorePercent * 0.65)))
          : Math.round(currentMastery * 0.4 + scored.scorePercent * 0.6);

      const updatedWeekly = prev.weeklyProgress.map((entry, idx) =>
        idx === prev.weeklyProgress.length - 1
          ? {
              ...entry,
              minutes: entry.minutes + Math.max(4, Math.round(durationSeconds / 60)),
              score: Math.round((entry.score + scored.scorePercent) / 2),
            }
          : entry
      );

      const updatedDocs = prev.documents.map((doc) => {
        if (doc.id !== topic.documentId) return doc;
        return {
          ...doc,
          progress: Math.min(100, Math.max(doc.progress, updatedMastery)),
        };
      });

      return {
        ...prev,
        quizResults: [resultRecord, ...prev.quizResults],
        diagnoses: {
          ...prev.diagnoses,
          [topic.id]: diagnosis,
        },
        topicMastery: {
          ...prev.topicMastery,
          [topic.id]: updatedMastery,
        },
        weeklyProgress: updatedWeekly,
        documents: updatedDocs,
        history: [
          {
            id: `hist-${Date.now()}`,
            type: mode === 'verification' ? 'verification' : 'quiz',
            title: `${mode === 'verification' ? 'Verification Quiz' : 'Completed Quiz'}: ${topic.title}`,
            detail: `Scored ${scored.scorePercent}% · ${scored.correctCount}/${scored.totalCount} correct`,
            timestamp: new Date().toISOString(),
            topicId: topic.id,
            resultId,
          },
          ...prev.history,
        ],
      };
    });

    return resultRecord;
  }, []);

  const markReteachConceptComplete = useCallback((topicId, conceptId, conceptName) => {
    setState((prev) => {
      const existing = prev.reteachCompleted[topicId] || [];
      if (existing.includes(conceptId)) return prev;
      return {
        ...prev,
        reteachCompleted: {
          ...prev.reteachCompleted,
          [topicId]: [...existing, conceptId],
        },
        topicMastery: {
          ...prev.topicMastery,
          [topicId]: Math.min(95, (prev.topicMastery[topicId] ?? 50) + 6),
        },
        history: [
          {
            id: `hist-${Date.now()}`,
            type: 'reteach',
            title: `Completed Re-teaching: ${conceptName}`,
            detail: `Adaptive module cleared for ${TOPICS[topicId]?.title || topicId}`,
            timestamp: new Date().toISOString(),
            topicId,
          },
          ...prev.history,
        ],
      };
    });
  }, []);

  const updateProfile = useCallback((updates) => {
    setState((prev) => {
      const updatedUser = { ...prev.user, ...updates };
      return {
        ...prev,
        user: updatedUser,
        accounts: prev.accounts.map((a) => (a.id === updatedUser.id ? updatedUser : a)),
      };
    });
  }, []);

  const updateSettings = useCallback((updates) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = createInitialState();
    fresh.auth.isAuthenticated = true;
    setState(fresh);
  }, []);

  const stats = useMemo(() => {
    const totalPdfs = state.documents.length;
    const topicsStudied = Object.keys(state.topicMastery).length;
    const quizzesCompleted = state.quizResults.length;
    const averageScore =
      quizzesCompleted > 0
        ? Math.round(
            state.quizResults.reduce((acc, r) => acc + r.scorePercent, 0) /
              quizzesCompleted
          )
        : 0;
    const overallMastery = Math.round(
      Object.values(state.topicMastery).reduce((acc, m) => acc + m, 0) /
        Math.max(1, Object.values(state.topicMastery).length)
    );
    const weakTopics = Object.values(TOPICS).filter(
      (t) => (state.topicMastery[t.id] ?? t.mastery) < 65
    );
    return {
      totalPdfs,
      topicsStudied,
      quizzesCompleted,
      averageScore,
      overallMastery,
      weakTopics,
    };
  }, [state.documents.length, state.quizResults, state.topicMastery]);

  const value = {
    ...state,
    topics: TOPICS,
    stats,
    login,
    signup,
    logout,
    addDocument,
    deleteDocument,
    submitQuiz,
    markReteachConceptComplete,
    updateProfile,
    updateSettings,
    appendHistory,
    resetDemoData,
  };

  return <PrajnaContext.Provider value={value}>{children}</PrajnaContext.Provider>;
}

export function usePrajna() {
  const ctx = useContext(PrajnaContext);
  if (!ctx) throw new Error('usePrajna must be used within PrajnaProvider');
  return ctx;
}
