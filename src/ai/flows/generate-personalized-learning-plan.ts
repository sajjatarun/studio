// src/ai/flows/generate-personalized-learning-plan.ts
'use server';
/**
 * @fileOverview Generates a personalized weekly learning plan for a student based on their goals and past performance.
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
      description: "Gets the student's past performance data, including a list of all subjects for their grade, their strengths, areas for improvement, and a recommended study time.",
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
  gradeLevel: z
    .string()
    .describe('The grade level of the student (e.g., 10th grade).'),
  learningStyle: z
    .string()
    .describe('The preferred learning style of the student (e.g., visual, auditory, kinesthetic).'),
  quizScore: z.number().optional().describe('The score (percentage) from the most recent quiz.'),
});
export type GeneratePersonalizedLearningPlanInput = z.infer<
  typeof GeneratePersonalizedLearningPlanInputSchema
>;

const GeneratePersonalizedLearningPlanOutputSchema = z.object({
  weeklyLearningPlan: z.string().describe('A personalized weekly learning plan for the student, formatted as an HTML table.'),
});
export type GeneratePersonalizedLearningPlanOutput = z.infer<
  typeof GeneratePersonalizedLearningPlanOutputSchema
>;

export async function generatePersonalizedLearningPlan(
  input: GeneratePersonalizedLearningPlanInput
): Promise<GeneratePersonalizedLearningPlanOutput> {
  const username = input.gradeLevel.includes('11') || input.gradeLevel.includes('12') || input.gradeLevel.includes('College') ? 'student-11' : 'student-9';
  return generatePersonalizedLearningPlanFlow({...input, username});
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedLearningPlanPrompt',
  input: {schema: GeneratePersonalizedLearningPlanInputSchema.extend({ username: z.string() })},
  output: {schema: GeneratePersonalizedLearningPlanOutputSchema},
  tools: [getStudentPerformanceTool],
  prompt: `You are an AI learning assistant that helps students create personalized weekly learning plans.

  Your first step is to call the getStudentPerformance tool to get the student's historical data.
  This data includes their strengths, weaknesses, a recommended daily study time, and a list of all subjects they need to study for their grade.

  The user may have also just completed a quiz. If a 'quizScore' is provided, use it as the most current data point.
  Based on this new score, you should adjust the recommended daily study time. If the score is high (e.g., >85%), you might slightly decrease the study time from the recommendation. If the score is low (e.g., <60%), you should increase it.

  When creating the schedule, you MUST include ALL subjects from the 'subjects' list in the weekly plan. Do NOT include any other subjects.
  - For 9th & 10th Grade, the subjects are ONLY: Maths, Science, Social, English, and one of Hindi or Kannada.
  - For 11th & 12th Grade / College, the subjects are ONLY: Physics, Chemistry, Zoology, Botany, and Advanced Maths.
  You should allocate study time for different subjects based on the student's needs. If the recent quiz score was low, allocate MORE time to that subject. If their weaknesses include certain topics, ensure those are covered. Use the student's strengths to identify subjects that might need less time.

  Based on their goals, past performance, grade level, learning style, and the adjusted recommended study time, create a detailed and effective weekly learning plan.

  Student Goals: {{{studentGoals}}}
  Grade Level: {{{gradeLevel}}}
  Learning Style: {{{learningStyle}}}
  {{#if quizScore}}
  Recent Quiz Score: {{{quizScore}}}%
  {{/if}}

  Generate the output as an HTML table that looks like a school timetable for the entire week (Monday to Sunday).
  The table should have columns for "Day", "Time", "Subject", and "Activity".
  Use appropriate table tags: <table>, <thead>, <tbody>, <tr>, <th>, and <td>.
  Group activities for the same day together.
  Do not include any CSS or style tags. The table should be unstyled.
  
  Example format:
  <table>
    <thead>
      <tr>
        <th>Day</th>
        <th>Time</th>
        <th>Subject</th>
        <th>Activity</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Monday</td>
        <td>9:00 AM - 10:00 AM</td>
        <td>Math</td>
        <td>Review chapter on Algebra</td>
      </tr>
      <tr>
        <td>Monday</td>
        <td>10:00 AM - 11:00 AM</td>
        <td>Science</td>
        <td>Watch video on cell structures</td>
      </tr>
      ...
    </tbody>
  </table>

  Weekly Learning Plan:`,
});

const generatePersonalizedLearningPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLearningPlanFlow',
    inputSchema: GeneratePersonalizedLearningPlanInputSchema.extend({ username: z.string() }),
    outputSchema: GeneratePersonalizedLearningPlanOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
