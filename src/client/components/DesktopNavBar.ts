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
        class="hidden lg:flex w-full items-center justify-center bg-center bg-cover bg-no-repeat py-3 shrink-0 z-50 relative"
        style=${`background-image: url("${assetUrl("images/background.svg")}")`}
      >
        <div class="flex flex-col items-center justify-center gap-1">
          <div
            class="flex items-center justify-center w-[min(92vw,38rem)] h-24"
          >
            <img
              src=${assetUrl("images/TidesOfWarfareLogo.svg")}
              alt="Tides of Warfare"
              class="block h-auto w-auto max-w-full max-h-full object-contain object-center"
            />
          </div>
          <div
            id="game-version"
            class="l-header__highlightText text-center"
          ></div>
        </div>
      </header>
    `;
  }
}
