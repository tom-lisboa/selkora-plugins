# Selkora para Claude Code e Codex

O plugin já inclui a conexão, a sincronização da memória e o atendimento do WhatsApp. Você pode usar essa modalidade sem instalar o **Selkora Conectar** e sem Node.js.

## Começar

1. No computador que ficará ligado, use o Claude Code ou o Codex com login ativo e suporte a plugins locais. A ferramenta de linha de comando do provedor precisa estar disponível para o plugin. A conta deve permitir esse uso.
2. Adicione o catálogo `https://github.com/tom-lisboa/selkora-plugins.git` em **Plugins**, se o cliente oferecer essa opção. Escolha só a versão do seu sistema. No Claude Code também é possível digitar `/plugin marketplace add tom-lisboa/selkora-plugins` no chat e escolher o plugin em `/plugin`. Se o seu ambiente não permitir adicionar catálogos pela interface, peça à equipe responsável que disponibilize o catálogo.
3. Em uma conversa local, peça **Conectar minha empresa à Selkora**. Na aba aberta, confira a empresa e o provedor. Se quiser, marque **Sincronizar a memória com uma pasta**. Escolha somente documentos que possa compartilhar. Incluir código é opcional.
4. Digite o código mostrado pelo plugin apenas na aba de **app.selkora.ai** que acabou de abrir. Confirme no computador, escolha a pasta se solicitada e clique em **Autorizar este computador**. Nunca passe o código, senha ou token no chat.
5. Peça **Verificar a conexão da Selkora**. Confira também o número e as respostas automáticas no WhatsApp da Selkora. O vínculo não ativa o envio. Se a IA já estiver ativa, ela poderá responder.

## Chaves do Mac (0.5.3)

Abrir uma conversa ou consultar o Radar não deve pedir a senha das Chaves. O plugin tenta retomar o vínculo em silêncio. Se o macOS bloquear o acesso, o atendimento e a sincronização desse vínculo podem ficar pausados. Peça **Conectar a Selkora** para autorizar o acesso no Mac e depois **Verificar a conexão da Selkora**. Com o vínculo salvo, você não precisa repetir o cadastro. Digite a senha somente na janela do sistema iniciada por você.

Se você já tinha o plugin, atualize o catálogo e o plugin e reinicie o cliente para encerrar sessões antigas.

## Radar comercial

A partir da versão 0.5.1, com o backend atualizado e a memória autorizada, peça **Compare Inpasa e Fosnor com a memória da minha empresa**. Se já usa o plugin, atualize o catálogo e o plugin, depois abra uma nova sessão no mesmo computador e provedor. O Codex e o Claude Code mantêm vínculos separados.

O piloto cobre apenas a ampliação da Inpasa e a rota de transporte da Fosnor (Galvani). Cada análise traz a fonte do INEMA, o que combina com a oferta e o que falta confirmar. O Radar usa sinais da ficha confirmada e dos produtos aprovados com revisão em dia. Rascunhos ficam de fora. Nenhuma consulta envia mensagens ou cria leads no CRM.

Para simular receita anual, informe quantidade, capacidade livre, preço e custo variável por unidade. Use lotes de fornecimento de silos para a Inpasa ou toneladas transportadas para a Fosnor. A simulação é uma hipótese. A margem de contribuição exclui custos fixos e impostos.

## Caminho do lead

Na Selkora, abra **Conhecer minha empresa** e confirme a ficha. Com o plugin ativo, clique em **Mapear atendimento**. O Codex ou Claude Code usa uma chamada da sua conta para organizar os fatos confirmados em etapas e apontar dúvidas. Cada etapa mostra o trecho da ficha que serve de referência. O mapa descreve o processo da empresa e não envia mensagens.

Se já usa o plugin, atualize o catálogo e o plugin para a versão 0.4.0 ou posterior e abra uma nova sessão. Confira a conexão antes de iniciar outro vínculo.

## Enquanto o plugin está ativo

Mantenha o computador acordado, com internet e a sessão do plugin ativa. O cliente pode descarregar o plugin ao fechar a conversa ou entrar em suspensão. Ao iniciar outra sessão, o plugin tenta retomar o vínculo. Não há serviço instalado no sistema. Para revogar o acesso, use **Perfil → Segurança → Computadores conectados**. Se usava o aplicativo independente, verifique a conexão antiga antes de trocar. Ele tem um vínculo separado.

O plugin usa o cofre do sistema e o provedor selecionado. Ele processa conversas e pode enviar trechos dos documentos autorizados ao provedor, consumindo cota. As descobertas ficam em rascunho para revisão. O diagnóstico no chat mostra apenas o estado local. Um novo vínculo de memória substitui a fonte anterior da empresa.

## Versão de teste

| Sistema | Plugin |
| --- | --- |
| macOS 13 ou posterior, Intel ou Apple Silicon, e Linux x64 ou ARM64 | selkora |
| Windows x64 | selkora-windows |
| Windows ARM64 | selkora-windows-arm64 |

A distribuição é pelo catálogo próprio da Selkora. Os componentes nativos ainda não têm notarização da Apple nem assinatura de distribuidor do Windows. Windows e Linux aguardam validação em máquinas reais. Respeite as proteções do sistema se houver bloqueio. No Linux, a sessão gráfica precisa de Zenity, secret-tool e xdg-open.

© Selkora. Todos os direitos reservados.

### Instalação rápida pelo chat do Claude Code

Em versões compatíveis, use apenas a linha do seu sistema no chat do Claude Code.

**Mac ou Linux**

```
/plugin install selkora --marketplace tom-lisboa/selkora-plugins
```

**Windows x64**

```
/plugin install selkora-windows --marketplace tom-lisboa/selkora-plugins
```

**Windows ARM64**

```
/plugin install selkora-windows-arm64 --marketplace tom-lisboa/selkora-plugins
```
