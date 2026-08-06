import { createChef } from './mastra/agents/chefAgent'

const chefAgent = createChef({ conversational: false })

async function main(input: string) {
  console.log('You:', input)

  const result = await chefAgent.generate({ role: 'user', content: input })
  console.log('\nMichel:', result.text)
}

main(process.argv.slice(2).join(' '))
