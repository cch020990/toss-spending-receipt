import { useEffect, useState } from 'react';
import data from './data/questions.json';
import { calculateResult, ReceiptTypeId } from './scoring';

const STORAGE_KEY = 'toss_receipt_state_v1';

interface SavedState {
  step: number;
  answers: (number | null)[];
  finished: boolean;
}

function loadInitialState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SavedState;
      if (
        Array.isArray(parsed.answers) &&
        parsed.answers.length === data.questions.length &&
        typeof parsed.step === 'number'
      ) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    step: 0,
    answers: new Array(data.questions.length).fill(null),
    finished: false,
  };
}

export default function App() {
  const [state, setState] = useState<SavedState>(loadInitialState);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [copyToast, setCopyToast] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const totalQuestions = data.questions.length;
  const currentQuestion = data.questions[state.step];
  const progressPercent = state.finished
    ? 100
    : Math.round(((state.step + 1) / totalQuestions) * 100);

  const handleSelectOption = (optIdx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optIdx);

    setTimeout(() => {
      const nextAnswers = [...state.answers];
      nextAnswers[state.step] = optIdx;

      if (state.step + 1 < totalQuestions) {
        setState({
          step: state.step + 1,
          answers: nextAnswers,
          finished: false,
        });
      } else {
        setState({
          step: state.step,
          answers: nextAnswers,
          finished: true,
        });
      }
      setSelectedIdx(null);
    }, 130);
  };

  const handlePrev = () => {
    if (state.step > 0 && !state.finished) {
      setState((prev) => ({
        ...prev,
        step: prev.step - 1,
      }));
    }
  };

  const handleRestart = () => {
    const fresh: SavedState = {
      step: 0,
      answers: new Array(totalQuestions).fill(null),
      finished: false,
    };
    setState(fresh);
    setCopyToast('');
  };

  const resultId: ReceiptTypeId = calculateResult(state.answers);
  const result = data.types[resultId];

  const handleCopyResult = async () => {
    const text = [
      `[내 소비 성향 영수증] ${result.emoji} ${result.name}`,
      `"${result.tagline}"`,
      '',
      `잘 맞는 것:`,
      ...result.bestWith.map((item) => `• ${item}`),
      '',
      `조심할 것:`,
      ...result.caution.map((item) => `• ${item}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopyToast('결과를 복사했어요.');
      setTimeout(() => setCopyToast(''), 2000);
    } catch {
      setCopyToast('복사를 지원하지 않는 환경이에요.');
      setTimeout(() => setCopyToast(''), 2000);
    }
  };

  const bgClass = state.finished
    ? 'app-bg app-bg-result'
    : state.step % 2 === 0
      ? 'app-bg app-bg-even'
      : 'app-bg app-bg-odd';

  return (
    <div className={bgClass}>
      <main className="container">
        {!state.finished ? (
          <section className="question-screen">
            <div className="progress-row">
              <div className="progress-left">
                {state.step > 0 ? (
                  <button
                    type="button"
                    className="back-text-btn"
                    onClick={handlePrev}
                  >
                    ← 이전
                  </button>
                ) : (
                  <span className="app-label">내 소비 성향 영수증</span>
                )}
              </div>
              <span className="progress-count">
                {state.step + 1} / {totalQuestions}
              </span>
            </div>

            <div className="progress-track" aria-hidden="true">
              <div
                className="progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="card question-card">
              <h1 className="question-title">{currentQuestion.question}</h1>
            </div>

            <div className="options-list">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected =
                  selectedIdx === idx || state.answers[state.step] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`option-btn ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => handleSelectOption(idx)}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          <section className="result-screen">
            <div className="card receipt-card">
              <div className="receipt-header">
                <span className="receipt-badge">성향 체크 영수증</span>
                <div className="receipt-emoji">{result.emoji}</div>
                <h1 className="result-title">{result.name}</h1>
                <p className="result-tagline">{result.tagline}</p>
              </div>

              <div className="receipt-divider" />

              <div className="receipt-lines">
                {result.receiptItems.map((item, i) => (
                  <div key={i} className="receipt-line">
                    <span className="line-name">{item.name}</span>
                    <span className="line-amount">{item.amount}</span>
                  </div>
                ))}
              </div>

              <div className="receipt-divider" />

              <p className="result-summary">{result.summary}</p>
            </div>

            <div className="card detail-card">
              <h2 className="section-heading">잘 맞는 것 3가지</h2>
              <ul className="detail-list">
                {result.bestWith.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="card detail-card">
              <h2 className="section-heading">조심할 것 2가지</h2>
              <ul className="detail-list caution-list">
                {result.caution.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="action-group">
              <button
                type="button"
                className="primary-btn"
                onClick={handleCopyResult}
              >
                결과 복사하기
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={handleRestart}
              >
                다시 하기
              </button>
            </div>

            {copyToast && (
              <div className="toast-msg" role="status">
                {copyToast}
              </div>
            )}
          </section>
        )}

        <footer className="disclaimer">이 결과는 재미로 보는 참고용입니다.</footer>
        <div id="ad-slot" className="ad-slot" aria-label="광고 영역" />
      </main>
    </div>
  );
}
