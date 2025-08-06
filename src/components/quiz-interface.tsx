'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Quiz, QuizQuestion } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle, Award, RotateCw, BookOpen } from 'lucide-react';
import { Badge } from './ui/badge';

interface QuizInterfaceProps {
  quiz: Quiz;
  gradeLevel: string;
  onCreateNewQuiz: () => void;
}

export function QuizInterface({ quiz, gradeLevel, onCreateNewQuiz }: QuizInterfaceProps) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] =useState(0);

  const currentQuestion = quiz.questions[currentQuestionIndex];

  const handleSelectAnswer = (answer: string) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: answer,
    }));
  };

  const handleSubmit = () => {
    let finalScore = 0;
    for (let i = 0; i < quiz.questions.length; i++) {
        if (selectedAnswers[i] === quiz.questions[i].correctAnswer) {
            finalScore++;
        }
    }
    setScore(finalScore);
    setIsSubmitted(true);
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
    } else {
        handleSubmit();
    }
  }

  const handleGoToLearningPlan = () => {
    const percentage = (score / quiz.questions.length) * 100;
    router.push(`/learning-plan?score=${percentage}&gradeLevel=${encodeURIComponent(gradeLevel)}`);
  }

  if (isSubmitted) {
    return (
        <div className="w-full max-w-2xl mx-auto p-4">
             <Card className="text-center">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
                        <Award className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="text-3xl mt-4">Quiz Completed!</CardTitle>
                    <CardDescription>Great effort! Here are your results.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-5xl font-bold">
                        {score} / {quiz.questions.length}
                    </div>
                    <Progress value={(score / quiz.questions.length) * 100} className="w-full" />
                    <div className="space-y-4 pt-4">
                        <Button onClick={handleGoToLearningPlan} size="lg" className="w-full">
                            <BookOpen className="mr-2 h-4 w-4" /> Go to Learning Plan
                        </Button>
                        <Button onClick={onCreateNewQuiz} size="lg" variant="outline" className="w-full">
                            <RotateCw className="mr-2 h-4 w-4" /> Create a New Quiz
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-6">
        <div>
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-primary">Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
            </div>
            <Progress value={((currentQuestionIndex + 1) / quiz.questions.length) * 100} />
        </div>
      <Card>
        <CardHeader>
          {currentQuestion.subject && (
              <Badge variant="secondary" className="w-fit mb-2">{currentQuestion.subject}</Badge>
          )}
          <CardTitle className="text-xl leading-relaxed">{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={selectedAnswers[currentQuestionIndex]}
            onValueChange={handleSelectAnswer}
            className="space-y-4"
          >
            {currentQuestion.options.map((option, index) => (
              <Label
                key={index}
                className={cn(
                  'flex items-center gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 transition-colors',
                )}
                htmlFor={`option-${index}`}
              >
                <RadioGroupItem value={option} id={`option-${index}`} />
                <span>{option}</span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>
       <div className="flex justify-end">
        <Button onClick={handleNext} disabled={!selectedAnswers[currentQuestionIndex]} size="lg">
          {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Submit Quiz'}
        </Button>
      </div>
    </div>
  );
}
