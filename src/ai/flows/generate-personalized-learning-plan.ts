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

const GeneratePersonalizedLearningPlanInputSchema = z.object({
  studentGoals: z
    .string()
    .describe('The learning goals of the student.'),
  pastPerformance: z
    .string()
    .describe('A summary of the student\'s past performance in relevant subjects.'),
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
  dailyLearningPlan: z.string().describe('A personalized daily learning plan for the student.'),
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
  prompt: `You are an AI learning assistant that helps students create personalized daily learning plans.

  Based on the student's goals, past performance, grade level, learning style, and available time, create a detailed and effective daily learning plan.

  Student Goals: {{{studentGoals}}}
  Past Performance: {{{pastPerformance}}}
  Grade Level: {{{gradeLevel}}}
  Learning Style: {{{learningStyle}}}
  Available Time: {{{availableTime}}}

  Daily Learning Plan:`,
});

const generatePersonalizedLearningPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLearningPlanFlow',
    inputSchema: GeneratePersonalizedLearningPlanInputSchema,
    outputSchema: GeneratePersonalizedLearningPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
