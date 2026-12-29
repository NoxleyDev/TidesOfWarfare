import { Difficulty, GameType, PlayerType, SoloMode } from "@openfront/engine-api/game/GameTypes";
import type { PlayerLike } from "@openfront/engine-api/game/ReadViews";
import type { GameConfig } from "@openfront/engine-api/Schemas";
import { EngineConfig } from "@openfront/engine/configuration/EngineConfig";
import { describe, expect, it } from "vitest";

function config(soloMode?: SoloMode, gameType = GameType.Singleplayer) {
  return new EngineConfig({
    soloMode, gameType, difficulty: Difficulty.Hard, infiniteTroops: false,
  } as GameConfig, false);
}

function player(type: PlayerType): PlayerLike {
  return {
    type: () => type,
    numTilesOwned: () => 100,
    units: () => [],
    isLobbyCreator: () => false,
  } as unknown as PlayerLike;
}

describe("solo modes", () => {
  for (const type of [PlayerType.Human, PlayerType.Nation, PlayerType.Bot]) {
    it(`scales fast mode for ${type}`, () => {
      const p = player(type);
      const classic = config(SoloMode.Classic);
      const fast = config(SoloMode.Fast);
      const chaos = config(SoloMode.Chaos);
      expect(fast.maxTroops(p)).toBe(classic.maxTroops(p) * 1.25);
      expect(fast.maxTroopsWithoutCities(p)).toBe(classic.maxTroopsWithoutCities(p) * 1.25);
      expect(fast.goldAdditionRate(p, 0) + fast.goldAdditionRate(p, 1))
        .toBe(classic.goldAdditionRate(p) * 5n / 2n);
      expect(fast.trainGold("self", 0, p)).toBe(classic.trainGold("self", 0, p) * 2n);
      expect(fast.tradeShipGold(100, p)).toBeGreaterThanOrEqual(classic.tradeShipGold(100, p) * 2n);
      expect(chaos.maxTroops(p)).toBe(classic.maxTroops(p));
      expect(chaos.goldAdditionRate(p)).toBe(classic.goldAdditionRate(p));
      expect(chaos.trainGold("self", 0, p)).toBe(classic.trainGold("self", 0, p));
    });
  }

  it("does not apply solo modifiers to multiplayer", () => {
    const p = player(PlayerType.Human);
    const normal = config(undefined, GameType.Private);
    const fast = config(SoloMode.Fast, GameType.Private);
    expect(fast.maxTroops(p)).toBe(normal.maxTroops(p));
    expect(fast.goldAdditionRate(p)).toBe(normal.goldAdditionRate(p));
    expect(fast.trainGold("self", 0, p)).toBe(normal.trainGold("self", 0, p));
  });
});
