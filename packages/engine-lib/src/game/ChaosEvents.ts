export const CHAOS_EVENTS = [
  "gold_rain", "golden_age", "tax_rise", "trade_caravan", "economic_crisis",
  "mobilization", "fortification", "desertion", "war_spirit", "storm",
  "fog", "dangerous_tides", "clear_skies", "volcanic_activity", "heat_wave",
  "meteor_shower", "lost_treasure", "aurora", "dimensional_portal", "imperial_blessing",
] as const;
export type ChaosEvent = (typeof CHAOS_EVENTS)[number];
export const CHAOS_INTERVAL = 5 * 60 * 10;
export const CHAOS_DURATION = 60 * 10;

/** Stable across browsers, simulation replays and snapshot restores. */
export function chaosRandom(seed: string, slot: number, salt: string): number {
  let h = 2166136261;
  for (const c of seed + ":" + slot + ":" + salt) {
    h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x7feb352d);
  h ^= h >>> 15;
  h = Math.imul(h, 0x846ca68b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function chaosAt(seed: string, elapsedTicks: number): {
  event: ChaosEvent; slot: number; remaining: number;
} | null {
  const slot = Math.floor(elapsedTicks / CHAOS_INTERVAL);
  const offset = elapsedTicks - slot * CHAOS_INTERVAL;
  if (slot < 1 || offset < 0 || offset >= CHAOS_DURATION) return null;
  if (slot > 1 && chaosRandom(seed, slot, "chance") >= 0.33) return null;
  const index = Math.floor(chaosRandom(seed, slot, "event") * CHAOS_EVENTS.length);
  return { event: CHAOS_EVENTS[index], slot, remaining: CHAOS_DURATION - offset };
}

export function chaosReward(seed: string, slot: number, player: string, min: number, max: number): bigint {
  return BigInt(min + Math.floor(chaosRandom(seed, slot, "reward:" + player) * (max - min + 1)));
}
