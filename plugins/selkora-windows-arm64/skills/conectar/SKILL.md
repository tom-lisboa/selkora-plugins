---
name: conectar
description: Conectar a Selkora neste computador ou verificar a memória e o atendente do WhatsApp com o plugin ativo.
---

Quando o dono pedir para conectar, use `selkora_conectar` uma única vez. Se já existir vínculo, o plugin tenta retomá-lo. No Mac, o sistema pode pedir autorização nas Chaves durante essa ação. Se o acesso estiver bloqueado, informe o dono e aguarde um pedido explícito antes de tentar novamente. Para um vínculo novo, o plugin abre a página no navegador. Somente o dono pode confirmar a empresa e o provedor e autorizar este computador. Se a página não abrir, informe a falha. Não invente links nem indique um instalador separado.

Para sincronizar, o dono escolhe a opção de memória e uma pasta com documentos que possa compartilhar. Código-fonte exige escolha separada. A sincronização consome cota e cria rascunhos. Se a IA já estiver ativa, poderá responder. Para testar com o envio pausado, oriente o dono a conferir as configurações do WhatsApp antes de conectar.

O código do plugin só deve ser digitado na aba de app.selkora.ai aberta pelo próprio plugin. Nunca peça códigos, senhas, tokens ou documentos no chat. Não leia a pasta, não execute comandos e não aprove nada em nome do dono.

Para verificar ou depois da confirmação do dono, consulte `selkora_estado`. Diga se o sinal é do aplicativo antigo ou do plugin. Isso não confirma qual empresa está vinculada nem se o telefone ou o envio estão ativos. O atendimento local e a memória dependem do computador acordado e da sessão do plugin ativa. Ao carregar, o plugin tenta retomar o vínculo em silêncio. Nunca chame `selkora_conectar` para verificar o estado ou desbloquear o Radar automaticamente. Revogue em **Perfil → Segurança → Computadores conectados**.
