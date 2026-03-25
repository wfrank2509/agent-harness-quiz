export default function Results({ answers, onRestart, onReview }) {
  const score = answers.filter((a) => a.isCorrect).length;
  const total = answers.length;
  const pct = Math.round((score / total) * 100);

  // Category breakdown
  const categories = {};
  answers.forEach((a) => {
    const cat = a.category.replace("_", " ");
    if (!categories[cat]) categories[cat] = { correct: 0, total: 0 };
    categories[cat].total++;
    if (a.isCorrect) categories[cat].correct++;
  });

  // Difficulty breakdown
  const difficulties = {};
  answers.forEach((a) => {
    const diff = a.difficulty;
    if (!difficulties[diff]) difficulties[diff] = { correct: 0, total: 0 };
    difficulties[diff].total++;
    if (a.isCorrect) difficulties[diff].correct++;
  });

  const difficultyOrder = ["beginner", "intermediate", "advanced"];
  const sortedDifficulties = Object.entries(difficulties).sort(
    ([a], [b]) => difficultyOrder.indexOf(a) - difficultyOrder.indexOf(b),
  );

  const gradeColor =
    pct >= 80
      ? "text-green-600"
      : pct >= 60
        ? "text-yellow-600"
        : "text-red-600";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <div className="max-w-lg w-full text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Quiz Complete
        </h1>

        <div className={`text-5xl sm:text-6xl font-bold mb-2 ${gradeColor}`}>
          {pct}%
        </div>
        <p className="text-gray-600 mb-8">
          {score} of {total} correct
        </p>

        <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mb-6 text-left">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Category Breakdown
          </h2>
          <div className="space-y-3">
            {Object.entries(categories).map(([cat, data]) => (
              <div
                key={cat}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2"
              >
                <span className="text-gray-700 capitalize text-sm sm:text-base">
                  {cat}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-full sm:w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{
                        width: `${(data.correct / data.total) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-10 text-right shrink-0">
                    {data.correct}/{data.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mb-8 text-left">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Difficulty Breakdown
          </h2>
          <div className="space-y-3">
            {sortedDifficulties.map(([diff, data]) => (
              <div
                key={diff}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2"
              >
                <span className="text-gray-700 capitalize text-sm sm:text-base">
                  {diff}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-full sm:w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{
                        width: `${(data.correct / data.total) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-10 text-right shrink-0">
                    {data.correct}/{data.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onReview}
            className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg text-lg font-medium hover:bg-indigo-50 transition-colors"
          >
            Review Answers
          </button>
          <button
            onClick={onRestart}
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
