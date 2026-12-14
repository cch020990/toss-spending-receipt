import json

with open("work/toss-receipt-app/src/data/questions.json", "r", encoding="utf-8") as f:
    data = json.load(f)

types = list(data["types"].keys())
questions = data["questions"]
counts = [len(q["options"]) for q in questions]

TIE_BREAK_ORDER = ["saver", "builder", "healer", "early"]

def calculate_result(answers):
    scores = {t: 0 for t in TIE_BREAK_ORDER}
    for idx, choice_idx in enumerate(answers):
        t = questions[idx]["options"][choice_idx]["type"]
        scores[t] += 1
    
    best_type = TIE_BREAK_ORDER[0]
    best_score = -1
    for t in TIE_BREAK_ORDER:
        if scores[t] > best_score:
            best_score = scores[t]
            best_type = t
    return best_type

# 3^8 = 6,561 전수 검증
type_counts = {t: 0 for t in TIE_BREAK_ORDER}
total = 0

def walk(depth, current):
    global total
    if depth == len(counts):
        res = calculate_result(current)
        assert res in types, f"Invalid type: {res}"
        type_counts[res] += 1
        total += 1
        return
    for i in range(counts[depth]):
        current[depth] = i
        walk(depth + 1, current)

walk(0, [0] * len(counts))

print(f"Total combinations tested: {total}")
for t, cnt in type_counts.items():
    pct = (cnt / total) * 100
    print(f" - {data['types'][t]['name']} ({t}): {cnt}건 ({pct:.1f}%)")

assert total == 6561, f"Expected 6561, got {total}"
assert all(cnt > 0 for cnt in type_counts.values()), "All types must be reachable"
print("SUCCESS: All combinations successfully mapped to 4 receipt types with 0 errors!")
