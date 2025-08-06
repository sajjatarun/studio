'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { generateQuizQuestions } from '@/ai/flows/generate-quiz-questions';
import { Loader2, Sparkles } from 'lucide-react';
import type { Quiz } from '@/lib/types';
import { QuizInterface } from '@/components/quiz-interface';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  subject: z.string({ required_error: 'Please select a subject.' }),
  gradeLevel: z.string({ required_error: 'Please select your grade level.' }),
  learningPlanContent: z.string().min(5, { message: 'Please enter a topic with at least 5 characters.' }),
  numberOfQuestions: z.coerce.number().min(1).max(10),
});

const subjects9And10 = ['Maths', 'Science', 'Social', 'English', 'Hindi/Kannada'];
const subjects11And12 = ['Physics', 'Chemistry', 'Biology', 'Advanced Maths'];

export default function QuizPage() {
  const { toast } = useToast();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [quizKey, setQuizKey] = useState(0);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      learningPlanContent: '',
      numberOfQuestions: 5,
    },
  });

  const watchedGrade = form.watch('gradeLevel');

  let subjectList: string[] = [];
  if (['9th Grade', '10th Grade'].includes(watchedGrade)) {
    subjectList = subjects9And10;
  } else if (['11th Grade', '12th Grade', 'College Freshman'].includes(watchedGrade)) {
    subjectList = subjects11And12;
  }
  
  // Reset subject if grade changes and selected subject is no longer valid
  if (watchedGrade && form.getValues('subject') && !subjectList.includes(form.getValues('subject'))) {
      form.setValue('subject', '');
  }


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setQuiz(null);
    try {
      const result = await generateQuizQuestions(values);
      setQuiz(result);
      setQuizKey(prev => prev + 1); // To re-mount the quiz interface
      toast({
        title: 'Quiz Generated!',
        description: 'Your quiz is ready. Good luck!',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Quiz',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCreateNewQuiz = () => {
    setQuiz(null);
    form.reset();
  }

  if (quiz) {
    return <QuizInterface key={quizKey} quiz={quiz} onCreateNewQuiz={handleCreateNewQuiz} />;
  }

  return (
    <div className="space-y-8 flex flex-col items-center">
       <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Generate a Quiz</h1>
        <p className="text-muted-foreground">Test your knowledge on any subject.</p>
      </div>

      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Quiz Setup</CardTitle>
          <CardDescription>Enter a subject and topic to generate a quiz.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value} disabled={!watchedGrade}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {subjectList.map(subject => (
                            <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="learningPlanContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'Newton's Laws of Motion' or 'Algebraic Equations'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="numberOfQuestions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Questions</FormLabel>
                    <Select onValueChange={(value) => field.onChange(Number(value))} defaultValue={String(field.value)}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select number of questions" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {[3, 5, 7, 10].map(num => (
                          <SelectItem key={num} value={String(num)}>{num} Questions</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Quiz
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
