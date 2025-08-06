// src/ai/flows/generate-personalized-learning-plan.ts
'use server';
/**
 * @fileOverview Generates a personalized daily learning plan for a student based on their goals and past performance.
 *
 * - generatePersonalizedLearningPlan - A function that generates the personalized learning plan.
 * - GeneratePersonalizedLearningPlanInput - The input type for the generatePersonalizedLearningPlan function.
 * - GeneratePersonalizedLearningPlanOutput - The return type for the generatePersonalizedLearningPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getStudentPerformance } from '@/services/performance-service';

// Define a tool for the AI to use to get performance data.
const getStudentPerformanceTool = ai.defineTool(
    {
      name: 'getStudentPerformance',
      description: "Gets the student's past performance data, including strengths and areas for improvement.",
      inputSchema: z.object({ username: z.string().describe("The student's username.") }),
      outputSchema: z.any(),
    },
    async ({username}) => {
      // In a real app, you'd fetch this from a database.
      return getStudentPerformance(username);
    }
);


const GeneratePersonalizedLearningPlanInputSchema = z.object({
  studentGoals: z
    .string()
    .describe('The learning goals of the student.'),
  // We no longer need pastPerformance here, as the agent will fetch it.
  gradeLevel: z
    .string()
    .describe('The grade level of the student (e.g., 10th grade).'),
  learningStyle: z
    .string()
    .describe('The preferred learning style of the student (e.g., visual, auditory, kinesthetic).'),
  availableTime: z
    .string()
    .describe('The amount of time the student has available for studying each day (e.g., 2 hours).'),
});
export type GeneratePersonalizedLearningPlanInput = z.infer<
  typeof GeneratePersonalizedLearningPlanInputSchema
>;

const GeneratePersonalizedLearningPlanOutputSchema = z.object({
  dailyLearningPlan: z.string().describe('A personalized daily learning plan for the student, formatted as an HTML table.'),
});
export type GeneratePersonalizedLearningPlanOutput = z.infer<
  typeof GeneratePersonalizedLearningPlanOutputSchema
>;

export async function generatePersonalizedLearningPlan(
  input: GeneratePersonalizedLearningPlanInput
): Promise<GeneratePersonalizedLearningPlanOutput> {
  return generatePersonalizedLearningPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedLearningPlanPrompt',
  input: {schema: GeneratePersonalizedLearningPlanInputSchema},
  output: {schema: GeneratePersonalizedLearningPlanOutputSchema},
  tools: [getStudentPerformanceTool],
  prompt: `You are an AI learning assistant that helps students create personalized daily learning plans.

  Your first step is to call the getStudentPerformance tool to get the student's data.
  Then, based on their goals, past performance, grade level, learning style, and available time, create a detailed and effective daily learning plan.

  Student Goals: {{{studentGoals}}}
  Grade Level: {{{gradeLevel}}}
  Learning Style: {{{learningStyle}}}
  Available Time: {{{availableTime}}}

  Generate the output as an HTML table that looks like a school timetable.
  The table should have columns for "Time", "Subject", and "Activity".
  Use appropriate table tags: <table>, <thead>, <tbody>, <tr>, <th>, and <td>.
  Do not include any CSS or style tags. The table should be unstyled.
  
  Example format:
  <table>
    <thead>
      <tr>
        <th>Time</th>
        <th>Subject</th>
        <th>Activity</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>9:00 AM - 10:00 AM</td>
        <td>Math</td>
        <td>Review chapter on Algebra</td>
      </tr>
    </tbody>
  </table>

  Daily Learning Plan:`,
});

const generatePersonalizedLearningPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLearningPlanFlow',
    inputSchema: GeneratePersonalizedLearningPlanInputSchema,
    outputSchema: GeneratePersonalizedLearningPlanOutputSchema,
  },
  async (input) => {
    const {output} = await prompt({...input, username: 'student'}); // Passing a mock username
    return output!;
  }
);