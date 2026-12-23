# Selkora para Claude Code e Codex

Use **Conectar minha empresa à Selkora** no chat do computador que ficará ligado. O plugin abre a página do provedor. No Windows e Linux, confira o instalador na página. No Mac, use somente se já tiver o aplicativo instalado. A distribuição para macOS ainda está em preparação. É preciso ter o CLI escolhido autenticado e o Selkora Conectar instalado para continuar com o chat fechado.

Confira a empresa e o código nas duas janelas. Para sincronizar, marque **Sincronizar a memória com uma pasta** e escolha apenas material que possa compartilhar com o provedor. Código é opcional. A memória gera rascunhos e consome cota. A escolha de provedor vale para toda a empresa. Se a IA já estiver ativa no WhatsApp, pause antes de testar.

Use **Verificar a conexão da Selkora** para ler o sinal local. O diagnóstico requer Node.js 18 ou posterior e uma versão do conector que emita esse sinal. Sem Node, use o link oferecido pela skill. O número e o envio automático são conferidos na Selkora. Remover o plugin não revoga o vínculo. Para isso, acesse **Perfil → Segurança → Computadores conectados**.

## Instalação pelo catálogo da Selkora

Use o cliente local com suporte a plugins e Git disponível. O catálogo é mantido pela Selkora, com o mesmo plugin para os dois provedores. Instale só no cliente que vai usar.

### Claude Code

No chat, adicione o catálogo e instale o plugin, uma linha de cada vez.

```
/plugin marketplace add tom-lisboa/selkora-plugins
/plugin install selkora@selkora-plugins
/reload-plugins
```

### Codex

Em **Plugins**, adicione o catálogo `https://github.com/tom-lisboa/selkora-plugins.git` se essa opção estiver disponível. Selecione **Selkora** e instale. Para quem usa a linha de comando do Codex, a instalação equivalente é

```sh
codex plugin marketplace add https://github.com/tom-lisboa/selkora-plugins.git
codex plugin add selkora@selkora-plugins
```

Abra uma conversa nova no computador conectado. Para conferir um vínculo existente, peça **Verificar a conexão da Selkora**. Mantenha o computador acordado e o Selkora Conectar em execução. Os instaladores de Windows e Linux precisam de validação no seu ambiente.

## Privacidade

O plugin abre a Selkora e consulta um sinal local de atividade. Não lê seus documentos nem envia mensagens. O aplicativo separado processa a pasta autorizada e mantém o atendimento conforme as permissões da empresa. Nunca envie códigos ou senhas no chat.

© Selkora. Todos os direitos reservados.
