// In a real application, this data would come from a database.
// For now, we'll use mock data to simulate fetching student performance.

const mockPerformanceData: Record<string, any> = {
    'student': {
      // This now includes all subjects for the grade level.
      subjects: ['Maths', 'Science', 'Social', 'English'],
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
    // Mocking for different grade levels. In a real app, this would be dynamic.
    const studentData = mockPerformanceData[username];
    
    // A more realistic service would look up the student's grade and return the correct subjects.
    // For now, we'll just return the default.
    if (studentData) {
        return studentData;
    }

    return { 
        subjects: [],
        strengths: [], 
        weaknesses: [], 
        recentScores: [],
        recommendations: 'No performance data found. Complete some quizzes to get started.',
        recommendedStudyTime: '1 hour'
    };
  }
  