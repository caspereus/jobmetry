export type CountdownState =
  | { kind: "none" }
  | { kind: "past" }
  | { kind: "now" }
  | { kind: "soon"; minutes: number }
  | { kind: "active"; days: number; hours: number; minutes: number; seconds: number };

export function getCountdownState(
  scheduledAt: string | null,
  nowMs: number = Date.now(),
): CountdownState {
  if (!scheduledAt) {
    return { kind: "none" };
  }

  const diffMs = new Date(scheduledAt).getTime() - nowMs;

  if (diffMs <= 0) {
    return { kind: "past" };
  }

  if (diffMs < 60_000) {
    return { kind: "now" };
  }

  const totalMinutes = Math.floor(diffMs / 60_000);

  if (totalMinutes < 60) {
    return { kind: "soon", minutes: totalMinutes };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { kind: "active", days, hours, minutes, seconds };
}

export function formatCountdownLabel(
  state: CountdownState,
  labels: {
    notScheduled: string;
    startingNow: string;
    startingSoon: string;
    past: string;
    inMinutes: (minutes: number) => string;
    active: (parts: {
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
    }) => string;
  },
): string {
  switch (state.kind) {
    case "none":
      return labels.notScheduled;
    case "past":
      return labels.past;
    case "now":
      return labels.startingNow;
    case "soon":
      return labels.inMinutes(state.minutes);
    case "active":
      return labels.active(state);
  }
}
