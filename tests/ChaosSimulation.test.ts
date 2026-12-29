import { describe, expect, it, vi } from "vitest";
import { GameType, SoloMode } from "@openfront/engine-api/game/GameTypes";
import { GameUpdateType } from "@openfront/engine-api/game/GameUpdates";
import type { GameConfig } from "@openfront/engine-api/Schemas";
import { EngineConfig } from "@openfront/engine/configuration/EngineConfig";
import { GameImpl } from "@openfront/engine/game/GameImpl";
import { chaosAt, CHAOS_DURATION, CHAOS_INTERVAL } from "@openfront/engine-lib/game/ChaosEvents";

function seedFor(event: string) {
  for (let i = 0; i < 10000; i++) {
    if (chaosAt(String(i), CHAOS_INTERVAL)?.event === event) return String(i);
  }
  throw new Error("event seed not found");
}

function fixture(event: string) {
  const config = new EngineConfig({
    gameType: GameType.Singleplayer, soloMode: SoloMode.Chaos,
    chaosSeed: seedFor(event), infiniteTroops: false,
  } as GameConfig, false);
  const player = {
    id: () => "p1", hasSpawned: () => true, numTilesOwned: () => 10,
    addGold: vi.fn(), addTroops: vi.fn(), isPlayer: () => true,
  };
  let owned = false;
  const game = {
    _config: config, _ticks: CHAOS_INTERVAL, startTick: 0, chaosSite: null as number | null,
    players: () => [player], width: () => 2, height: () => 2,
    ref: (x: number, y: number) => y * 2 + x, isLand: () => true,
    owner: () => owned ? player : { isPlayer: () => false },
    addUpdate: vi.fn(),
  };
  const update = () => (GameImpl.prototype as unknown as {
    updateChaos: (this: typeof game) => void;
  }).updateChaos.call(game);
  return { game, config, player, update, claim: () => { owned = true; } };
}

describe("chaos simulation", () => {
  it("awards gold once and clears the effect at expiry", () => {
    const f = fixture("gold_rain");
    f.update();
    expect(f.player.addGold).toHaveBeenCalledTimes(1);
    const amount = f.player.addGold.mock.calls[0][0] as bigint;
    expect(amount >= 250000n && amount <= 5000000n).toBe(true);
    f.game._ticks++;
    f.update();
    expect(f.player.addGold).toHaveBeenCalledTimes(1);
    f.game._ticks = CHAOS_INTERVAL + CHAOS_DURATION;
    f.update();
    expect(f.config.activeChaosEvent()).toBeNull();
  });
  it("places and pays a treasure only once when claimed", () => {
    const f = fixture("lost_treasure");
    f.update();
    expect(f.game.chaosSite).not.toBeNull();
    expect(f.game.addUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ type: GameUpdateType.ChaosSite }),
    );
    f.claim();
    f.game._ticks++;
    f.update();
    expect(f.player.addGold).toHaveBeenCalledExactlyOnceWith(2000000n);
    expect(f.game.chaosSite).toBeNull();
    f.game._ticks++;
    f.update();
    expect(f.player.addGold).toHaveBeenCalledTimes(1);
  });
});
