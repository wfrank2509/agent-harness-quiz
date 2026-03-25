import { useState } from "react";

export default function Question({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (index) => {
    if (revealed) return;
    setSelected(index);
    setRevealed(true);
  };

  const isCorrect = selected === question.correctIndex;

  const optionStyle = (index) => {
    if (!revealed) {
      return "bg-white border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer";
    }
    if (index === question.correctIndex) {
      return "bg-green-50 border-green-500 text-green-900";
    }
    if (index === selected && !isCorrect) {
      return "bg-red-50 border-red-500 text-red-900";
    }
    return "bg-gray-50 border-gray-200 text-gray-400";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <div className="max-w-2xl w-full">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm text-gray-500">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 capitalize">
            {question.category.replace("_", " ")}
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-1.5 mb-6 sm:mb-8">
          <div
            className="bg-indigo-600 h-1.5 rounded-full transition-all"
            style={{
              width: `${(questionNumber / totalQuestions) * 100}%`,
            }}
          />
        </div>

        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-6">
          {question.question}
        </h2>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={revealed}
              className={`w-full text-left px-3 sm:px-4 py-3 rounded-lg border-2 transition-colors text-sm sm:text-base ${optionStyle(index)}`}
            >
              <span className="font-medium mr-2">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </button>
          ))}
        </div>

        {revealed && (
          <div
            className={`p-4 rounded-lg mb-6 ${isCorrect ? "bg-green-50 border border-green-200" : "bg-amber-50 border border-amber-200"}`}
          >
            <p className="font-medium mb-1">
              {isCorrect ? "Correct!" : "Incorrect"}
            </p>
            <p className="text-sm text-gray-700">{question.explanation}</p>
          </div>
        )}

        {revealed && (
          <button
            onClick={() => onAnswer(question, selected)}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            {questionNumber === totalQuestions ? "See Results" : "Next Question"}
          </button>
        )}
      </div>
    </div>
  );
}
