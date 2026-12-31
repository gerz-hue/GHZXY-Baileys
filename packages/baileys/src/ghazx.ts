import { jidDecode } from './WABinary/index'

type LidSocket = {
  signalRepository: { lidMapping: { getPNForLID: (lid: string) => Promise<string | null> } }
}

export const getNumber = async (sock: LidSocket, jid: string): Promise<string | null> => {
  const id = jidDecode(jid)
  if (!id) return null
  if (id.server === 's.whatsapp.net') return id.user
  if (id.server !== 'lid' && id.server !== 'hosted.lid') return null
  const pn = await sock.signalRepository.lidMapping.getPNForLID(jid)
  return jidDecode(pn ?? undefined)?.user ?? null
}
