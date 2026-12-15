import { assetUrl } from "@openfront/shared/AssetUrls";
import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("play-page")
export class PlayPage extends LitElement {
  createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <div
        id="page-play"
        class="flex flex-col gap-6 w-full px-0 lg:px-4 min-h-0"
      >
        <!-- Mobile brand header. Keep the full 3:1 logo inside its own space. -->
        <header
          class="lg:hidden flex w-full shrink-0 items-center justify-center bg-surface/95 backdrop-blur-md border-b border-white/10 pt-[env(safe-area-inset-top)]"
        >
          <div class="flex w-full items-center justify-center px-4 py-3 sm:py-4">
            <img
              src=${assetUrl("images/TidesOfWarfareLogo.webp")}
              alt="Tides of Warfare"
              width="2172"
              height="725"
              class="block h-auto w-full max-w-[min(88vw,36rem)] max-h-32 object-contain object-center"
            />
          </div>
        </header>

        <section
          class="w-full max-w-2xl mx-auto px-4 pt-4 lg:pt-8"
          aria-label="Player name"
        >
          <div class="rounded-xl border border-white/10 bg-surface/80 p-2 sm:p-3">
            <username-input class="block w-full min-w-0 h-11 sm:h-[50px]"></username-input>
          </div>
        </section>

        <game-mode-selector></game-mode-selector>
      </div>
    `;
  }
}
