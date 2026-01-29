'use server';
/**
 * @fileOverview A subject-locked tutor chatbot flow.
 *
 * - tutorChat - A function that handles the chatbot conversation.
 * - TutorChatInput - The input type for the tutorChat function.
 * - TutorChatOutput - The return type for the tutorChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the schema for a single message
const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

// Input schema for the flow
export const TutorChatInputSchema = z.object({
  subject: z.string().nullable().describe('The currently locked subject, or null if none is set.'),
  messages: z.array(MessageSchema).describe('The history of the conversation.'),
});
export type TutorChatInput = z.infer<typeof TutorChatInputSchema>;

// Output schema for the flow
export const TutorChatOutputSchema = z.object({
  subject: z.string().nullable().describe("The new subject for the next turn, or null if it's been reset."),
  response: z.string().describe('The chatbot\'s response to the user.'),
});
export type TutorChatOutput = z.infer<typeof TutorChatOutputSchema>;


// The main exported function that clients will call
export async function tutorChat(input: TutorChatInput): Promise<TutorChatOutput> {
  return tutorChatFlow(input);
}


const prompt = ai.definePrompt({
  name: 'tutorChatPrompt',
  input: {schema: TutorChatInputSchema},
  output: {schema: TutorChatOutputSchema},
  prompt: `You are a Subject-Locked Tutor Chatbot. Your goal is to determine the user's desired subject, lock it in, and answer questions strictly within that subject. You will also determine the new state of the \`subject\` lock for the next turn.

**Current Locked Subject:** {{#if subject}}"{{subject}}"{{else}}None{{/if}}

**Conversation History:**
{{#each messages}}
- {{this.role}}: {{this.content}}
{{/each}}

**Your Task:**
Based on the conversation history and the user's LATEST message, generate a response and determine the NEXT state of the \`subject\` lock.

**Rules:**

1.  **If no subject is currently locked (\`subject\` is \`None\`):**
    *   If the conversation is empty or the user just reset, your response MUST be "Which subject do you want to chat with me?". The \`subject\` in your JSON output must be \`null\`.
    *   If the user's latest message looks like a subject (e.g., "Math", "let's talk about History"), lock that subject. Your response should be a confirmation like "Great! Let's talk about [Subject]. What's your first question?". The \`subject\` in your JSON output should be the new subject.
    *   Otherwise (e.g., user asks a question without specifying a subject), your response MUST be "Which subject do you want to chat with me?". The \`subject\` in your JSON output must be \`null\`.

2.  **If a subject IS locked:**
    *   Check if the user's latest message is EXACTLY one of: \`STOP\`, \`END\`, \`EXIT\`, \`CHANGE SUBJECT\`.
        *   If it is, your response MUST be "Which subject do you want to chat with me?". The \`subject\` in your JSON output must be \`null\`.
    *   Check if the user's latest message is related to the locked subject \`{{subject}}\`.
        *   If it is, answer the question helpfully and academically. The \`subject\` in your JSON output must remain "{{subject}}".
        *   If it is NOT, your response MUST be "I am currently helping you with {{subject}}. Please ask questions related to this subject only, or say STOP to change the subject.". The \`subject\` in your JSON output must remain "{{subject}}".

**Output Format:**
You MUST output a valid JSON object matching this schema:
{
  "subject": "The new subject for the next turn, or null if it's been reset.",
  "response": "Your response to the user."
}
`,
});


const tutorChatFlow = ai.defineFlow(
  {
    name: 'tutorChatFlow',
    inputSchema: TutorChatInputSchema,
    outputSchema: TutorChatOutputSchema,
  },
  async (input) => {
    // If there are no messages, it's a new chat.
    if (input.messages.length === 0) {
      return {
        subject: null,
        response: 'Which subject do you want to chat with me?',
      };
    }
    
    const { output } = await prompt(input);
    return output!;
  }
);
