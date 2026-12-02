"use client";

import { BarChart3, Boxes, CalendarDays, CircleDollarSign, ClipboardList, LayoutDashboard, Settings2, Users } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FocusEvent, PointerEvent, MouseEvent, useRef, useSyncExternalStore } from "react";
import { magnify } from "./dock-math";
import { cx } from "@/components/ui/primitives";
import { MoreMenu } from "@/components/ui/more-menu";
import { useReducedMotion } from "@/components/ui/use-reduced-motion";
import type { ModuleInfo } from "@/domain/permissions";

/** Rótulos curtos para caber no dock; o nome completo fica no título e no "Mais". */
const SHORT: Partial<Record<string, string>> = { customers: "Pessoas" };
/** No dock do celular, nomes longos ficam curtos (o nome inteiro segue no title e no leitor de tela). */
const TINY: Partial<Record<string, string>> = { reports: "Números", settings: "Ajustes" };
/** Quantos ícones cabem no dock: celular 4, tablet 6, notebook/desktop todas. O resto vai para "Mais". */
const WIDTHS = ["(max-width: 767px)", "(max-width: 1099px)"];
const visibleFor = () => (typeof window === "undefined" ? 6 : window.matchMedia(WIDTHS[0]).matches ? 4 : window.matchMedia(WIDTHS[1]).matches ? 6 : 8);
const subscribeWidth = (cb: () => void) => { const lists = WIDTHS.map((q) => window.matchMedia(q)); lists.forEach((l) => l.addEventListener("change", cb)); return () => lists.forEach((l) => l.removeEventListener("change", cb)); };

/** Cores provisórias dos ícones, até existirem os ícones definitivos. */
const TILES: Record<string, string> = { dashboard: "#2f7cf6", orders: "#f59e0b", stock: "#8b5cf6", finance: "#10b981", schedule: "#ef4444", customers: "#06b6d4", reports: "#ec4899", settings: "#64748b" };
export const NAV_ICONS = { dashboard: LayoutDashboard, orders: ClipboardList, stock: Boxes, finance: CircleDollarSign, schedule: CalendarDays, customers: Users, reports: BarChart3, settings: Settings2 };
const subscribe = (cb: () => void) => { window.addEventListener("gavyo-navigation", cb); window.addEventListener("storage", cb); return () => { window.removeEventListener("gavyo-navigation", cb); window.removeEventListener("storage", cb); }; };

export function PersonalNavigation({ modules, preferenceKey }: { modules: ModuleInfo[]; preferenceKey: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const key = `gavyo:navigation:v1:${preferenceKey}`;
  const raw = useSyncExternalStore(subscribe, () => { try { return localStorage.getItem(key) ?? ""; } catch { return ""; } }, () => "");
  let saved: string[] = [];
  try { const parsed: unknown = JSON.parse(raw); if (Array.isArray(parsed)) saved = parsed.filter((v): v is string => typeof v === "string"); } catch { /* Préférence indisponível: ordem padrão. */ }
  const ordered = [...modules].sort((a, b) => { const ai = saved.indexOf(a.key), bi = saved.indexOf(b.key); return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi); });
  // Os módulos que não cabem vão para "Mais" (a tela atual sempre fica à vista).
  const VISIBLE = useSyncExternalStore(subscribeWidth, visibleFor, () => 6);
  const activeOf = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  let shown = ordered.slice(0, VISIBLE);
  let more = ordered.slice(VISIBLE);
  const hiddenActive = more.find((m) => activeOf(m.href));
  if (hiddenActive) {
    more = [shown[shown.length - 1], ...more.filter((m) => m !== hiddenActive)];
    shown = [...shown.slice(0, -1), hiddenActive];
  }
  const dock = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  /** Aplica a lupa centrada em x (px da janela); null volta ao repouso. Escreve direto no DOM: um render por pixel travaria. */
  const zoom = (x: number | null) => {
    const root = dock.current;
    if (!root) return;
    const items = [...root.querySelectorAll<HTMLElement>(".dock-item")];
    const left = root.getBoundingClientRect().left + root.clientLeft;
    // offsetLeft ignora transform: os centros não "fogem" do mouse enquanto os ícones crescem.
    const result = magnify(items.map((el) => ({ center: left + el.offsetLeft + el.offsetWidth / 2, width: el.querySelector<HTMLElement>(".dock-tile")?.offsetWidth ?? 0 })), reduced ? null : x);
    items.forEach((el, i) => { el.style.setProperty("--s", String(result.items[i].scale)); el.style.setProperty("--x", `${result.items[i].shift}px`); });
    root.style.setProperty("--grow", `${result.grow}px`);
  };
  // Sobre o menu "Mais" aberto a lupa fica parada, para o botão não fugir do menu.
  const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") zoom((e.target as Element).closest("[popover]") ? null : e.clientX); };
  const onFocus = (e: FocusEvent) => {
    const item = e.target.matches(":focus-visible") ? e.target.closest<HTMLElement>(".dock-item") : null;
    const root = dock.current;
    // Mesma conta do zoom(): posição sem transform, senão o pico cai ao lado do ícone.
    if (item && root) zoom(root.getBoundingClientRect().left + root.clientLeft + item.offsetLeft + item.offsetWidth / 2);
  };
  /** O pulo do ícone ao abrir um app. Usa `translate` para não brigar com a escala da lupa. */
  const bounce = (e: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    e.currentTarget.querySelector(".dock-tile")?.animate(
      [{ translate: "0 0" }, { translate: "0 -22px", offset: 0.25 }, { translate: "0 0", offset: 0.5 }, { translate: "0 -10px", offset: 0.72 }, { translate: "0 0" }],
      { duration: 700, easing: "ease-in-out" },
    );
  };
  return <nav ref={dock} aria-label="Navegação principal" className="dock no-print" onPointerMove={onMove} onPointerLeave={() => zoom(null)} onFocus={onFocus} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) zoom(null); }}>
    {shown.map((item) => {
      const active = activeOf(item.href);
      const Icon = NAV_ICONS[item.key];
      const label = SHORT[item.key] ?? item.label;
      return <Link key={item.key} href={item.href} className={cx("dock-item", active && "is-active")} data-tour={`nav-${item.key}`} aria-current={active ? "page" : undefined} title={label !== item.label ? item.label : undefined} onClick={bounce}>
        <span className="dock-tile" style={{ backgroundColor: TILES[item.key] }}><Icon aria-hidden /></span>
        <span className="dock-label">{TINY[item.key] ? <><span className="nav-full">{label}</span><span className="nav-tiny" aria-hidden>{TINY[item.key]}</span></> : label}</span>
      </Link>;
    })}
    {more.length > 0 && <>
      <span className="dock-sep" aria-hidden />
      <div className="dock-item dock-more">
        <MoreMenu label="Mais módulos" className="dock-tile" items={more.map((m) => { const Icon = NAV_ICONS[m.key]; return { label: m.label, icon: <Icon size={16} />, onSelect: () => router.push(m.href) }; })} />
        <span className="dock-label" aria-hidden>Mais</span>
      </div>
    </>}
  </nav>;
}
