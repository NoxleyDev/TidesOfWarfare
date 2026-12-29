import { describe, expect, it } from "vitest";
import {
  CHAOS_DURATION, CHAOS_EVENTS, CHAOS_INTERVAL, chaosAt, chaosRandom, chaosReward,
} from "@openfront/engine-lib/game/ChaosEvents";
import { GameType, PlayerType, SoloMode } from "@openfront/engine-api/game/GameTypes";
import type { PlayerLike } from "@openfront/engine-api/game/ReadViews";
import type { GameConfig } from "@openfront/engine-api/Schemas";
import { EngineConfig } from "@openfront/engine/configuration/EngineConfig";

describe("chaos schedule", () => {
  it("starts at five minutes and ends after one minute", () => {
    expect(chaosAt("test", CHAOS_INTERVAL - 1)).toBeNull();
    expect(chaosAt("test", CHAOS_INTERVAL)?.remaining).toBe(CHAOS_DURATION);
    expect(chaosAt("test", CHAOS_INTERVAL + CHAOS_DURATION - 1)?.remaining).toBe(1);
    expect(chaosAt("test", CHAOS_INTERVAL + CHAOS_DURATION)).toBeNull();
  });
  it("is deterministic and covers all events with approximately 33% later checks", () => {
    const seen = new Set<string>();
    let count = 0;
    for (let slot = 2; slot < 10002; slot++) {
      const tick = slot * CHAOS_INTERVAL;
      const event = chaosAt("test", tick);
      expect(chaosAt("test", tick)).toEqual(event);
      if (event) { count++; seen.add(event.event); }
    }
    expect(count / 10000).toBeGreaterThan(0.30);
    expect(count / 10000).toBeLessThan(0.36);
    expect(seen.size).toBe(CHAOS_EVENTS.length);
  });
  it("keeps rewards in range and stable for each player", () => {
    for (let i = 0; i < 100; i++) {
      const n = chaosReward("test", 1, String(i), 250000, 5000000);
      expect(n >= 250000n && n <= 5000000n).toBe(true);
      expect(chaosRandom("test", 1, String(i))).toBe(chaosRandom("test", 1, String(i)));
    }
  });
});

describe("chaos economy", () => {
  const player = {
    type: () => PlayerType.Human, isLobbyCreator: () => false,
    troops: () => 100, numTilesOwned: () => 100, units: () => [],
  } as unknown as PlayerLike;
  const config = () => new EngineConfig({
    gameType: GameType.Singleplayer, soloMode: SoloMode.Chaos, infiniteTroops: false,
  } as GameConfig, false);
  it("changes train rewards without changing normal mode", () => {
    const c = config();
    expect(c.trainGold("self", 0, player)).toBe(15000n);
    expect(c.trainGold("other", 0, player)).toBe(35000n);
    expect(new EngineConfig({} as GameConfig, false).trainGold("self", 0, player)).toBe(10000n);
  });
  it("applies and removes temporary income and troop modifiers", () => {
    const c = config();
    const gold = c.goldAdditionRate(player);
    const troops = c.troopIncreaseRate(player);
    c.setChaosEvent("golden_age");
    expect(c.goldAdditionRate(player)).toBe(gold * 3n / 2n);
    c.setChaosEvent("mobilization");
    expect(c.troopIncreaseRate(player)).toBeCloseTo(troops * 1.4);
    c.setChaosEvent(null);
    expect(c.goldAdditionRate(player)).toBe(gold);
    expect(c.troopIncreaseRate(player)).toBe(troops);
  });
});
