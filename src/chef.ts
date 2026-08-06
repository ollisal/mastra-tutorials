import { createChef } from './mastra/agents/chefAgent'

const chefAgent = createChef({ conversational: false })

async function main(input: string) {
  console.log('You:', input)

  const stream = await chefAgent.stream({ role: 'user', content: input })

  console.log('\nMichel: ')

  for await (const chunk of stream.textStream) {
    process.stdout.write(chunk)
  }
}

main(process.argv.slice(2).join(' '))
