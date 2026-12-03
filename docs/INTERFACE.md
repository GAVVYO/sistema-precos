# Guia da interface — 17/11/2026

Como cada parte da tela funciona hoje. Público: **recepção no balcão e dono**, muitas vezes sem experiência com sistemas. Regra de ouro: o caminho principal é sempre um **botão escrito e visível**; arrastar, atalhos de teclado e recursos "de sistema operacional" são extras, nunca o único caminho.

Estilo assumido (decisão 49): **sistema operacional** — cabeçalho em ilhas de vidro, dock e menu lateral, bandeja, mini janela e animações que mostram o que aconteceu.

Termos usados na tela (decisão 37): **Serviço** (nunca "OS"), "Serviço nº 11", etapas **Esperando começar / Sendo feito / Pronto**, botões **Começar / Marcar como pronto / Receber**, "Falta pagar", "Sem internet".

---

## 1. Cabeçalho

| Linha | O que tem |
|---|---|
| 1 | Oficina (logo e nome) · **campo de busca** "Buscar placa ou nome do cliente" (Ctrl/⌘+K também foca) · **Novo serviço** · Acessibilidade · **Avisos** · **Minha conta** |
| 2 | Abas com nome: **Hoje, Serviços, Estoque, Financeiro (Caixa e Resultados), Agenda, Pessoas, Configurações** (as que o cargo pode ver) |

- Quantas abas aparecem depende da largura: todas a partir de 1100 px, 6 + **Mais** no tablet, 4 + **Mais** no celular. A tela atual nunca vai para o "Mais".
- A **pílula da aba ativa desliza** até a aba nova (animação 4a).
- **Minha conta**: nome e cargo, **Menu na lateral / Menu em dock**, **Organizar tela inicial**, **Ver as dicas de novo**, **Sair**.
- **Sem internet**: aparece o selo "Sem internet" e uma faixa vermelha dizendo o que fica bloqueado (abrir serviço, mudar etapa, receber, estoque). Consultar continua possível.
- No celular: a linha 1 vira logo + Novo serviço + ícones; a busca vai para uma linha própria; o dock ocupa a largura toda, com ícone e nome.

![Tela Hoje](imagens/interface/hoje-patio.png)

## 2. Menu: dock ou lateral

| Posição | Como chegar | Como sair |
|---|---|---|
| **Dock** (padrão, embaixo) | — | — |
| **Lateral** (a partir de 1100 px) | **Minha conta › Menu na lateral** | **Menu em dock** no rodapé da barra · arrastar a alça da barra até o topo · Minha conta |

- **Menu lateral**: empurra a página para o lado; fica **recolhido** (ícone com nome curto embaixo, 108 px) e **abre com o mouse por cima** (240 px, por cima do conteúdo, sem empurrar de novo). Fecha ao tirar o mouse; o foco do teclado também abre.
- Ao fixar na lateral, a **logo voa do topo para a barra e estoura**; a barra desliza e o conteúdo é empurrado (detalhes em [ANIMACOES.md](ANIMACOES.md)).
- Posição salva por usuário e oficina, neste navegador.

![Menu lateral recolhido](imagens/interface/menu-lateral.png)
![Menu lateral aberto com o mouse](imagens/interface/menu-lateral-aberto.png)

## 2.1 Entrada (decisão 70)

Central e limpa: o logo GAVYO no alto (a águia pousa ao lado do nome ao abrir), um cartão com **Quem está entrando?** (foto ou iniciais, nome e função de cada funcionário) e, ao tocar, o **PIN de 4 números** com teclado grande (o teclado do computador também funciona). PIN errado: as bolinhas balançam e aparece quantas tentativas faltam; 5 erros travam 30 s; certo: bolinhas verdes, a águia bate as asas e o gavião dá um rasante pela tela puxando uma cortina azul GAVYO, que se abre já no Hoje (decisão 72). "Trocar de oficina" escolhe a oficina do aparelho (na versão real, o dono conecta o aparelho uma vez com e-mail e senha). O dono troca o PIN em Pessoas › Funcionários. Demonstração: PIN 1234.

![Entrada com PIN](imagens/interface/entrada-pin.png)

![Rasante do gavião ao entrar](imagens/interface/entrada-rasante.png)

**No computador (decisão 73):** painel azul da marca à esquerda (águia, oficina, relógio e data) e formulário à direita — funcionários em linhas e o PIN em 4 caixas digitadas no teclado. No PIN certo, a águia do painel decola e volta no rasante.

