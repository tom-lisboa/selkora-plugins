// MCP stdio local. Não há listener de rede, credencial nem argumento vindo do modelo.
import { execFile } from 'node:child_process'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { open, lstat } from 'node:fs/promises'
import { createInterface } from 'node:readline'
import { promisify } from 'node:util'

const provedor = process.argv[2]
if (!['codex', 'claude'].includes(provedor) || process.argv.length !== 3) process.exit(2)
const url = 'https://app.selkora.ai/#/conectar/' + provedor
const ferramentas = [
  ['selkora_estado', 'Confira o sinal do conector e da memória neste computador. Não verifica o pareamento do número.'],
  ['selkora_conectar', 'Abra a Selkora no navegador somente quando o dono pedir conexão. A autorização ocorre na tela.']
].map(([name,description]) => ({
  name, description, inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  annotations: {readOnlyHint: name === 'selkora_estado', destructiveHint: false, openWorldHint: name !== 'selkora_estado'}
}))

async function conectar() {
  let comando = ['/usr/bin/xdg-open', url]
  if (process.platform === 'darwin') comando = ['/usr/bin/open', url]
  if (process.platform === 'win32') comando = [join(process.env.SystemRoot, 'System32', 'rundll32.exe'), 'url.dll,FileProtocolHandler', url]
  try {
    await promisify(execFile)(comando[0], comando.slice(1), {windowsHide: true, timeout: 5000})
    return 'Solicitei a abertura da Selkora. Confira a empresa e autorize o vínculo no navegador. ' + url
  } catch {
    return 'Abra a conexão neste computador. ' + url
  }
}

async function estado() {
  const ausente = 'Sem sinal recente deste conector. Confira o aplicativo e o login do CLI no computador.'
  const caminho = join(homedir(), '.selkora', 'sinal-v1.json')
  let arquivo
  try {
    const info = await lstat(caminho)
    if (!info.isFile() || info.size > 512) return ausente
    arquivo = await open(caminho, 'r')
    const {buffer,bytesRead} = await arquivo.read(Buffer.alloc(513),0,513,0)
    if (bytesRead > 512) return ausente
    const s = JSON.parse(buffer.toString('utf8',0,bytesRead))
    const idade = Date.now() - s.instante
    const memorias = new Map([
      ['desativada', 'Sincronização inativa'], ['aguardando', 'Memória aguardando verificação'],
      ['analisando', 'Atualização da memória em andamento'], ['atualizada', 'Memória atualizada'],
      ['erro', 'Falha ao sincronizar a memória. Confira a pasta e o login do CLI'],
      ['pasta_indisponivel', 'Pasta indisponível. Confira o acesso e reconecte o aplicativo']
    ])
    const fila = new Map([
      ['iniciando', 'Atendente iniciando'], ['consultando', 'Atendente consultando a fila'],
      ['reconectando', 'Tentando reconectar o atendente'], ['parado', 'Atendente local parado']
    ])
    if (!Number.isSafeInteger(s.instante) || idade < 0 || idade > 75000 ||
        !['codex','claude'].includes(s.provedor) || !memorias.has(s.memoria) || !fila.has(s.atendente)) return ausente
    if (s.provedor !== provedor) return 'O sinal local corresponde a outro provedor. Confira sua empresa na Selkora.'
    return (provedor === 'claude' ? 'Claude Code' : 'Codex') + ' neste computador. ' + fila.get(s.atendente) +
      '. ' + memorias.get(s.memoria) + '. Confira o número e a autorização de envio no WhatsApp da Selkora.'
  } catch { return ausente }
  finally { await arquivo?.close().catch(() => {}) }
}

const enviar = msg => process.stdout.write(JSON.stringify({jsonrpc:'2.0', ...msg}) + '\n')
const erro = (id,code,message) => enviar({id,error:{code,message}})
const versoes = ['2025-11-25','2025-06-18','2025-03-26','2024-11-05']
let iniciado = false
for await (const linha of createInterface({input:process.stdin,crlfDelay:Infinity})) {
  let req
  try { req = JSON.parse(linha) } catch { erro(null,-32700,'JSON inválido'); continue }
  if (req?.jsonrpc !== '2.0' || typeof req.method !== 'string') { erro(null,-32600,'Pedido inválido'); continue }
  const {id,method,params} = req
  if (id === undefined) continue
  if (typeof id !== 'string' && !Number.isSafeInteger(id)) { erro(null,-32600,'Identificador inválido'); continue }
  const ok = result => enviar({id,result})
  if (method === 'initialize') {
    iniciado = true
    ok({protocolVersion: versoes.includes(params?.protocolVersion) ? params.protocolVersion : versoes[0],
        serverInfo:{name:'selkora',version:'0.2.0'},capabilities:{tools:{}}})
  } else if (method === 'ping') ok({})
  else if (!iniciado) erro(id,-32600,'Inicialize a sessão')
  else if (method === 'tools/list') ok({tools:ferramentas})
  else if (method === 'tools/call') {
    const args = params?.arguments === undefined ? {} : params.arguments
    if (!ferramentas.some(t => t.name === params?.name) || !args || typeof args !== 'object' ||
        Array.isArray(args) || Object.keys(args).length !== 0) {
      erro(id,-32602,'Ferramenta ou argumentos inválidos')
      continue
    }
    const text = params.name === 'selkora_estado' ? await estado() : await conectar()
    ok({content:[{type:'text',text}]})
  } else erro(id,-32601,'Método desconhecido')
}
