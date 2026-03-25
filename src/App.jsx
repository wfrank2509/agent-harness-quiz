import { useState, useCallback } from "react";
import questions from "./data/questions.json";
import { prepareQuiz } from "./utils/shuffle";
import StartScreen from "./components/StartScreen";
import Question from "./components/Question";
import Results from "./components/Results";
import ReviewMode from "./components/ReviewMode";

export default function App() {
  const [screen, setScreen] = useState("start"); // start | quiz | results | review
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleStart = useCallback((count) => {
    const prepared = prepareQuiz(questions, count);
    setQuizQuestions(prepared);
    setCurrentIndex(0);
    setAnswers([]);
    setScreen("quiz");
  }, []);

  const handleAnswer = useCallback(
    (question, selectedIndex) => {
      const detail = {
        questionId: question.id,
        question: question.question,
        category: question.category,
        difficulty: question.difficulty,
        options: question.options,
        correctIndex: question.correctIndex,
        selectedIndex,
        isCorrect: selectedIndex === question.correctIndex,
        explanation: question.explanation,
      };
      const newAnswers = [...answers, detail];
      setAnswers(newAnswers);

      if (currentIndex + 1 >= quizQuestions.length) {
        setScreen("results");
      } else {
        setCurrentIndex(currentIndex + 1);
      }
    },
    [answers, currentIndex, quizQuestions.length],
  );

  const handleRestart = useCallback(() => {
    setScreen("start");
    setQuizQuestions([]);
    setCurrentIndex(0);
    setAnswers([]);
  }, []);

  const handleReview = useCallback(() => {
    setScreen("review");
  }, []);

  if (screen === "start") {
    return (
      <StartScreen totalQuestions={questions.length} onStart={handleStart} />
    );
  }

  if (screen === "quiz") {
    return (
      <Question
        key={currentIndex}
        question={quizQuestions[currentIndex]}
        questionNumber={currentIndex + 1}
        totalQuestions={quizQuestions.length}
        onAnswer={handleAnswer}
      />
    );
  }

  if (screen === "review") {
    return (
      <ReviewMode
        answers={answers}
        onBack={() => setScreen("results")}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <Results
      answers={answers}
      onRestart={handleRestart}
      onReview={handleReview}
    />
  );
}