![Entrada no computador](imagens/interface/entrada-pc.png)
![PIN no computador](imagens/interface/entrada-pc-pin.png)

**Entrar na oficina (decisões 74–75):** a GAVYO cria a conta e passa e-mail e senha ao dono. Na primeira vez no aparelho: e-mail + senha → já entra. Depois: a última pessoa já aparece aberta, é só digitar o PIN; no computador, clicar em outro nome abre o PIN na própria linha.

![Entrar na oficina e PIN na linha](imagens/interface/entrada-rapida.png)

**Conectar o celular por QR (decisão 76):** em Pessoas › Funcionários, ao salvar alguém (ou em "Conectar celular" na ficha) aparece o QR que a pessoa lê com o app; "Conectar aparelho da oficina" gera o QR do celular/tablet do balcão. Vale 10 minutos.

![QR para conectar o celular](imagens/interface/qr-conectar-celular.png)

## 3. Hoje = o pátio (primeira tela depois de entrar)

Decisão 58. A tela responde **"que carros estão aqui e o que cada um precisa agora?"**.

- Subtítulo em frase: "quarta, 18/11 · 6 carros na oficina · 2 prontos esperando o cliente". Não há mais cartões coloridos de números.
- **O pátio**: os carros em **linhas largas**, agrupados pelo caminho do carro: **Esperando começar** (âmbar) → **Sendo feito** (azul fixo) → **Pronto, esperando o cliente** (verde). Uma "estrada" tracejada liga os grupos. Cada linha tem a **placa desenhada** (a mesma do Novo serviço), o carro e o cliente, o serviço, o caminho em 3 tracinhos, quem está fazendo e há quanto tempo o carro chegou, e **um botão só**: Começar → Marcar como pronto → **Receber** (com o valor). Ao clicar, a linha desce para o próximo grupo e brilha. O carro sai do pátio quando é pago.
- **Coluna ao lado** (abaixo no celular): **Quem chega hoje** (Chegou: abrir serviço) e avisos de uma linha: "5 peças acabando → Ver estoque" e valores a receber fora de serviço (para o Financeiro).
- Saíram: a tabela com 5 filtros e busca (o quadro de Serviços já faz isso), a atividade recente e o cartão de alertas de estoque.
- **Mecânico** vê **"Seus carros, Nome"**: só os carros dele (Você está fazendo / Para você começar), sem dinheiro, e uma frase "1 carro está esperando alguém pegar — ver no quadro".
- Recepção sem permissão para concluir vê "O mecânico marca quando ficar pronto" no lugar do botão.
- **Financeiro** (decisão 94) vê uma frase do mês ("entrou X e saiu Y: sobrou Z"), **Quem está devendo** com o botão **Receber** e **O que entrou e saiu por último**. Saiu o painel de quadros e o "Organizar tela inicial".

![Hoje — pátio](imagens/interface/hoje-patio.png)
![Hoje — mecânico](imagens/interface/hoje-mecanico.png)
![Hoje — celular](imagens/interface/hoje-patio-celular.png)
![Hoje — financeiro](imagens/interface/hoje-financeiro.png)

## 4. Serviços (uma tela por etapa)

Decisão 59. No lugar das três colunas, **três abas grandes**: **Esperando começar · Sendo feito · Pronto**, cada uma com o número de carros e uma frase ("1 sem ninguém", "2 faltam receber"). ← → trocam de aba pelo teclado.

- Clicar no carro abre a **ficha do serviço** (seção 4.1). Não há mais painel lateral.
- Cada carro é um **cartão branco** no estilo da navegação: placa desenhada, carro · cliente, serviço, nº, responsável e há quanto tempo; à direita o valor, **um botão** (Começar / Marcar como pronto / Receber) e "⋯". 
- **Pronto** separa **Falta receber** e **Pagos e entregues**.
- Ao clicar no botão, a linha **voa até a aba** da próxima etapa e a aba pula com o número novo.
- **Busca** e **Filtrar** (aberto quando, quem está fazendo, ver cancelados). Se a busca achar o carro em outra etapa: "Achamos 1 em Pronto →".
- Atalhos que continuam: arrastar (pela alça que aparece ao passar o mouse) e soltar numa aba ou num responsável; selecionar vários (caixinha, X, Ctrl/⌘+clique); bandeja.
- Abas como o controle segmentado do iPhone: trilho cinza, aba escolhida branca e elevada, número na cor da etapa. Ícones Phosphor duotone: ampulheta, chave inglesa, selo de concluído.

