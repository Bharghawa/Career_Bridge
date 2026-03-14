/**
 * CareerBridge ML Engine
 * Client-side ML: k-NN Career Prediction, Score Prediction,
 * K-Means Skill Clustering, Salary Prediction, Learning Priority
 */

import { dummyUsers, tests, careers } from '../data/staticData';

const careerGoalMap = {
  'Full Stack Developer at Google': 'fullstack',
  'Data Scientist at Microsoft': 'data-scientist',
  'DevOps Engineer at Amazon': 'devops',
  'Product Manager at Flipkart': 'product-manager',
  'Cybersecurity Analyst': 'cybersecurity',
};

const testIds = tests.map(t => t.testId);

function userToFeatures(results) {
  return testIds.map(tid => results[tid]?.percentage || 0);
}

function generateTrainingData() {
  const data = [];
  dummyUsers.forEach(u => {
    const label = careerGoalMap[u.careerGoal] || 'fullstack';
    const features = userToFeatures(u.results);
    data.push({ features, label });
    for (let i = 0; i < 8; i++) {
      const noisy = features.map(f => Math.max(0, Math.min(100, f + (Math.random() - 0.5) * 20)));
      data.push({ features: noisy, label });
    }
  });

  const archetypes = {
    fullstack:        { python: 80, javascript: 85, dsa: 75, sql: 75, datascience: 40, logical: 65, quantitative: 60, verbal: 60, networks: 55, softskills: 65 },
    frontend:         { python: 40, javascript: 90, dsa: 55, sql: 45, datascience: 30, logical: 60, quantitative: 50, verbal: 65, networks: 40, softskills: 70 },
    backend:          { python: 85, javascript: 60, dsa: 75, sql: 85, datascience: 45, logical: 70, quantitative: 65, verbal: 55, networks: 70, softskills: 55 },
    'data-analyst':   { python: 70, javascript: 35, dsa: 45, sql: 90, datascience: 75, logical: 65, quantitative: 85, verbal: 70, networks: 35, softskills: 60 },
    'ml-engineer':    { python: 90, javascript: 40, dsa: 70, sql: 60, datascience: 85, logical: 75, quantitative: 80, verbal: 50, networks: 45, softskills: 50 },
    'data-scientist': { python: 85, javascript: 35, dsa: 55, sql: 70, datascience: 90, logical: 70, quantitative: 90, verbal: 60, networks: 35, softskills: 55 },
    devops:           { python: 65, javascript: 50, dsa: 55, sql: 60, datascience: 30, logical: 70, quantitative: 55, verbal: 50, networks: 90, softskills: 55 },
    cybersecurity:    { python: 60, javascript: 35, dsa: 50, sql: 50, datascience: 30, logical: 80, quantitative: 55, verbal: 55, networks: 90, softskills: 50 },
    'product-manager':{ python: 45, javascript: 40, dsa: 35, sql: 55, datascience: 40, logical: 80, quantitative: 70, verbal: 85, networks: 35, softskills: 90 },
    'qa-engineer':    { python: 55, javascript: 55, dsa: 50, sql: 60, datascience: 30, logical: 75, quantitative: 60, verbal: 60, networks: 45, softskills: 65 },
    'mobile-dev':     { python: 50, javascript: 85, dsa: 60, sql: 55, datascience: 25, logical: 60, quantitative: 50, verbal: 55, networks: 45, softskills: 60 },
    'cloud-architect':{ python: 70, javascript: 45, dsa: 55, sql: 60, datascience: 35, logical: 70, quantitative: 60, verbal: 55, networks: 85, softskills: 55 },
  };

  Object.entries(archetypes).forEach(([label, scores]) => {
    const base = testIds.map(tid => scores[tid] || 50);
    for (let i = 0; i < 10; i++) {
      const noisy = base.map(f => Math.max(0, Math.min(100, f + (Math.random() - 0.5) * 25)));
      data.push({ features: noisy, label });
    }
  });

  return data;
}

function euclidean(a, b) {
  return Math.sqrt(a.reduce((sum, val, i) => sum + (val - (b[i] || 0)) ** 2, 0));
}

// ─── k-NN Career Predictor ──────────────────────────────────────────────────
export function predictCareer(userResults, k = 7) {
  const trainingData = generateTrainingData();
  const userFeatures = userToFeatures(userResults);

  const distances = trainingData.map(sample => ({
    label: sample.label,
    distance: euclidean(userFeatures, sample.features),
  })).sort((a, b) => a.distance - b.distance);

  const neighbors = distances.slice(0, k);

  const votes = {};
  neighbors.forEach(n => {
    const weight = 1 / (n.distance + 0.001);
    votes[n.label] = (votes[n.label] || 0) + weight;
  });

  const sorted = Object.entries(votes)
    .map(([label, weight]) => ({
      careerId: label,
      career: careers.find(c => c.careerId === label),
      weight,
    }))
    .filter(v => v.career)
    .sort((a, b) => b.weight - a.weight);

  const totalWeight = sorted.reduce((sum, v) => sum + v.weight, 0);

  return sorted.map(v => ({
    ...v,
    confidence: Math.round((v.weight / totalWeight) * 100),
  }));
}

