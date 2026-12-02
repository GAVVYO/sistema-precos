# Navegação — dock (02/12/2026)

Substitui a barra de abas no topo e o menu flutuante. Guia de uso em [INTERFACE.md](INTERFACE.md); animações em [ANIMACOES.md](ANIMACOES.md).

## Duas posições do menu

| Posição | Quando vale | Como entrar | Como sair |
|---|---|---|---|
| **Dock** (padrão) | Sempre | — | — |
| **Lateral** | A partir de 1100 px | **Minha conta › Menu na lateral** | **Menu em dock** (rodapé da barra); Minha conta; arrastar a alça da barra até o topo; tecla Home/↑ na alça |

- **Dock**: fixo embaixo, um ícone por módulo (8 / 6 / 4 + "Mais" pela largura; a tela atual nunca vai para o "Mais"). Lupa com o mouse ou foco do teclado, ícone que pula ao clicar, ponto (na cor do menu da oficina) no item aberto. Ícones e cores dos quadrados são provisórios.
- O nome aparece num balão com mouse ou foco; em toque e celular (< 768 px) fica sempre escrito.
- Movimento reduzido desliga lupa e pulo.
- **Lateral**: barra fixa à esquerda que empurra a página. Recolhida (108 px) e aberta com o mouse por cima (240 px); foco do teclado abre.
- Modo e ordem são salvos por usuário e oficina neste navegador (`gavyo:navigation-mode:v1`, `gavyo:navigation:v1`).

## Arquivos

`src/components/layout/personal-navigation.tsx` (dock), `dock-math.ts` (lupa), `side-navigation.tsx` (barra lateral, modo, transição), `nav-pill.tsx` (pílula da lateral), `app-shell.tsx` (layout).
