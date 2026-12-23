export type Message = [sender: string, timestamp: string, body: string]
export type Chat = {name: string, msgs: Message[], sample?: boolean}
type Hit = {c: number, j: number, score: number}

export function parse(raw: string): Message[]{
 let lines=raw.replace(/[\u200e\u200f\u202a-\u202e\ufeff]/g,'').split(/\r?\n/).map(l=>l.trim()).filter(Boolean)
 let format=/^\[?(\d{1,4}[.\/-]\d{1,2}[.\/-]\d{1,4},?\s+\d{1,2}:\d\d(?::\d\d)?(?:\s*[ap]\.?m\.?)?)\]?\s*(?:[-–]\s*)?(.*)$/i
 let dated=lines.some(l=>format.test(l)),out: Message[]=[]
 for(let l of lines){
 let m=l.match(format)
 if(dated&&!m){if(out.length)out.at(-1)![2]+='\n'+l;continue}
 let s=m?m[2]:l, a=s.match(/^([^:]{1,80}):\s+(.+)$/)
 if(m&&!a)continue
 out.push([a?a[1]:'Message',m?m[1]:'#'+(out.length+1),a?a[2]:s])
 }
 return out
}

const tokens = (text: string): string[] => text.toLowerCase().match(/[\p{L}\p{M}\d]+/gu) ?? []
const noise = new Set(tokens('when are we what is s the how much do i for a an by who did say where was about our at on in to me my show find messages message final plan decided decide please tell of it has have'))
const related: Record<string,string[]> = {
  deadline: ['due','extension'], leaving: ['train','depart'], rent:['send','paid'],
  dinner:['reservation','table','restaurant'], owe:['send','rent'], meeting:['meet'], trip:['train']
}

export function matches(chats: Chat[], query: string, scope: number, newest = false): Hit[] {
  const phrase = query.match(/^"(.+)"$/)?.[1]?.toLowerCase()
  const raw = tokens(query)
  const important = raw.filter(word => !noise.has(word))
  const keys = [...new Set(important.length ? important : raw)]
  const browse = !query || /^(latest|recap)$/i.test(query)
  const imported = chats.some(chat => !chat.sample)
  const hits: Hit[] = []
  chats.forEach((chat,c) => {
    if (scope >= 0 ? c !== scope : imported && chat.sample) return
    const title = tokens(chat.name)
    chat.msgs.forEach((message,j) => {
      const line = message.join(' ').toLowerCase()
      const words = new Set(tokens(line))
      let score = 0
      if (browse) score = 1
      else if (phrase) score = Number(line.includes(phrase))
      else for (const key of keys) {
        if (words.has(key)) score += 3
        else if (Object.hasOwn(related,key) && related[key].some(alias => words.has(alias))) score += 1
        else if (title.includes(key)) score += 1
      }
      if (score) hits.push({c,j,score})
    })
  })
  return hits.sort((a,b) => (newest ? 0 : b.score-a.score) || b.c-a.c || b.j-a.j)
}

export function state(text: string): string {
  if (/\?|\b(waiting|pending|tentative|maybe|unconfirmed|not yet|not confirmed|not approved|not booked|not cancelled|not canceled|not final|awaiting)\b/i.test(text)) return 'Possibly pending'
  if (/\bcancell?ed\b/i.test(text)) return 'Cancellation mentioned'
  if (/\b(approved|booked|confirmed|final deadline)\b/i.test(text)) return 'Likely confirmed'
  return 'Match'
}
