import { useState } from "react";

const QUIZ_LENGTHS = [10, 20];

export default function StartScreen({ totalQuestions, onStart }) {
  const [quizLength, setQuizLength] = useState(
    Math.min(10, totalQuestions),
  );

  const availableLengths = QUIZ_LENGTHS.filter((n) => n <= totalQuestions);
  if (!availableLengths.includes(totalQuestions) && totalQuestions <= 30) {
    availableLengths.push(totalQuestions);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="max-w-lg w-full text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Agent Harness Quiz
        </h1>
        <p className="text-gray-600 mb-8 text-sm sm:text-base">
          Test your knowledge of agent harness engineering — heartbeat loops,
          tool use, memory systems, task management, and more.
        </p>

        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Number of questions
          </label>
          <div className="flex flex-wrap gap-3 justify-center">
            {availableLengths.map((n) => (
              <button
                key={n}
                onClick={() => setQuizLength(n)}
                className={`px-5 py-2 rounded-lg font-medium transition-colors ${
                  quizLength === n
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onStart(quizLength)}
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}
