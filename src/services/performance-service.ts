// In a real application, this data would come from a database.
// For now, we'll use mock data to simulate fetching student performance.

const mockPerformanceData: Record<string, any> = {
    'student': {
      strengths: ['Science', 'English'],
      weaknesses: ['Maths', 'Social'],
      recentScores: [
        { topic: 'Science', score: 92 },
        { topic: 'Maths', score: 65 },
        { topic: 'English', score: 88 },
        { topic: 'Social', score: 71 },
      ],
      recommendations: 'Focus on practice problems for Algebra and review key historical dates.',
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
  