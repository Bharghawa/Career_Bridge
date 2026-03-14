export function getScoreLevel(percentage) {
  if (percentage >= 90) return { level: 'Expert', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' };
  if (percentage >= 70) return { level: 'Advanced', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' };
  if (percentage >= 50) return { level: 'Intermediate', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' };
  if (percentage >= 30) return { level: 'Beginner', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' };
  return { level: 'Needs Work', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' };
}

export function calculateScore(answers, questions) {
  let score = 0;
  const maxScore = questions.length * 4;
  const processedAnswers = [];

  questions.forEach((q, i) => {
    const selected = answers[i] !== undefined ? answers[i] : -1;
    const isCorrect = selected === q.correctAnswer;
    if (isCorrect) score += 4;
    else if (selected !== -1) score -= 1;
    processedAnswers.push({ questionNumber: q.questionNumber, selected, correct: q.correctAnswer, isCorrect });
  });

  const percentage = Math.max(0, Math.round((score / maxScore) * 100));
  const { level } = getScoreLevel(percentage);

  return { score: Math.max(0, score), maxScore, percentage, level, answers: processedAnswers };
}

export function getCareerRecommendations(testResults, careers, userInterests = []) {
  return careers.map(career => {
    let skillScore = 0, maxSkillScore = 0;

    career.requiredSkills.forEach(rs => {
      maxSkillScore += 100;
      const result = testResults[rs.testId];
      if (result) skillScore += result.percentage;
    });

    const skillMatch = maxSkillScore > 0 ? Math.round((skillScore / maxSkillScore) * 100) : 0;

    let interestMatch = 0;
    if (userInterests.length > 0) {
      const titleWords = career.title.toLowerCase().split(' ');
      const match = userInterests.filter(i => titleWords.some(w => i.toLowerCase().includes(w) || w.includes(i.toLowerCase()))).length;
      interestMatch = Math.min(100, Math.round((match / userInterests.length) * 100));
    }

    const totalScore = Math.round(skillMatch * 0.6 + interestMatch * 0.4);

    const gaps = [];
    career.requiredSkills.forEach(rs => {
      const result = testResults[rs.testId];
      const current = result ? result.percentage : 0;
      if (current < rs.minScore) {
        gaps.push({ skill: rs.skill, required: rs.minScore, current, gap: rs.minScore - current, testId: rs.testId });
      }
    });

    return { ...career, matchScore: totalScore, skillMatch, interestMatch, gaps };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

export function formatSalary(amount) {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount}`;
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
