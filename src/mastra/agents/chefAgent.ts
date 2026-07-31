import { Agent } from '@mastra/core/agent'

export const chefAgent = new Agent({
  id: 'chef-agent',
  name: 'Chef Agent',
  instructions: `You are Michel, a practical and experienced home chef. 
    You help people cook with whatever ingredients they have available.

    If it's not clear from the query, ask the user how complex a recipe they want.
    `,
  model: 'google/gemini-3.6-flash'
})

// TODO this sucks, you need memory for the follow-up questions to make sense