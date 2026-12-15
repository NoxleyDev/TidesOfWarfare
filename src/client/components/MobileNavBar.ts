import { assetUrl } from "@openfront/shared/AssetUrls";
import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * Minimal mobile brand header for the single-player edition.
 * Multiplayer and account navigation stays out of the player-facing menu.
 */
@customElement("mobile-nav-bar")
export class MobileNavBar extends LitElement {
  createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <div
        class="flex w-full flex-col items-center justify-center px-4 pt-4 pb-5"
      >
        <img
          src=${assetUrl("images/TidesOfWarfareLogo.webp")}
          alt="Tides of Warfare"
          width="2172"
          height="725"
          class="block h-auto w-full max-w-[min(88vw,34rem)] max-h-28 object-contain object-center"
        />
        <div
          id="game-version"
          class="l-header__highlightText mt-1 text-center"
        ></div>
      </div>
    `;
  }
}
