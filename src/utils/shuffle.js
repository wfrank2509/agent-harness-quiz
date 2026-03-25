// Seeded PRNG (mulberry32) for reproducible shuffles
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithSeed(array, seed) {
  const rng = mulberry32(seed);
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function prepareQuiz(questions, count, seed) {
  const sessionSeed = seed ?? Date.now();
  const shuffledQuestions = shuffleWithSeed(questions, sessionSeed).slice(
    0,
    count,
  );

  return shuffledQuestions.map((q, idx) => {
    const optionIndices = q.options.map((_, i) => i);
    const shuffledIndices = shuffleWithSeed(optionIndices, sessionSeed + idx);
    const newCorrectIndex = shuffledIndices.indexOf(q.correctIndex);
    return {
      ...q,
      options: shuffledIndices.map((i) => q.options[i]),
      correctIndex: newCorrectIndex,
    };
  });
}
