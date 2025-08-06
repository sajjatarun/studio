// In a real application, this data would come from a database.
// For now, we'll use mock data to simulate fetching student performance.

const mockPerformanceData: Record<string, any> = {
    'student-9': {
      subjects: ['Maths', 'Science', 'Social', 'English', 'Hindi/Kannada'],
      strengths: ['Science', 'English'],
      weaknesses: ['Maths', 'Social'],
      recentScores: [
        { topic: 'Science', score: 92 },
        { topic: 'Maths', score: 65 },
        { topic: 'English', score: 88 },
        { topic: 'Social', score: 71 },
      ],
      recommendations: 'Focus on practice problems for Algebra and review key historical dates.',
      recommendedStudyTime: '2 hours'
    },
    'student-11': {
        subjects: ['Physics', 'Chemistry', 'Zoology', 'Botany', 'Advanced Maths'],
        strengths: ['Physics', 'Botany'],
        weaknesses: ['Chemistry', 'Zoology', 'Advanced Maths'],
        recentScores: [
          { topic: 'Physics', score: 90 },
          { topic: 'Chemistry', score: 60 },
          { topic: 'Zoology', score: 75 },
          { topic: 'Botany', score: 85 },
          { topic: 'Advanced Maths', score: 55 },
        ],
        recommendations: 'Dedicate more time to practicing chemical equations and calculus problems.',
        recommendedStudyTime: '3 hours'
    }
  };
  
  export function getStudentPerformance(username: string) {
    console.log(`Fetching performance data for ${username}...`);
    // Mocking for different grade levels. In a real app, this would be dynamic.
    // We are simulating having different users for different grades.
    const grade = username.includes('11') || username.includes('12') || username.includes('College') ? 11 : 9;
    const studentData = grade >= 11 ? mockPerformanceData['student-11'] : mockPerformanceData['student-9'];
    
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
  