// HR pastes text that often carries its own bullets ("• Topic: explanation").
const BULLET = /^(?:[•·●○◦▪‣]\s*|[-–—*]\s+)/
const TOPIC = /^([^:.]{2,60}):\s+(\S.*)$/

// Drops the pasted bullet and splits off a leading "Topic:" so it can be shown in bold.
export function parseItem(line) {
  const text = line.trim().replace(BULLET, '')
  const match = text.match(TOPIC)
  return match ? { topic: match[1], text: match[2] } : { topic: null, text }
}

// Turns a description into paragraphs ({ text }) and lists ({ items }), in the written order.
export function parseDescription(description) {
  const blocks = []
  for (const line of description.split('\n').map((value) => value.trim())) {
    if (!line) continue
    if (!BULLET.test(line)) {
      blocks.push({ text: line })
      continue
    }
    const last = blocks.at(-1)
    if (last?.items) last.items.push(parseItem(line))
    else blocks.push({ items: [parseItem(line)] })
  }
  return blocks
}
