import data from './data/questions.json';

export type ReceiptTypeId = 'saver' | 'healer' | 'early' | 'builder';

/**
 * 점수 계산 및 동점 처리 규칙표
 * - 각 문항에서 고른 선택지의 type에 +1점 부여
 * - 8문항 완료 후 총점이 가장 높은 유형 반환
 * - 동점 시 우선순위: saver > builder > healer > early
 *   (모든 3^8 = 6,561가지 조합이 반드시 4개 유형 중 하나로 귀결됨)
 */
export const TIE_BREAK_ORDER: ReceiptTypeId[] = ['saver', 'builder', 'healer', 'early'];

export function calculateResult(answers: (number | null)[]): ReceiptTypeId {
  const scores: Record<ReceiptTypeId, number> = {
    saver: 0,
    healer: 0,
    early: 0,
    builder: 0,
  };

  data.questions.forEach((q, idx) => {
    const choiceIdx = answers[idx];
    if (choiceIdx !== null && choiceIdx !== undefined && q.options[choiceIdx]) {
      const t = q.options[choiceIdx].type as ReceiptTypeId;
      scores[t] += 1;
    }
  });

  let bestType: ReceiptTypeId = TIE_BREAK_ORDER[0];
  let bestScore = -1;

  for (const t of TIE_BREAK_ORDER) {
    if (scores[t] > bestScore) {
      bestScore = scores[t];
      bestType = t;
    }
  }

  return bestType;
}