// ─── Score Predictor ────────────────────────────────────────────────────────
export function predictScores(userResults) {
  const takenIds = Object.keys(userResults);
  const untakenIds = testIds.filter(id => !takenIds.includes(id));

  if (takenIds.length === 0 || untakenIds.length === 0) return [];

  return untakenIds.map(targetId => {
    const pairs = [];
    dummyUsers.forEach(u => {
      if (u.results[targetId]) {
        const takenScores = takenIds.map(tid => u.results[tid]?.percentage || 0);
        pairs.push({ x: takenScores, y: u.results[targetId].percentage });
      }
    });

    if (pairs.length < 2) {
      const avg = takenIds.reduce((sum, id) => sum + userResults[id].percentage, 0) / takenIds.length;
      return {
        testId: targetId,
        test: tests.find(t => t.testId === targetId),
        predicted: Math.round(avg * 0.85),
        confidence: 45,
        method: 'average-fallback',
      };
    }

    const userTaken = takenIds.map(tid => userResults[tid].percentage);
    let weightedSum = 0, weightTotal = 0;
    pairs.forEach(pair => {
      const similarity = 1 / (euclidean(userTaken, pair.x) + 1);
      weightedSum += similarity * pair.y;
      weightTotal += similarity;
    });

    const predicted = Math.round(weightedSum / weightTotal);
    const confidence = Math.min(90, Math.round(50 + pairs.length * 8 + takenIds.length * 3));

    return {
      testId: targetId,
      test: tests.find(t => t.testId === targetId),
      predicted: Math.max(10, Math.min(100, predicted)),
      confidence,
      method: 'knn-regression',
    };
  }).sort((a, b) => b.confidence - a.confidence);
}

// ─── K-Means Skill Clustering ───────────────────────────────────────────────
export function clusterSkills(userResults) {
  const scores = testIds
    .map(tid => ({ testId: tid, test: tests.find(t => t.testId === tid), score: userResults[tid]?.percentage || null }))
    .filter(s => s.score !== null);

  if (scores.length < 3) return { clusters: [], centroids: [] };

  const k = 3;
  const values = scores.map(s => s.score);

  let centroids = [
    Math.max(...values),
    values.reduce((a, b) => a + b) / values.length,
    Math.min(...values),
  ];

  let assignments = new Array(values.length).fill(0);
  for (let iter = 0; iter < 20; iter++) {
    assignments = values.map(v => {
      let minDist = Infinity, best = 0;
      centroids.forEach((c, i) => {
        const d = Math.abs(v - c);
        if (d < minDist) { minDist = d; best = i; }
      });
      return best;
    });

    for (let i = 0; i < k; i++) {
      const members = values.filter((_, j) => assignments[j] === i);
      if (members.length > 0) centroids[i] = members.reduce((a, b) => a + b) / members.length;
    }
  }

  const sortedCentroidIndices = centroids.map((c, i) => ({ c, i })).sort((a, b) => b.c - a.c).map(x => x.i);
  const labels = ['Strong', 'Average', 'Needs Improvement'];
  const colors = ['text-green-400', 'text-yellow-400', 'text-red-400'];
  const bgColors = ['bg-green-500/10 border-green-500/20', 'bg-yellow-500/10 border-yellow-500/20', 'bg-red-500/10 border-red-500/20'];

  const clusters = labels.map((label, li) => ({
    label,
    color: colors[li],
    bgColor: bgColors[li],
    centroid: Math.round(centroids[sortedCentroidIndices[li]]),
    skills: scores.filter((_, j) => assignments[j] === sortedCentroidIndices[li])
      .sort((a, b) => b.score - a.score),
  })).filter(c => c.skills.length > 0);

  return { clusters, centroids: centroids.sort((a, b) => b - a).map(Math.round) };
}

// ─── Salary Prediction ──────────────────────────────────────────────────────
export function predictSalary(userResults, careerId) {
  const career = careers.find(c => c.careerId === careerId);
  if (!career) return null;

  let matchScore = 0, maxScore = 0;
  career.requiredSkills.forEach(rs => {
    maxScore += 100;
    matchScore += userResults[rs.testId]?.percentage || 0;
  });

  const matchPct = maxScore > 0 ? matchScore / maxScore : 0;
  const range = career.salaryRange;
  const estimated = Math.round(range.min + (range.max - range.min) * matchPct);

  return {
    min: range.min,
    max: range.max,
    estimated,
    matchPct: Math.round(matchPct * 100),
    percentile: Math.round(matchPct * 85 + 10),
  };
}

// ─── Learning Priority ──────────────────────────────────────────────────────
export function getLearningPriority(userResults, topCareerIds) {
  const priorities = [];

  topCareerIds.forEach(careerId => {
    const career = careers.find(c => c.careerId === careerId);
    if (!career) return;

    career.requiredSkills.forEach(rs => {
      const current = userResults[rs.testId]?.percentage || 0;
      const gap = rs.minScore - current;
      if (gap > 0) {
        const existing = priorities.find(p => p.testId === rs.testId);
        const impact = Math.round(gap * 0.6 + (rs.minScore / 100) * 40);
        if (existing) {
          existing.impact = Math.max(existing.impact, impact);
          if (!existing.neededFor.includes(career.title)) existing.neededFor.push(career.title);
        } else {
          priorities.push({
            testId: rs.testId,
            skill: rs.skill,
            test: tests.find(t => t.testId === rs.testId),
            current,
            required: rs.minScore,
            gap,
            impact,
            neededFor: [career.title],
          });
        }
      }
    });
  });

  return priorities.sort((a, b) => b.impact - a.impact);
}
