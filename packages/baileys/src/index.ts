/**
 * Baileys is a TypeScript library for the WhatsApp Web API.
 *
 * - Documentation: https://baileys.wiki
 * - Self-hosting checklist: https://baileys.wiki/production
 * - Project status and maintainers: https://baileys.wiki/status
 * - WhatsApp Web protobuf and MEX browser: https://sentinel.polymorfa.com
 *
 * @packageDocumentation
 */
import makeWASocket from './Socket/index'

export { proto } from 'protococktail'
export * from './Utils/index'
export * from './Types/index'
export * from './Defaults/index'
export * from './WABinary/index'
export * from './WAM/index'
export * from './WAUSync/index'

export { makeWASocket }
export default makeWASocket
console.log([
'',
'\x1b[1;38;5;213m ██████╗ ██╗  ██╗███████╗██╗  ██╗██╗   ██╗',
'\x1b[1;38;5;177m██╔════╝ ██║  ██║╚══███╔╝╚██╗██╔╝╚██╗ ██╔╝',
'\x1b[1;38;5;141m██║  ███╗███████║  ███╔╝  ╚███╔╝  ╚████╔╝ ',
'\x1b[1;38;5;111m██║   ██║██╔══██║ ███╔╝   ██╔██╗   ╚██╔╝  ',
'\x1b[1;38;5;81m╚██████╔╝██║  ██║███████╗██╔╝ ██╗   ██║   ',
'\x1b[1;38;5;87m ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝   ╚═╝   ',
'\x1b[1;38;5;255m          ✦  B A I L E Y S  ✦',
'\x1b[38;5;245m    forked by ghazx • based on Baileys\x1b[0m',
''
].join('\n'))
export * from './ghazx'
