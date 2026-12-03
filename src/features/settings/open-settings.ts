/** As configurações abrem numa janela por cima da tela atual, não numa tela própria. */
export const SETTINGS_HREF = "/configuracoes";
export const SETTINGS_EVENT = "gavyo-settings";
export const openSettings = () => window.dispatchEvent(new Event(SETTINGS_EVENT));
/** `router.push` que respeita a janela (links comuns são pegos pela própria janela). */
export const goTo = (router: { push: (href: string) => void }, href: string) => (href === SETTINGS_HREF ? openSettings() : router.push(href));
