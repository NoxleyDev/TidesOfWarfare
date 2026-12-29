import { afterEach, describe, expect, it, vi } from "vitest";
import { SinglePlayerModal } from "../../src/client/SinglePlayerModal";

type Internals = {
  startGame(): Promise<void>;
  onClose(): void;
  starting: boolean;
  close(): void;
  getLocalPlayerDetails: (...args: unknown[]) => unknown;
};

function internals(modal: SinglePlayerModal): Internals {
  return modal as unknown as Internals;
}

describe("SinglePlayerModal local start", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("starts a local game with default cosmetics", async () => {
    const modal = new SinglePlayerModal();
    vi.spyOn(internals(modal), "close").mockImplementation(() => undefined);
    const joins: CustomEvent[] = [];
    modal.addEventListener("join-lobby", (event) => {
      joins.push(event as CustomEvent);
    });

    await internals(modal).startGame();

    expect(joins).toHaveLength(1);
    expect(joins[0].detail.source).toBe("singleplayer");
    expect(joins[0].detail.gameStartInfo.players[0].cosmetics).toEqual({});
    expect(internals(modal).starting).toBe(false);
  });

  it("clears the busy state if local setup fails", async () => {
    const modal = new SinglePlayerModal();
    vi.spyOn(internals(modal), "getLocalPlayerDetails").mockImplementation(() => {
      throw new Error("local setup failed");
    });

    await expect(internals(modal).startGame()).rejects.toThrow("local setup failed");
    expect(internals(modal).starting).toBe(false);
  });

  it("clears the busy state on close", () => {
    const modal = new SinglePlayerModal();
    internals(modal).starting = true;
    internals(modal).onClose();
    expect(internals(modal).starting).toBe(false);
  });
});
