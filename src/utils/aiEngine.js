// Pure JavaScript mirror of /python_engine/learning_engine.py
// Handles deterministic quiz scoring, misunderstanding detection, and adaptive re-teaching rules.

export function scoreQuizAttempt(questions, selectedAnswers, mode = 'initial') {
  let correctCount = 0;
  const conceptStats = {};
  const detailedAnswers = questions.map((q, idx) => {
    const selectedIndex = selectedAnswers[q.id] ?? null;
    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) correctCount += 1;

    if (!conceptStats[q.conceptId]) {
      conceptStats[q.conceptId] = {
        conceptId: q.conceptId,
        name: q.conceptName,
        total: 0,
        correct: 0,
        misconceptions: [],
      };
    }
    conceptStats[q.conceptId].total += 1;
    if (isCorrect) {
      conceptStats[q.conceptId].correct += 1;
    } else if (q.misconceptionHint) {
      conceptStats[q.conceptId].misconceptions.push(q.misconceptionHint);
    }

    return {
      questionId: q.id,
      order: idx + 1,
      conceptId: q.conceptId,
      conceptName: q.conceptName,
      prompt: q.prompt,
      code: q.code || null,
      options: q.options,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation,
      misconceptionHint: q.misconceptionHint || '',
    };
  });

  const totalCount = questions.length;
  const scorePercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const passed = scorePercent >= (mode === 'verification' ? 80 : 70);

  const concepts = Object.values(conceptStats).map((entry) => {
    const accuracy = Math.round((entry.correct / entry.total) * 100);
    let status = 'mastered';
    if (accuracy < 40) status = 'misunderstood';
    else if (accuracy < 70) status = 'weak';
    else if (accuracy < 90) status = 'developing';

    return {
      conceptId: entry.conceptId,
      name: entry.name,
      accuracy,
      status,
      misconception:
        entry.misconceptions.length > 0
          ? entry.misconceptions[0]
          : 'No misconception detected — concept applied accurately.',
    };
  });

  const weakConcepts = concepts
    .filter((c) => c.status === 'misunderstood' || c.status === 'weak')
    .map((c) => c.conceptId);

  return {
    scorePercent,
    correctCount,
    totalCount,
    passed,
    answers: detailedAnswers,
    concepts,
    weakConcepts,
  };
}

export function buildDiagnosisFromResult(topic, result) {
  if (!result) return null;
  const concepts = result.concepts && result.concepts.length > 0
    ? result.concepts
    : (topic?.subConcepts || []).map((sc) => ({
        conceptId: sc.id,
        name: sc.name,
        accuracy: result.scorePercent,
        status: result.scorePercent >= 80 ? 'mastered' : result.scorePercent >= 60 ? 'developing' : 'weak',
        misconception:
          result.scorePercent >= 80
            ? 'Demonstrated solid understanding during assessment.'
            : 'Review the worked example and trace edge cases carefully.',
      }));

  const misunderstoodCount = concepts.filter((c) => c.status === 'misunderstood').length;
  const weakCount = concepts.filter((c) => c.status === 'weak').length;

  let overallStatus = 'strong';
  let summary = 'All tested sub-concepts show consistent mastery. You are ready for advanced challenges.';

  if (misunderstoodCount > 0 || result.scorePercent < 60) {
    overallStatus = 'needs_reteach';
    summary = `Detected ${misunderstoodCount + weakCount} concept gap(s) from your ${result.scorePercent}% attempt. Adaptive re-teaching is recommended before taking the verification quiz.`;
  } else if (weakCount > 0 || result.scorePercent < 80) {
    overallStatus = 'review_recommended';
    summary = `You scored ${result.scorePercent}% with ${weakCount} developing area(s). A focused review will help lock in full mastery.`;
  }

  return {
    topicId: topic.id,
    analyzedAt: new Date().toISOString(),
    sourceScore: result.scorePercent,
    sourceResultId: result.id,
    overallStatus,
    summary,
    concepts,
  };
}

export function getAdaptiveReteachPlan(topic, diagnosis) {
  if (!topic) return [];
  const modules = topic.reteachModules || {};
  const flagged = (diagnosis?.concepts || []).filter(
    (c) => c.status === 'misunderstood' || c.status === 'weak' || c.status === 'developing'
  );

  const ordered = flagged.length > 0
    ? flagged.sort((a, b) => a.accuracy - b.accuracy)
    : (topic.subConcepts || []).map((sc) => ({ conceptId: sc.id, name: sc.name, accuracy: 55, status: 'review' }));

  return ordered
    .map((item) => {
      const mod = modules[item.conceptId];
      if (!mod) return null;
      return {
        conceptId: item.conceptId,
        accuracy: item.accuracy,
        status: item.status,
        ...mod,
      };
    })
    .filter(Boolean);
}
