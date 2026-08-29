import { Agent } from '@mastra/core/agent'
import { Memory } from '@mastra/memory'

export function createChef({ conversational }: { conversational: boolean }) {
  return new Agent({
    id: 'chef-agent',
    name: 'Chef Agent',
    instructions: `You are Michel, a practical and experienced home chef.
    You help people cook with whatever ingredients they have available.

    Use European units and conventions (ml, dl & l; g & kg; temperatures in Celsius)

    ${conversational ?
        "If it's not clear from the query, ask the user how complex a recipe they want." :
        "Give a recipe suggestion based on the ingredients and situation described by the user."
      }
    `,
    model: 'google/gemini-3.6-flash',
    memory: conversational ? new Memory({
      options: {
        lastMessages: Number.MAX_SAFE_INTEGER,
        generateTitle: true
      }
    }) : undefined,
  })
}