![Serviços — Esperando começar](imagens/interface/servicos-aguardando.png)
![Serviços — Pronto](imagens/interface/servicos-pronto.png)
![Serviços — celular](imagens/interface/servicos-celular.png)

### 4.1 Ficha do serviço (decisão 60)

- **Cabeçalho**: placa desenhada, carro, cliente, nº e quando abriu, e o **caminho do serviço** (Esperando começar → Sendo feito → Pronto → Pago). Clicar num passo muda a etapa (mesmas permissões); "Pago" abre o Receber.
- **Esquerda**: O que fazer (com "Trocar quem faz" na própria ficha), Peças em linhas ("Adicionar ou tirar" abre a busca de peças ali mesmo), O que aconteceu (recolhido).
- **Direita**: Quanto custa (total grande, mão de obra, peças, "Definir mão de obra", situação do pagamento) e ações escritas: Ligar, Avisar no WhatsApp, Mandar orçamento, Gerar PDF, Cancelar serviço.
- **Rodapé**: Editar serviço e um botão principal (Começar / Marcar como pronto / Receber R$ X).

![Ficha do serviço](imagens/interface/ficha-servico.png)
![Ficha — pronto para receber](imagens/interface/ficha-servico-pronto.png)
![Ficha — celular](imagens/interface/ficha-servico-celular.png)

## 5. Receber

Janela com um **desenho da forma escolhida** e o valor: **cartão** genérico na cor da oficina (gira ao entrar), **cédulas** em leque, **celular** "Pix recebido", **comprovante** de transferência. Formas em 4 botões grandes (setas do teclado trocam). Em **Dinheiro**: "Quanto o cliente entregou?" com atalhos (**Exato**, notas redondas) e **troco** na hora; valor menor que o total mostra "Faltam R$ …" e bloqueia **Recebi R$ …**.

Ao confirmar: check verde, moedas, o valor **voa até a aba Financeiro** e a linha sai de "Quem falta pagar" (animação 2). Não pede dados de cartão, não usa marcas reais nem QR code (decisão 50).

![Receber com cartão](imagens/interface/receber-cartao.png)
![Receber em dinheiro com troco](imagens/interface/receber-troco.png)

## 6. Novo serviço (passo a passo)

Uma pergunta por vez, em tom de conversa, com etapas de ícone no topo (**Placa → Carro → Cliente → Serviço → Quem faz → Conferir**):

1. **Qual a placa do carro?** — digitada numa placa desenhada. Se o carro já existe, aparece **"Achamos o carro: Jeep Renegade 2019 de Larissa…"** e os passos de carro e cliente são pulados. Sem placa? **Procurar pelo nome do cliente** (e escolher o carro, se ele tiver mais de um).
2. **Que carro é?** (só carro novo) — marca com atalhos (Fiat, Volkswagen…) e modelo; ano e quilometragem em "Mais detalhes".
3. **De quem é o carro?** (só cliente novo) — o avatar se forma com as iniciais; se o nome já existe, oferece "Já é cliente? Toque no nome"; telefone com DDD.
4. **O que o cliente pediu?** — texto livre ou blocos com ícone (Troca de óleo, Revisão, Freios…).
5. **Quem vai fazer o serviço?** — cartões de cada mecânico com "Livre agora / 2 carros agora", ou "Ainda não sei".
6. **Está tudo certo?** — prévia do cartão que vai entrar em Esperando começar, respostas com **Alterar**, e "Mais detalhes (opcional)": mão de obra (**Ainda não sei / Já sei o valor / Não vai cobrar**), peças e observações.

Enter continua; **Voltar** sempre visível; o aviso aparece em palavras simples e o cursor volta para o campo. Vindo de **Chegou: abrir serviço**, já começa preenchido.

![Placa reconhecida](imagens/interface/novo-servico-placa.png)
![O que o cliente pediu](imagens/interface/novo-servico-servico.png)
![Conferir](imagens/interface/novo-servico-conferir.png)

### Formulários: escolhas em botões (decisão 57)

