import { z } from 'zod';
import { createChef } from './mastra/agents/chefAgent'
import { MastraModelOutput } from '@mastra/core/stream';

const chefAgent = createChef({ conversational: false })
const schema = z.object({
  explanation: z.string().describe("The natural language summary to speak/show to the user."),

  // Structured fields
  recipeName: z.string(),
  ingredients: z.array(z.object({ name: z.string(), quantity: z.number(), unit: z.string() })).min(1),
  steps: z.array(z.string()).min(1),
  cookTimeMinutes: z.number(),
  missingIngredients: z.array(z.string()).min(0),
})

async function main(input: string) {
  console.log('You:', input)

  const stream = await chefAgent.stream(
    { role: 'user', content: input },
    {
      structuredOutput: { schema }
    }
  )

  console.log('\nMichel: ')

  await streamExplanation(stream)

  const { explanation, ...structuredOutput } = await stream.object
  console.dir(structuredOutput, { depth: null })
}

async function streamExplanation(stream: MastraModelOutput<z.infer<typeof schema>>) {
  let streamedTextLength = 0

  // Listen to the object stream as it builds the JSON partially
  for await (const partialObject of stream.objectStream) {
    // Extract the explanation field as it generates
    const currentText = partialObject?.explanation || "";

    // Print only the *new* characters added in this chunk
    if (currentText.length > streamedTextLength) {
      const newText = currentText.slice(streamedTextLength);
      process.stdout.write(newText);
      streamedTextLength = currentText.length;
    }
  }

  console.log('')
}

main(process.argv.slice(2).join(' '))
