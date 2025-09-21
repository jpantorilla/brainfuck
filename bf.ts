type Move = {
  kind: 'move',
  direction: number
}

type Data = {
  kind: 'data',
  change: number
}

type IO = {
  kind: 'io'
}

type Jump = {
  kind: 'jmp_fwd' | 'jmp_bck',
  index: number
}

type Token = Move | Data | IO | Jump

function tokenize(input: string): Token[] {
  const tokens: Token[] = []

  for (const ch of input) {
    const prevToken = tokens.at(-1)
    
    switch (ch) {
      case '>': {
        if (prevToken?.kind === 'move') {
          prevToken.direction += 1
        } else {
          tokens.push({ kind: 'move', direction: 1 })
        }
        break
      }
      case '<': {
        if (prevToken?.kind === 'move') {
          prevToken.direction += -1
        } else {
          tokens.push({ kind: 'move', direction: -1 })
        }
        break
      }
      case '+': {
        if (prevToken?.kind === 'data') {
          prevToken.change += 1
        } else {
          tokens.push({ kind: 'data', change: 1 })
        }
        break
      }
      case '-': {
        if (prevToken?.kind === 'data') {
          prevToken.change += -1
        } else {
          tokens.push({ kind: 'data', change: -1 })
        }
        break
      }
      case '[': tokens.push({ kind: "jmp_fwd", index: 0 }); break
      case ']': tokens.push({ kind: "jmp_bck", index: 0 }); break
      case '.': tokens.push({ kind: "io" }); break
      case ',': break // `input` not inplemented
    }
  }

  // fill in jump indexes
  const jumpStack: number[] = []
  for (const [i, token] of tokens.entries()) {
    switch (token.kind) {
      case 'jmp_fwd': {
        jumpStack.push(i) // setup index for matching token

        let stackCount = 1
        let index = i + 1;
        while (index < tokens.length) {
          const nextToken = tokens.at(index)

          if (nextToken?.kind === 'jmp_fwd') {
            stackCount += 1
          } else if (nextToken?.kind === 'jmp_bck') {
            stackCount -= 1

            // stack count at zero means that the matching token is found
            if (stackCount === 0) break;
          }

          index += 1
        }

        if (stackCount > 0) throw new Error('Tokenization error. Mismatch Jump token');

        token.index = index;
        break
      }
      case 'jmp_bck': {
        const index = jumpStack.pop()
        if (index === undefined) throw new Error('Tokenization error. Mismatch Jump token');

        token.index = index
        break
      }
    }
  }
 
  return tokens
}

export default function bf(content: string, debug = false): string {
  const tokens = tokenize(content)
  if (debug) {
    const padding = 18
    console.log(`\n${'='.repeat(padding)} TOKENS ${'='.repeat(padding)}`)
    tokens.forEach((token, i) => console.log(i, '\t', token))
    console.log('='.repeat(padding * 2 + 8) + '\n')
  }

  const data: number[] = []
  let pointer = 0
  let result = ''

  for (let i = 0; i < tokens.length; ++i) {
    const token = tokens.at(i)

    switch (token?.kind) {
      case 'move': pointer += token.direction; break
      case 'data': {
        if (data.at(pointer) === undefined) {
          data[pointer] = token.change
        } else {
          data[pointer] += token.change
        }
        break
      }
      case 'jmp_fwd': {
        if (!data.at(pointer)) {
          i = token.index
        }
        break
      }
      case 'jmp_bck': {
        if (data.at(pointer)) {
          i = token.index
        }
        break
      }
      case 'io': {
        const code = data.at(pointer)
        if (code === undefined) throw new Error('Compiling error. Undefined at pointer ' + pointer);
        
        result += String.fromCharCode(code)
        break
      }
    }
  }

  return result
}