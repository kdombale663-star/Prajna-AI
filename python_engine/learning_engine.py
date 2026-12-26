"""
Prajna AI — Python Adaptive Learning & Misunderstanding Detection Engine
Deterministic scoring, misconception classification, and re-teaching selection.
Mirrored in the live browser frontend by /src/utils/aiEngine.js.
"""

from typing import Dict, List


def classify_mastery(accuracy: int) -> str:
    if accuracy < 40:
        return "misunderstood"
    if accuracy < 70:
        return "weak"
    if accuracy < 90:
        return "developing"
    return "mastered"


def evaluate_quiz(questions: List[Dict], selected_answers: Dict[str, int], mode: str = "initial") -> Dict:
    correct_count = 0
    concept_stats: Dict[str, Dict] = {}

    for q in questions:
        qid = q["id"]
        cid = q["conceptId"]
        is_correct = selected_answers.get(qid) == q["correctIndex"]
        if is_correct:
            correct_count += 1

        bucket = concept_stats.setdefault(
            cid,
            {"conceptId": cid, "name": q["conceptName"], "correct": 0, "total": 0, "misconceptions": []},
        )
        bucket["total"] += 1
        if is_correct:
            bucket["correct"] += 1
        elif q.get("misconceptionHint"):
            bucket["misconceptions"].append(q["misconceptionHint"])

    total = len(questions)
    score_percent = round((correct_count / total) * 100) if total else 0
    threshold = 80 if mode == "verification" else 70

    concepts = []
    for entry in concept_stats.values():
        accuracy = round((entry["correct"] / entry["total"]) * 100)
        concepts.append(
            {
                "conceptId": entry["conceptId"],
                "name": entry["name"],
                "accuracy": accuracy,
                "status": classify_mastery(accuracy),
                "misconception": (
                    entry["misconceptions"][0]
                    if entry["misconceptions"]
                    else "No misconception detected — concept applied accurately."
                ),
            }
        )

    weak_concepts = [c["conceptId"] for c in concepts if c["status"] in ("misunderstood", "weak")]

    return {
        "scorePercent": score_percent,
        "correctCount": correct_count,
        "totalCount": total,
        "passed": score_percent >= threshold,
        "concepts": concepts,
        "weakConcepts": weak_concepts,
    }


def select_reteach_order(concepts: List[Dict]) -> List[Dict]:
    flagged = [c for c in concepts if c["status"] in ("misunderstood", "weak", "developing")]
    return sorted(flagged, key=lambda c: c["accuracy"])


if __name__ == "__main__":
    sample_questions = [
        {
            "id": "q1",
            "conceptId": "range-bounds",
            "conceptName": "range() Stop Bounds",
            "correctIndex": 1,
            "misconceptionHint": "Treating stop argument as inclusive.",
        },
        {
            "id": "q2",
            "conceptId": "for-iteration",
            "conceptName": "For-Loop Iteration",
            "correctIndex": 0,
            "misconceptionHint": "Unnecessary manual indexing.",
        },
    ]
    report = evaluate_quiz(sample_questions, {"q1": 0, "q2": 0})
    print("Evaluation:", report)
    print("Re-teach Order:", select_reteach_order(report["concepts"]))
