import { chaosAt, type ChaosEvent, CHAOS_DURATION } from "@openfront/engine-lib/game/ChaosEvents";
import { GameType, SoloMode } from "@openfront/engine-api/game/GameTypes";
import { html, nothing } from "lit";
import type { GameView } from "../../view";
import { translateText } from "../../Utils";

const icons: Record<ChaosEvent, string> = {
  gold_rain:"🪙", golden_age:"✨", tax_rise:"📜", trade_caravan:"🚆",
  economic_crisis:"📉", mobilization:"👥", fortification:"🏰", desertion:"👤",
  war_spirit:"⚑", storm:"⛈️", fog:"🌫️", dangerous_tides:"🌊",
  clear_skies:"☀️", volcanic_activity:"🌋", heat_wave:"🔥",
  meteor_shower:"☄️", lost_treasure:"💎", aurora:"🌌",
  dimensional_portal:"🌀", imperial_blessing:"👑",
};

export function currentChaos(game: GameView) {
  const c = game.config().gameConfig();
  if (c.gameType !== GameType.Singleplayer || c.soloMode !== SoloMode.Chaos) return null;
  return chaosAt(c.chaosSeed ?? "local", game.ticksSinceStart());
}

export function renderChaosCard(game: GameView) {
  const active = currentChaos(game);
  if (!active) return nothing;
  const seconds = Math.ceil(active.remaining / 10);
  const time = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
  return html`<section class="pointer-events-none mt-2 w-full sm:w-[440px] max-w-full rounded-xl bg-slate-900/95 p-3 text-white shadow-xl border border-slate-600/70" aria-label=${translateText("chaos_event.heading")}>
    <div class="flex items-center justify-between gap-2 text-xs font-bold uppercase">
      <span>${translateText("chaos_event.heading")}</span>
      <span class="rounded-full bg-green-700 px-2 py-1 text-[10px]">${translateText("chaos_event.active")}</span>
    </div>
    <div class="mt-2 rounded-lg bg-slate-700/80 p-3">
      <div class="flex items-center gap-3">
        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-slate-800 text-2xl" aria-hidden="true">${icons[active.event]}</span>
        <div class="min-w-0">
          <div class="font-bold text-amber-300 uppercase">${translateText("chaos_event." + active.event + "_title")}</div>
          <div class="text-sm">${translateText("chaos_event." + active.event + "_description")}</div>
        </div>
      </div>
      <div class="mt-3 border-t border-slate-500 pt-2 flex justify-between text-sm font-bold">
        <span>${translateText("chaos_event.remaining")}</span><span class="text-amber-300">${time}</span>
      </div>
      <div class="mt-2 h-2 rounded-full bg-slate-600 overflow-hidden">
        <div class="h-full rounded-full bg-amber-400" style=${"width:" + (active.remaining / CHAOS_DURATION * 100) + "%"}></div>
      </div>
    </div>
  </section>`;
}
