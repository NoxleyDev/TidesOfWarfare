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
        <!-- Mobile title; desktop uses the fixed header above the page. -->
        <header
          class="lg:hidden sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-md border-b border-white/10 pt-[env(safe-area-inset-top)]"
        >
          <div class="min-h-14 flex items-center justify-center px-4 py-3">
            <h1 class="text-lg font-black uppercase tracking-[0.16em] text-white text-center">
              Tides of Warfare
            </h1>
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