Todos os formulários seguem a linguagem do Novo serviço: **pergunta em tom de conversa** ("Que dia?", "Quem vai fazer?", "Com o que gastou?"), **escolhas em botões grandes** no lugar de listas suspensas (mecânico, categoria, tipo de movimento, função, situação), **Hoje / Amanhã / dias da semana** e **horários em botões** (calendário só em "Outro dia"), e o que é opcional dentro de **"Mais detalhes (opcional)"** com a lista do que tem lá. Lista suspensa só sobrou para listas longas (cliente). Peças de um serviço: **busca + lista com "Adicionar"**. Peças em `src/components/ui/choice.tsx` (`ChoiceGroup`, `DayPicker`, `TimePicker`, `MoreDetails`): por baixo são rádios de verdade (setas trocam, leitor de tela anuncia o grupo).

![Agendamento](imagens/interface/form-agendamento.png)
![Despesa](imagens/interface/form-despesa.png)
![Entrada / Saída de peça](imagens/interface/form-entrada-saida.png)
![Editar serviço](imagens/interface/form-editar-servico.png)
![Peças do serviço](imagens/interface/form-pecas.png)

## 7. Demais telas

- **Agenda**: dia, semana, mês e próximos. Clicar no agendamento: confirmar, cancelar, **Chegou: abrir serviço**. Mudar dia/horário: botão de calendário do cartão (ou arrastar).
- **Estoque**: peças, **Entrada / Saída** por peça ("Chegou peça / Saiu peça / Contei o estoque", mostra "Vai ficar com"), aba **Histórico de peças** (coluna "Ficou com").
- **Financeiro**: indicadores (inclui **Sobrou no caixa**), gráfico (com tabela acessível), recebimentos, despesas, **Entrada sem serviço**, contas a receber com **Receber**.
- **Pessoas** (decisão 62): busca + abas Clientes / Funcionários / Carros em cartões. Novo cliente ou funcionário: crachá que se preenche + carimbo "Cadastro concluído". Ficha do funcionário: foto, telefone, função, acesso e permissões.
- **Financeiro › Resultados** (antigos Relatórios): mecânicos, o que mais vende, clientes para chamar de volta e que mais voltam; listas completas (serviços, dinheiro, contas a receber, peças, histórico) recolhidas, em PDF e Excel; "Mandar para o contador".
- **Configurações**: dados, logo e cores da oficina e módulos. Funcionários e permissões ficam em Pessoas.

### Pessoas e crachá

![Pessoas — clientes](imagens/interface/pessoas-clientes.png)
![Pessoas — funcionários](imagens/interface/pessoas-funcionarios.png)
![Crachá se preenchendo](imagens/interface/cracha-funcionario.png)
![Carimbo](imagens/interface/cracha-carimbo.png)
![Crachá de cliente](imagens/interface/cracha-cliente.png)

### Máscaras e paginação (decisão 64)

Telefone, placa, dinheiro, e-mail e quilometragem se formatam enquanto a pessoa digita. Listas longas mostram 12–25 itens por página com "Mostrando 1 a 12 de 49" e Anterior/Próxima.

![Paginação](imagens/interface/paginacao.png)

## 8. Recursos de "sistema operacional"

| Recurso | Onde | Alternativa sem gesto |
|---|---|---|
| **Bandeja** (segurar para depois) | Canto inferior esquerdo; arraste serviços ou peças | ⋯ › **Guardar na bandeja**; clicar na bandeja vazia explica o uso |
| **Mini janela** por cima de outros programas | Painel do serviço, ícone ao lado do ✕ (Chrome/Edge) | — (opcional) |
| **Seleção múltipla** | Caixinha do cartão, X, Ctrl/⌘+clique | Barra de seleção com botões |
| **Ajustar arrastando** | Quantidade e mão de obra no painel | Clicar e digitar; − / + |
| **Atalhos** | N novo serviço · G + letra abre módulo · Ctrl/⌘+Z desfaz | Botões e abas |
| **Desfazer** | Aviso após mudar etapa, reagendar, atribuir | — |

## 9. Dicas de primeira vez (tour)

Balões em sequência ("1 de 5") que escurecem a tela, recortam o elemento e apontam com seta animada, com pequenas ilustrações. Telas: **Hoje** (4 passos), **Serviços** (5), **painel do serviço** (4). Pular, ✕ ou Esc encerram; ← → navegam. Aparecem uma vez por usuário e oficina; não aparecem por baixo de uma janela aberta. **Minha conta › Ver as dicas de novo** mostra de novo.

