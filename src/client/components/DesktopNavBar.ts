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
        class="hidden lg:flex w-full items-center justify-center bg-zinc-900/90 backdrop-blur-md py-3 shrink-0 z-50 relative"
      >
        <div class="flex flex-col items-center gap-1">
          <img
            src=${assetUrl("images/TidesOfWarfareLogo.png")}
            alt="Tides of Warfare"
            class="h-16 w-auto max-w-[min(90vw,34rem)] object-contain"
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
