'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generatePersonalizedLearningPlan } from '@/ai/flows/generate-personalized-learning-plan';
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  studentGoals: z.string().min(10, { message: 'Please describe your goals in at least 10 characters.' }),
  pastPerformance: z.string().min(10, { message: 'Please describe your past performance in at least 10 characters.' }),
  gradeLevel: z.string({ required_error: 'Please select your grade level.' }),
  learningStyle: z.string({ required_error: 'Please select your learning style.' }),
  availableTime: z.string().min(3, { message: 'Please specify your available time.' }),
});

export default function LearningPlanPage() {
  const { toast } = useToast();
  const [learningPlan, setLearningPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentGoals: '',
      pastPerformance: '',
      availableTime: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setLearningPlan(null);
    try {
      const result = await generatePersonalizedLearningPlan(values);
      setLearningPlan(result.dailyLearningPlan);
       toast({
        title: 'Plan Generated!',
        description: 'Your new learning plan is ready.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error generating plan',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Personalized Learning Plan</h1>
        <p className="text-muted-foreground">Fill out the form below to generate a learning plan tailored to you.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Your Details</CardTitle>
            <CardDescription>Help us understand your needs.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="studentGoals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Learning Goals</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., 'Ace my upcoming calculus final' or 'Understand the basics of chemistry'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pastPerformance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Past Performance Summary</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., 'I'm strong in algebra but struggle with geometry concepts.'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="gradeLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Grade Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your grade" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="9th Grade">9th Grade</SelectItem>
                          <SelectItem value="10th Grade">10th Grade</SelectItem>
                          <SelectItem value="11th Grade">11th Grade</SelectItem>
                          <SelectItem value="12th Grade">12th Grade</SelectItem>
                          <SelectItem value="College Freshman">College Freshman</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="learningStyle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Learning Style</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your style" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Visual">Visual (diagrams, videos)</SelectItem>
                          <SelectItem value="Auditory">Auditory (lectures, discussions)</SelectItem>
                          <SelectItem value="Kinesthetic">Kinesthetic (hands-on activities)</SelectItem>
                          <SelectItem value="Reading/Writing">Reading/Writing</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="availableTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Available Study Time Per Day</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., '2 hours'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generate Plan
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Your Generated Plan</CardTitle>
            <CardDescription>Your personalized daily plan will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            {isLoading && (
              <div className="flex flex-col items-center justify-center space-y-4 text-center h-full min-h-[300px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Our AI is crafting your plan...</p>
              </div>
            )}
            {learningPlan && (
              <div className="whitespace-pre-wrap rounded-lg bg-muted/50 p-6 font-sans text-sm">
                {learningPlan}
              </div>
            )}
            {!isLoading && !learningPlan && (
              <div className="flex flex-col items-center justify-center space-y-4 text-center h-full min-h-[300px] rounded-lg border-2 border-dashed">
                <Wand2 className="h-12 w-12 text-muted-foreground/50" />
                <p className="text-muted-foreground">Your plan is waiting to be created.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
