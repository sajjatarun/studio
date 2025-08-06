# StudyFlow: Your Agentic AI Learning Buddy

This project is a personalized learning application called **StudyFlow**, built with Next.js and powered by Google's Gemini models through the Genkit framework. It's designed to help students by generating tailored quizzes and creating adaptive learning plans based on their performance.

---

## Technology Stack

### Frontend

*   **Framework:** **Next.js 15** (with App Router)
*   **Language:** **TypeScript**
*   **UI Library:** **React 18**
*   **Component Library:** **ShadCN UI** - A collection of beautifully designed, accessible, and reusable components.
*   **Styling:** **Tailwind CSS** - For utility-first styling, configured via `tailwind.config.ts` and `src/app/globals.css`.
*   **Forms:** **React Hook Form** for managing form state and validation.
*   **Schema Validation:** **Zod** for defining data schemas and ensuring type safety between the frontend and backend.
*   **Charts & Graphs:** **Recharts** - Used to display student progress and performance analytics, integrated via ShadCN's chart components.
*   **Icons:** **Lucide React** for a consistent and clean icon set.

### Backend & AI

*   **AI Framework:** **Genkit** - An open-source framework from Google for building production-ready AI-powered applications. All AI logic is managed through Genkit "flows".
*   **Language:** **TypeScript** (running on Node.js).
*   **LLM (Language Model):** **Google Gemini 2.0 Flash** - The primary model used for generating quiz questions and personalized learning plans. This is configured in `src/ai/genkit.ts` via the `@genkit-ai/googleai` plugin.
*   **Server Logic:** **Next.js Server Actions & Genkit Flows**. The application uses a server-first approach. The Genkit flows (e.g., `generateQuizQuestions`) are written as server-side TypeScript functions that are directly and securely called from the React components on the frontend. This eliminates the need for traditional REST or GraphQL APIs.

### APIs & Services

*   **Internal API:** The application does not have a traditional REST API. Instead, it uses **Next.js Server Actions** to call the Genkit flows directly from the client-side components. This provides a seamless and type-safe way to communicate between the frontend and backend.
*   **Google AI API:** Genkit abstracts the calls to the Gemini models. Under the hood, the `@genkit-ai/googleai` plugin handles the communication with Google's backend AI services.

### Hosting

*   **Platform:** **Firebase App Hosting** - The application is configured for deployment on Firebase's App Hosting service, as indicated by the `apphosting.yaml` file.

---

## Core Features & Architecture

1.  **Quiz Generation (`/quiz`):**
    *   The user selects their grade level.
    *   The `generateQuizQuestions` flow in `src/ai/flows/generate-quiz-questions.ts` is called.
    *   The Genkit agent uses Gemini to generate a 25-question quiz (5 questions for each of the 5 relevant subjects for that grade), returning it in a structured JSON format.

2.  **Personalized Learning Plan (`/learning-plan`):**
    *   After a quiz, the user's score and grade level are passed to this page.
    *   The user provides their learning goals and preferred style.
    *   The `generatePersonalizedLearningPlan` flow in `src/ai/flows/generate-personalized-learning-plan.ts` is invoked.
    *   This is an **agentic flow** that uses a **tool**: `getStudentPerformanceTool`. The agent first calls this tool to fetch mock performance data (strengths, weaknesses, subjects) for the student.
    *   Using the user's input, the quiz score, and the fetched performance data, the agent prompts Gemini to create a detailed weekly timetable, which is returned as an HTML table and rendered on the page.

3.  **Dashboard & Reports (`/dashboard`, `/reports`):**
    *   These pages use static mock data to display charts and stats, simulating a real-world scenario where student data would be tracked over time.
