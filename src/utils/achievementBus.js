const ACHIEVEMENT_EVENT = 'p3-achievement-event';

export function recordAchievementEvent(type, payload) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(ACHIEVEMENT_EVENT, { detail: { type, payload } }));
}

export function subscribeAchievementEvents(handler) {
  if (typeof window === 'undefined') return () => {};
  const listener = (e) => handler(e.detail);
  window.addEventListener(ACHIEVEMENT_EVENT, listener);
  return () => window.removeEventListener(ACHIEVEMENT_EVENT, listener);
}
