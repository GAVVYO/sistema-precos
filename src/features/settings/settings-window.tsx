"use client";

import { ImageUp, Expand, Shrink, Trash2 } from "lucide-react";
import { Check, CheckCircle, Checks, IdentificationBadge, Palette, SquaresFour, Storefront } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useApp } from "@/app-state/app-context";
import { NAV_ICONS, TILES } from "@/components/layout/personal-navigation";
import { BrandMark } from "@/components/ui/brand-mark";
import { ConfirmDialog, Dialog } from "@/components/ui/dialog";
import { Button, cx, Field, Input } from "@/components/ui/primitives";
import { toast } from "@/components/ui/toast";
import { useReducedMotion } from "@/components/ui/use-reduced-motion";
import { MODULES } from "@/domain/permissions";
import type { ModuleKey } from "@/domain/types";
import { formatPhone } from "@/lib/format";
import { maskPhone } from "@/lib/masks";
import { contrastOn } from "@/lib/theme";
import { openSettings, SETTINGS_EVENT, SETTINGS_HREF } from "./open-settings";

const DEFAULT_COLORS = { primary: "#2563EB", secondary: "#172033" };
const PRIMARY_PRESETS: [string, string][] = [["#2563EB", "Azul"], ["#0F766E", "Verde-azulado"], ["#15803D", "Verde"], ["#B45309", "Laranja"], ["#BE123C", "Vermelho"], ["#6D28D9", "Roxo"]];
const MENU_PRESETS: [string, string][] = [["#172033", "Azul-marinho"], ["#0F172A", "Quase preto"], ["#1F2937", "Grafite"], ["#3B0764", "Roxo escuro"], ["#052E16", "Verde escuro"], ["#7C2D12", "Marrom"]];
/** O que cada item do menu faz, em uma frase (decisão 91). */
const MODULE_HINT: Partial<Record<ModuleKey, string>> = {
  dashboard: "Os carros na oficina e quem chega hoje",
  orders: "Abrir serviço, mudar etapa e receber",
  stock: "Peças e quanto tem de cada uma",
  finance: "Quanto entrou, saiu e quem está devendo",
  schedule: "Clientes marcados por dia",
  customers: "Clientes, carros e funcionários",
  settings: "Esta janela",
};

/** Cores em bolinhas para tocar, sem código de cor; "Outra cor" fica guardada. */
function ColorPick({ label, hint, value, onChange, presets }: { label: string; hint: string; value: string; onChange: (v: string) => void; presets: [string, string][] }) {
  const custom = !presets.some(([c]) => c.toUpperCase() === value.toUpperCase());
  return (
    <fieldset className="cfg-colors">
      <legend>{label}</legend>
      <p className="cfg-hint">{hint}</p>
      <div className="cfg-swatches">
        {presets.map(([c, name]) => (
          <button key={c} type="button" aria-label={name} aria-pressed={c.toUpperCase() === value.toUpperCase()} onClick={() => onChange(c)} style={{ background: c }}>
            {c.toUpperCase() === value.toUpperCase() && <Check size={20} weight="bold" color={contrastOn(c)} aria-hidden />}
          </button>
        ))}
        <label className="cfg-other" data-on={custom || undefined}>
          <span style={{ background: custom ? value : undefined }} aria-hidden><Palette size={20} weight="bold" color={custom ? contrastOn(value) : undefined} /></span>
          Outra cor
          <input type="color" className="sr-only" value={value} onChange={(e) => onChange(e.target.value.toUpperCase())} />
        </label>
      </div>
    </fieldset>
  );
}

type Section = "shop" | "colors" | "menu" | "staff";
const SECTIONS: { id: Section; title: string; Icon: typeof Palette; color: string }[] = [
  { id: "shop", title: "Sua oficina", Icon: Storefront, color: "#2563eb" },
  { id: "colors", title: "Cores", Icon: Palette, color: "#db2777" },
  { id: "menu", title: "O que aparece no menu", Icon: SquaresFour, color: "#7c3aed" },
  { id: "staff", title: "Funcionários", Icon: IdentificationBadge, color: "#0f766e" },
];

/** Linha de um grupo, como nos Ajustes do macOS: ícone num quadrado colorido, nome e explicação, controle à direita. */
function Option({ icon, color, title, hint, children }: { icon: ReactNode; color: string; title: string; hint: string; children: ReactNode }) {
  return (
    <div className="set-row">
      <span className="set-icon" style={{ background: color }} aria-hidden>{icon}</span>
      <span className="set-text"><b>{title}</b><small>{hint}</small></span>
      <span className="set-control">{children}</span>
    </div>
  );
}

