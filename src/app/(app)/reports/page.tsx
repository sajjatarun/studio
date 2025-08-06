'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  BarChart as BarChartIcon,
  CheckCircle,
  Target,
  ArrowUp,
} from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Separator } from '@/components/ui/separator';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const performanceData = [
  { week: 'Week 1', score: 78 },
  { week: 'Week 2', score: 82 },
  { week: 'Week 3', score: 80 },
  { week: 'Week 4', score: 88 },
];

const chartConfig = {
  score: {
    label: 'Avg. Score',
    color: 'hsl(var(--primary))',
  },
};

const reportSummary = {
  averageScore: 88,
  scoreChange: 8,
  quizzesCompleted: 25,
  timeStudied: '14h 30m',
};

const areas = {
  strengths: ['Algebra', 'Linear Equations', 'Biology Basics'],
  improvements: ['Calculus', 'Organic Chemistry', 'Geometric Proofs'],
};

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Weekly Reports</h1>
        <p className="text-muted-foreground">
          An overview of your learning journey and progress.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>This Month's Summary</CardTitle>
          <CardDescription>
            Your performance summary for the last 4 weeks.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-4 rounded-lg bg-muted/50 p-4">
            <div className="rounded-full bg-primary/10 p-3">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Average Score</p>
              <p className="text-2xl font-bold">{reportSummary.averageScore}%</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-muted/50 p-4">
            <div className="rounded-full bg-green-500/10 p-3">
              <ArrowUp className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Score Change</p>
              <p className="text-2xl font-bold">+{reportSummary.scoreChange}%</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-muted/50 p-4">
            <div className="rounded-full bg-accent/10 p-3">
              <CheckCircle className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quizzes Completed</p>
              <p className="text-2xl font-bold">
                {reportSummary.quizzesCompleted}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-lg bg-muted/50 p-4">
            <div className="rounded-full bg-orange-500/10 p-3">
              <BarChartIcon className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time Studied</p>
              <p className="text-2xl font-bold">{reportSummary.timeStudied}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Performance Over Time</CardTitle>
            <CardDescription>
              Your average score trend over the past month.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart data={performanceData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="week"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  domain={[70, 100]}
                />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="var(--color-score)"
                  strokeWidth={3}
                  dot={true}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Areas of Focus</CardTitle>
            <CardDescription>
              Topics where you excel and areas for improvement.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-green-600">Strengths</h3>
              <Separator className="my-2" />
              <div className="flex flex-wrap gap-2">
                {areas.strengths.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-800"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-red-600">
                Areas for Improvement
              </h3>
              <Separator className="my-2" />
              <div className="flex flex-wrap gap-2">
                {areas.improvements.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-800"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}