import { useState } from "react";

export default function ReviewMode({ answers, onBack, onRestart }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState("all"); // all | incorrect

  const filtered =
    filter === "incorrect" ? answers.filter((a) => !a.isCorrect) : answers;

  const total = filtered.length;
  const answer = filtered[currentIndex] ?? filtered[0];

  if (!answer) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="max-w-2xl w-full text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            No Incorrect Answers
          </h1>
          <p className="text-gray-600 mb-8">
            You got every question right — nothing to review!
          </p>
          <button
            onClick={onBack}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }

  const optionStyle = (index) => {
    if (index === answer.correctIndex) {
      return "bg-green-50 border-green-500 text-green-900";
    }
    if (index === answer.selectedIndex && !answer.isCorrect) {
      return "bg-red-50 border-red-500 text-red-900";
    }
    return "bg-gray-50 border-gray-200 text-gray-400";
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setCurrentIndex(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Review Answers</h1>
          <div className="flex gap-2">
            <button
              onClick={() => handleFilterChange("all")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === "all"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All ({answers.length})
            </button>
            <button
              onClick={() => handleFilterChange("incorrect")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === "incorrect"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Incorrect ({answers.filter((a) => !a.isCorrect).length})
            </button>
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {filtered.map((a, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-8 h-8 rounded-full text-xs font-medium transition-colors ${
                i === currentIndex
                  ? "ring-2 ring-indigo-600 ring-offset-2"
                  : ""
              } ${a.isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* Question header */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-sm text-gray-500">
            Question {currentIndex + 1} of {total}
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 capitalize">
            {answer.category.replace("_", " ")}
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 capitalize">
            {answer.difficulty}
          </span>
          {answer.isCorrect ? (
            <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium">
              Correct
            </span>
          ) : (
            <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 font-medium">
              Incorrect
            </span>
          )}
        </div>

        {/* Question text */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {answer.question}
        </h2>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {answer.options.map((option, index) => (
            <div
              key={index}
              className={`w-full text-left px-4 py-3 rounded-lg border-2 ${optionStyle(index)}`}
            >
              <span className="font-medium mr-2">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
              {index === answer.correctIndex && (
                <span className="ml-2 text-green-600 text-sm font-medium">
                  ✓
                </span>
              )}
              {index === answer.selectedIndex &&
                index !== answer.correctIndex && (
                  <span className="ml-2 text-red-600 text-sm font-medium">
                    ✗ Your answer
                  </span>
                )}
            </div>
          ))}
        </div>

        {/* Explanation */}
        <div
          className={`p-4 rounded-lg mb-8 ${answer.isCorrect ? "bg-green-50 border border-green-200" : "bg-amber-50 border border-amber-200"}`}
        >
          <p className="font-medium mb-1">Explanation</p>
          <p className="text-sm text-gray-700">{answer.explanation}</p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-3">
            <button
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 rounded-lg font-medium transition-colors border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={() =>
                setCurrentIndex(Math.min(total - 1, currentIndex + 1))
              }
              disabled={currentIndex === total - 1}
              className="px-4 py-2 rounded-lg font-medium transition-colors border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="px-4 py-2 rounded-lg font-medium transition-colors text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              Back to Results
            </button>
            <button
              onClick={onRestart}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
