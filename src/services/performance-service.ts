// In a real application, this data would come from a database.
// For now, we'll use mock data to simulate fetching student performance.

const mockPerformanceData: Record<string, any> = {
    'student': {
      strengths: ['Biology', 'Physics'],
      weaknesses: ['Chemistry', 'Maths'],
      recentScores: [
        { topic: 'Physics', score: 92 },
        { topic: 'Maths', score: 65 },
        { topic: 'Biology', score: 88 },
        { topic: 'Chemistry', score: 71 },
      ],
      recommendations: 'Focus on practice problems for Organic Chemistry and review key Calculus concepts.',
      // The agent will use this to automatically determine the plan's duration.
      recommendedStudyTime: '2 hours'
    }
  };
  
  export function getStudentPerformance(username: string) {
    console.log(`Fetching performance data for ${username}...`);
    return mockPerformanceData[username] || { 
        strengths: [], 
        weaknesses: [], 
        recentScores: [],
        recommendations: 'No performance data found. Complete some quizzes to get started.',
        recommendedStudyTime: '1 hour'
    };
  }
  