---
name: conectar
description: Conectar este computador à Selkora ou verificar o estado local da memória da empresa e do atendente do WhatsApp. Use quando o dono pedir o vínculo, a reconexão ou um diagnóstico da Selkora.
---

Use a ferramenta `selkora_estado` para conferir o sinal deste computador. Ela não confirma a empresa nem se o WhatsApp está pareado ou se o envio está ativo. Se a consulta falhar, diga que não foi possível conferir. Nunca deduza que um vínculo foi concluído só porque uma página abriu.

Quando o dono solicitar conexão, use `selkora_conectar` uma vez e apresente o link retornado. Se o MCP não estiver disponível, mostre [Conectar com Claude Code](https://app.selkora.ai/#/conectar/claude) no Claude Code ou [Conectar com Codex](https://app.selkora.ai/#/conectar/codex) no Codex. Use o computador que ficará ligado e tem o CLI autenticado. Se o conector ainda não estiver instalado, indique o instalador da página para Windows ou Linux. No Mac, o download público ainda não está disponível.

O dono confere a empresa, escolhe o provedor na página e confirma o código nas duas janelas. Para manter a memória atualizada, ele marca **Sincronizar a memória com uma pasta** e escolhe uma pasta que pode compartilhar com o provedor. Código-fonte exige opção separada. A sincronização usa cota e prepara rascunhos. O atendente pode responder se já estiver ativo. O dono pode pausar a IA no WhatsApp antes de testar.

Não peça senhas, tokens, códigos ou arquivos no chat. Não leia a pasta, não rode comandos, não aprove o vínculo nem altere o envio. Após o dono confirmar, consulte o estado uma vez. Para revogar o vínculo, indique **Perfil → Segurança → Computadores conectados**. Remover o plugin não desliga o conector.