function SettingsWindow({ onClose }: { onClose: () => void }) {
  const { settings, act, online, can } = useApp();
  const router = useRouter();
  const current = { displayName: settings.displayName, phone: settings.phone ? formatPhone(settings.phone) : "", logoDataUrl: settings.logoDataUrl, primaryColor: settings.primaryColor, secondaryColor: settings.secondaryColor, activeModules: settings.activeModules };
  // Guarda só o que a pessoa mexeu: o resto acompanha o que outro aparelho salvar enquanto a janela está aberta.
  const [changes, setChanges] = useState<Partial<typeof current>>({});
  const form = { ...current, ...changes };
  const [section, setSection] = useState<Section>(() => (can("settings.manage") ? "shop" : "staff"));
  const [big, setBig] = useState(false);
  const [leaving, setLeaving] = useState<(() => void) | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [phoneLeft, setPhoneLeft] = useState(false);
  const dirty = JSON.stringify(form) !== JSON.stringify(current);
  const phoneDigits = form.phone.replace(/D/g, "").length;
  const set = (patch: Partial<typeof current>) => setChanges((c) => ({ ...c, ...patch }));

  const navRef = useRef<HTMLElement>(null);


  const reduced = useReducedMotion();
  const winEl = () => document.querySelector<HTMLDialogElement>("dialog.win");
  const closing = useRef(false);
  /** Some em fade, encolhendo um pouco, e só então desmonta. */
  const fadeOut = (then: () => void) => {
    const el = winEl();
    if (closing.current) return;
    if (!el || reduced) return then();
    closing.current = true;
    el.dataset.closing = "";
    el.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.94)" }], { duration: 180, easing: "ease-in", fill: "forwards" });
    // Relógio em vez de animation.finished: em aba escondida a animação para e a janela nunca fecharia.
    window.setTimeout(then, 180);
  };
  /** Fechar com mudança não salva pede confirmação. */
  const leave = (then: () => void) => (dirty ? setLeaving(() => () => fadeOut(then)) : fadeOut(then));

  // Maximizar/restaurar: mede antes, e a janela nova "cresce" do tamanho antigo só com transform.
  const before = useRef<DOMRect | null>(null);
  const resize = () => { before.current = winEl()?.getBoundingClientRect() ?? null; setBig(!big); };
  useLayoutEffect(() => {
    const el = winEl(), from = before.current;
    before.current = null;
    if (!el || !from || reduced) return;
    const to = el.getBoundingClientRect();
    el.animate([{ transformOrigin: "top left", transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`, opacity: 0.7 }, { transformOrigin: "top left", transform: "none", opacity: 1 }], { duration: 300, easing: "cubic-bezier(.16,1,.3,1)" });
  }, [big, reduced]);

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (!/^image\/(png|jpeg)$/.test(file.type)) return toast("error", "Use uma imagem PNG ou JPG.");
    if (file.size > 250_000) return toast("error", "Imagem muito grande. Use um logo de até 250 KB.");
    const reader = new FileReader();
    reader.onload = () => set({ logoDataUrl: reader.result as string });
    reader.onerror = () => toast("error", "Não deu para ler a imagem.");
    reader.readAsDataURL(file);
  };

  // A barra de salvar some junto com o botão apertado: o foco volta para a parte aberta.
  const refocus = () => navRef.current?.querySelector<HTMLElement>('[aria-current="true"]')?.focus();
  const discard = () => { setChanges({}); refocus(); };
  const save = () => {
    if (act((c) => c.updateSettings(form), "Salvo. As cores e o menu já mudaram.").ok) discard();
  };

  const avatar = (
    <span className="shop-avatar" aria-hidden>
      {form.logoDataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={form.logoDataUrl} alt="" />
      ) : (
        <BrandMark className="size-8" />
      )}
    </span>
  );
  const modules = MODULES.filter((m) => !m.hidden);
  const manage = can("settings.manage");
  const sections = SECTIONS.filter((x) => (x.id === "staff" ? can("staff.manage") : manage));
  const title = SECTIONS.find((x) => x.id === section)!.title;

  return (
    <>
      <Dialog
        title="Configurações"
        size="lg"
        className={cx("win", big && "is-big")}
        onClose={() => leave(onClose)}
        actions={
          <>
            <button type="button" className="win-max" aria-label={big ? "Restaurar tamanho" : "Maximizar"} title={big ? "Restaurar tamanho" : "Maximizar"} onClick={resize}>{big ? <Shrink aria-hidden /> : <Expand aria-hidden />}</button>
          </>
        }
        footer={manage && dirty ? (
          <>
            <span className="mr-auto font-semibold" role="status">{online ? "Você tem mudanças não salvas." : "Sem internet: não dá para salvar agora."}</span>
            <button type="button" className="set-discard" onClick={discard}>Descartar</button>
            <Button variant="primary" disabled={!online} onClick={save}>Salvar</Button>
          </>
        ) : undefined}
      >
        <div className="set module-settings">
          <div className="set-side">
            <div className="set-shop">
              <span className="set-logo">
                {form.logoDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.logoDataUrl} alt="" />
                ) : (
                  <BrandMark className="size-8" />
                )}
              </span>
              <span className="min-w-0"><b className="truncate">{form.displayName}</b><small>GAVYO Auto</small></span>
            </div>
            <nav ref={navRef} className="set-nav" aria-label="Partes das configurações">
              {sections.map(({ id, title, Icon, color }) => (
                <button key={id} type="button" aria-current={section === id ? "true" : undefined} onClick={() => setSection(id)}>
                  <span className="set-icon" style={{ background: color }} aria-hidden><Icon size={18} weight="fill" /></span>
                  <span>{title}</span>
                </button>
              ))}
            </nav>
          </div>

          <section key={section} className="set-main" aria-labelledby="set-title">
            <h3 id="set-title" className="set-title">{title}</h3>

            {section === "shop" && <>
              <input ref={fileRef} type="file" accept="image/png,image/jpeg" className="hidden" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ""; }} />
              <div className="shop-logo">
                <button type="button" onClick={() => fileRef.current?.click()}>
                  <span className="shop-logo-img">
                    {form.logoDataUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={form.logoDataUrl} alt="" />
                    ) : (
                      <BrandMark className="size-14" />
                    )}
                    <ImageUp className="shop-logo-badge" aria-hidden />
                  </span>
                  <span>{form.logoDataUrl ? "Trocar logo" : "Pôr logo"}</span>
                </button>
                <small>Imagem PNG ou JPG, até 250 KB.{form.logoDataUrl && <button type="button" onClick={() => set({ logoDataUrl: null })}><Trash2 className="size-4" aria-hidden />Tirar logo</button>}</small>
              </div>
              <div className="set-group">
                <Field label="Nome da oficina" className="shop-field" error={form.displayName.trim() ? undefined : "Escreva o nome da oficina."}>
                  {(p) => <Input {...p} value={form.displayName} autoComplete="organization" onChange={(e) => set({ displayName: e.target.value })} />}
                </Field>
                <Field label="Telefone" optional className="shop-field" error={phoneLeft && phoneDigits > 0 && phoneDigits < 10 ? "Faltam números. Ex.: (85) 98888-0001" : undefined}>
                  {(p) => (
                    <span className="shop-phone">
                      <Input {...p} value={form.phone} inputMode="tel" autoComplete="tel" onFocus={() => setPhoneLeft(false)} onBlur={() => setPhoneLeft(true)} onChange={(e) => set({ phone: maskPhone(e.target.value) })} />
                      {phoneDigits >= 10 && <CheckCircle size={22} weight="fill" role="img" aria-label="Telefone completo" />}
                    </span>
                  )}
                </Field>
              </div>
              <figure className="shop-preview">
                <figcaption>Como o cliente vê</figcaption>
                <div className="shop-paper">
                  <small>No PDF</small>
                  <div className="shop-sheet">
                    <div className="shop-who">{avatar}<span><b>{form.displayName || "Nome da oficina"}</b><span>{form.phone}</span></span></div>
                    <i aria-hidden style={{ background: form.primaryColor }} /><i aria-hidden /><i aria-hidden /><i aria-hidden />
                  </div>
                </div>
                <div className="shop-chat">
                  <small>No WhatsApp</small>
                  <div className="shop-chat-top">{avatar}<span><b>{form.displayName || "Sua oficina"}</b><span>online</span></span></div>
                  <div className="shop-chat-body">
                    <p>Olá! Aqui é da <b>{form.displayName || "sua oficina"}</b>.<span aria-hidden>09:41 <Checks size={14} weight="bold" /></span></p>
                    <span className="shop-typing" aria-hidden><i /><i /><i /></span>
                  </div>
                </div>
              </figure>
            </>}

            {section === "colors" && <>
              <div className="cfg-preview" aria-label="Como vai ficar">
                <span className="cfg-preview-label">Como vai ficar</span>
                <div className="cfg-preview-bar">
                  <span className="cfg-preview-tab" style={{ background: form.secondaryColor, color: contrastOn(form.secondaryColor) }}>Hoje</span>
                  <span>Serviços</span><span>Estoque</span>
                  <span className="cfg-preview-btn" style={{ background: form.primaryColor, color: contrastOn(form.primaryColor) }}>+ Novo serviço</span>
                </div>
              </div>
              <div className="set-group">
                <div className="set-field">
                  <ColorPick label="Cor dos botões" hint="Botões principais e destaques." value={form.primaryColor} onChange={(v) => set({ primaryColor: v })} presets={PRIMARY_PRESETS} />
                </div>
                <div className="set-field">
                  <ColorPick label="Cor do menu" hint="Marca do item escolhido no menu e as iniciais das pessoas." value={form.secondaryColor} onChange={(v) => set({ secondaryColor: v })} presets={MENU_PRESETS} />
                </div>
                <Option icon={<Palette weight="fill" />} color="#db2777" title="Cores originais" hint="Desfaz a escolha e usa as cores da GAVYO.">
                  <Button onClick={() => set({ primaryColor: DEFAULT_COLORS.primary, secondaryColor: DEFAULT_COLORS.secondary })}>Voltar às cores da GAVYO</Button>
                </Option>
              </div>
            </>}

            {section === "menu" && <>
              <p className="cfg-hint">Desligue o que a oficina não usa. Some do menu de todo mundo daqui.</p>
              <div className="set-group">
              {modules.map((m) => {
                const Icon = NAV_ICONS[m.key as keyof typeof NAV_ICONS];
                const on = m.required || form.activeModules.includes(m.key);
                return (
                  <Option key={m.key} icon={Icon && <Icon />} color={TILES[m.key] ?? "#64748b"} title={m.label} hint={MODULE_HINT[m.key] ?? ""}>
                    {m.required ? <span className="cfg-always">Sempre aparece</span> : (
                      <label className="set-toggle">
                        <span aria-hidden>{on ? "Ativado" : "Desativado"}</span>
                        <span className="cfg-switch">
                          <input type="checkbox" role="switch" checked={on} onChange={(e) => set({ activeModules: e.target.checked ? [...form.activeModules, m.key] : form.activeModules.filter((k) => k !== m.key) })} aria-label={`Mostrar ${m.label} no menu`} />
                          <span aria-hidden />
                        </span>
                      </label>
                    )}
                  </Option>
                );
              })}
              </div>
            </>}

            {/* Funcionários e permissões foram para Pessoas (decisão 62). */}
            {section === "staff" && (
              <div className="set-group">
                <Option icon={<IdentificationBadge weight="fill" />} color="#0f766e" title="Funcionários e permissões" hint="Ficam em Pessoas › Funcionários.">
                  <Button onClick={() => leave(() => { onClose(); router.push("/clientes"); })}>Abrir</Button>
                </Option>
              </div>
            )}
          </section>
        </div>
      </Dialog>
      {leaving && <ConfirmDialog title="Sair sem salvar?" message="As mudanças que você fez nas configurações serão perdidas." confirmLabel="Sair sem salvar" danger onClose={() => setLeaving(null)} onConfirm={leaving} />}
    </>
  );
}

/** Fica no AppShell: abre a janela por evento ou por qualquer link para /configuracoes. */
export function SettingsWindowHost() {
  const { can, settings } = useApp();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    // Captura no documento: roda antes do <Link> do Next, que desiste se o clique já foi tratado.
    const click = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (!(e.target as Element).closest?.(`a[href="${SETTINGS_HREF}"], a[href="${SETTINGS_HREF}/"]`)) return;
      e.preventDefault();
      openSettings();
    };
    window.addEventListener(SETTINGS_EVENT, show);
    document.addEventListener("click", click, true);
    return () => { window.removeEventListener(SETTINGS_EVENT, show); document.removeEventListener("click", click, true); };
  }, []);
  if (!open || !(can("settings.manage") || can("staff.manage"))) return null;
  const close = () => {
    setOpen(false);
    // Quem abriu a janela pode já ter sumido (item da busca): o foco não pode cair no nada.
    requestAnimationFrame(() => { if (document.activeElement === document.body) document.getElementById("conteudo")?.focus({ preventScroll: true }); });
  };
  return <SettingsWindow key={settings.workshopId} onClose={close} />;
}

/** Quem chega pelo endereço /configuracoes vê a mesma janela, por cima do Hoje. */
export function SettingsRoute() {
  const router = useRouter();
  useEffect(() => { openSettings(); router.replace("/inicio"); }, [router]);
  return null;
}
