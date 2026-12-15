import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@openfront/shared/AssetUrls", () => ({
  assetUrl: (path: string) => path,
}));

import { PlayPage } from "../../src/client/components/PlayPage";

describe("single-player play page branding", () => {
  let el: PlayPage;

  async function mount() {
    if (!customElements.get("play-page")) {
      customElements.define("play-page", PlayPage);
    }
    el = document.createElement("play-page") as PlayPage;
    document.body.appendChild(el);
    await el.updateComplete;
  }

  afterEach(() => {
    el?.remove();
    document.body.innerHTML = "";
    vi.clearAllMocks();
  });

  it("shows the full Tides of Warfare logo without cropping it", async () => {
    await mount();

    const logo = el.querySelector<HTMLImageElement>("header img");
    expect(logo).not.toBeNull();
    expect(logo?.getAttribute("src")).toBe("images/TidesOfWarfareLogo.png");
    expect(logo?.getAttribute("alt")).toBe("Tides of Warfare");
    expect(logo?.getAttribute("width")).toBe("2172");
    expect(logo?.getAttribute("height")).toBe("725");
    expect(logo?.className).toContain("object-contain");
    expect(logo?.className).toContain("h-auto");
  });

  it("keeps the player name and single-player mode controls", async () => {
    await mount();

    expect(el.querySelector("username-input")).not.toBeNull();
    expect(el.querySelector("game-mode-selector")).not.toBeNull();
    expect(el.querySelector("nav-utility-icons")).toBeNull();
    expect(el.querySelector("nav-account-menu")).toBeNull();
  });
});
