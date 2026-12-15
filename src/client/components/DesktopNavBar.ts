import { assetUrl } from "@openfront/shared/AssetUrls";
import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * Single-player edition header.
 * Multiplayer navigation is intentionally hidden, but its implementation is
 * retained elsewhere so it can be restored when online play is reintroduced.
 */
@customElement("desktop-nav-bar")
export class DesktopNavBar extends LitElement {
  createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <header
        class="hidden lg:flex w-full shrink-0 items-center justify-center bg-zinc-900/90 backdrop-blur-md py-4 z-50 relative"
      >
        <div class="flex w-full flex-col items-center gap-1 px-4">
          <img
            src=${assetUrl("images/TidesOfWarfareLogo.webp")}
            alt="Tides of Warfare"
            width="2172"
            height="725"
            class="block h-auto w-full max-w-[min(90vw,38rem)] max-h-40 object-contain object-center"
          />
          <div
            id="game-version"
            class="l-header__highlightText text-center"
          ></div>
        </div>
      </header>
    `;
  }
}