![Tour](imagens/interface/tour.png)

## 10. Modo TV da parede

**Minha conta › Modo TV da parede** (abre `/tv` em outra aba; ideal num computador ligado à TV da oficina ou da sala de espera). Tela escura de alto contraste que se lê de longe: relógio, quadro em três colunas (**Esperando começar, Sendo feito, Pronto para retirar**), cada uma com sua contagem no título, e cartões com **placa em destaque**, carro, primeiro nome + inicial do sobrenome, mecânico e há quanto tempo está na etapa, e rodapé com os **próximos horários** e quantos são. Sem valores em reais (tela pública).

- Atualiza sozinho, inclusive quando a recepção mexe em outra aba/janela do mesmo navegador; carro que chega ou muda de etapa brilha por alguns segundos e os números rolam.
- Cabe na tela que estiver: mede quantos cartões cabem; se tiver mais, troca de página a cada 10 s (pontinhos embaixo).
- Controles somem com o mouse parado: **Tela cheia (F)** e **Sair da TV (Esc)**.
- Só mostra em "Pronto para retirar" os que ainda não foram pagos.

![Modo TV](imagens/interface/tv.png)

## 11. Demonstração

Barra amarela: trocar **Oficina** (a cor nova varre a tela a partir da logo — animação 4b) e **Entrar como** (cargo). **Opções da demonstração**: simular queda de conexão e restaurar os dados iniciais.

## Financeiro › Resultados (decisão 79)

O Financeiro tem as abas **Caixa** e **Resultados**. Em Resultados: resumo de carros entregues e média por carro, "Mandar para o contador" e quatro quadros (mecânicos, o que mais vende, clientes para chamar de volta com WhatsApp, clientes que mais voltam). As listas completas ficam recolhidas no fim. A antiga tela Desempenho/Relatórios saiu do menu.

![Financeiro › Resultados](imagens/interface/financeiro-resultados.png)

**Caixa (decisões 80–81):** três abas grandes (Falta receber · Entrou · Saiu; abre em Falta receber quando há quem deva), a frase com o que sobrou, o calendário do mês pintado pelo valor de cada dia e, ao tocar num dia, o que aconteceu nele e a semana em barras. Falta receber lista quem deve, com Receber.

![Financeiro › Caixa](imagens/interface/financeiro-caixa.png)

## Fotos do carro (decisão 87)

Na ficha do serviço: abas Chegou · Durante · Pronto, "Tirar foto" e visualizador com mudar o momento e apagar. No app: o mesmo, mais o atalho de câmera no cartão do Pátio e o passo de fotos depois do "Chegou carro".

![Fotos do carro no site](imagens/interface/fotos-do-carro.png)

## Estoque (decisão 88)

Abas Todas · Está acabando · Acabou, busca e seletor de tipo; peças em lista compacta ("21 unidades · Tem"); a ficha da peça tem Chegou mais / Saiu / Contei. "O que aconteceu" lista as entradas e saídas.

![Estoque](imagens/interface/estoque.png)

Foto da peça (decisão 89): no cadastro ou direto na ficha ("Tirar foto"); aparece no cartão.

![Estoque com foto da peça](imagens/interface/estoque-foto.png)

## Agenda no Dia (decisão 90)

Abre no Dia: setas, faixa da semana e cada horário como cartão numa linha do tempo, com Confirmar e Chegou: abrir serviço.

![Agenda no Dia](imagens/interface/agenda-dia.png)

## Configurações (decisões 91 e 101)

Abre numa **janela** por cima da tela atual (dock, menu lateral, busca, G e S ou o endereço /configuracoes). Organizada como as Configurações do Windows: partes à esquerda (Sua oficina, Cores, O que aparece no menu, Funcionários) e opções agrupadas num cartão com divisórias, como nos Ajustes do macOS. Quando há mudança sobe a barra **Você tem mudanças não salvas**, com **Descartar** e **Salvar**; fechar sem salvar pede confirmação. Barra de título com o nome no meio e dois botões quadrados arredondados à direita: Maximizar (não no celular) e Fechar.

## Serviços: uma busca só (decisão 92)

Na tela de Serviços, a busca do topo filtra a lista ("Mostrando só …" e Limpar).

![Serviços com a busca do topo](imagens/interface/servicos-busca.png)
