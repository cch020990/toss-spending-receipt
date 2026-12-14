import { describe, it, expect } from 'vitest';
import data from './data/questions.json';
import { calculateResult, ReceiptTypeId } from './scoring';

const VALID_TYPES: ReceiptTypeId[] = ['saver', 'healer', 'early', 'builder'];

describe('calculateResult', () => {
  it('8문항 전 조합(3^8 = 6,561가지)이 반드시 4개 유형 중 하나로 떨어진다', () => {
    const counts = data.questions.map((q) => q.options.length);
    let total = 0;

    function walk(depth: number, current: number[]) {
      if (depth === counts.length) {
        const res = calculateResult(current);
        expect(VALID_TYPES).toContain(res);
        total += 1;
        return;
      }
      for (let i = 0; i < counts[depth]; i++) {
        current[depth] = i;
        walk(depth + 1, current);
      }
    }

    walk(0, new Array(counts.length).fill(0));
    expect(total).toBe(6561);
  });

  it('미응답이나 빈 배열에서도 기본 유효 유형을 반환한다', () => {
    expect(VALID_TYPES).toContain(calculateResult([]));
    expect(VALID_TYPES).toContain(calculateResult(new Array(8).fill(null)));
  });
});
