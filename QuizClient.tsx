"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Test } from "@/lib/tests";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function QuizClient({ test }: { test: Test }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const score = useMemo(() => answers.reduce((sum, value) => sum + value, 0), [answers]);
  const outcome = useMemo(() => {
    if (!finished) return null;
    return [...test.outcomes].reverse().find((item) => score >= item.min) ?? test.outcomes[0];
  }, [finished, score, test.outcomes]);

  const choose = (value: number) => {
    const next = [...answers];
    next[step] = value;
    setAnswers(next);
    if (step + 1 < test.questions.length) setStep(step + 1);
    else setFinished(true);
  };

  const restart = () => {
    setStep(0);
    setAnswers([]);
    setFinished(false);
  };

  const share = async () => {
    const text = `${test.title} 결과: ${outcome?.emoji} ${outcome?.title} - 테스트연구소`;
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: test.title, text, url }); } catch { /* 사용자가 공유 창을 닫은 경우 */ }
    } else {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      alert("결과 링크를 복사했어요!");
    }
  };

  if (finished && outcome) {
    return (
      <main className="quiz-shell">
        <div className="result-card">
          <span className="eyebrow">TEST RESULT</span>
          <div className="result-emoji">{outcome.emoji}</div>
          <p className="result-kicker">당신의 결과는</p>
          <h1>{outcome.title}</h1>
          <p className="result-description">{outcome.description}</p>
          <div className="result-tip"><strong>작은 팁</strong><p>{outcome.tip}</p></div>
          <p className="result-score">나의 점수 <strong>{score}점</strong></p>
          <div className="result-actions">
            <button className="button button-primary" onClick={share}>결과 공유하기 ↗</button>
            <button className="button button-light" onClick={restart}>다시 테스트하기</button>
          </div>
          <Link href="/" className="text-link">다른 테스트 둘러보기 →</Link>
        </div>
        <AdPlaceholder />
        <p className="disclaimer">이 결과는 재미를 위한 콘텐츠이며 전문적인 진단이 아닙니다.</p>
      </main>
    );
  }

  const question = test.questions[step];
  const progress = ((step + 1) / test.questions.length) * 100;

  return (
    <main className="quiz-shell">
      <Link href="/" className="back-link">← 전체 테스트</Link>
      <section className="quiz-panel">
        <div className="quiz-meta">
          <span>{test.emoji} {test.title}</span>
          <span>{step + 1} / {test.questions.length}</span>
        </div>
        <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
        <span className="eyebrow">QUESTION {String(step + 1).padStart(2, "0")}</span>
        <h1 className="question-title">{question.text}</h1>
        <div className="choice-list">
          {question.choices.map((choice, index) => (
            <button className="choice-button" key={`${step}-${index}`} onClick={() => choose(choice.score)}>
              <span className="choice-number">{String.fromCharCode(65 + index)}</span>
              <span>{choice.text}</span>
              <span className="choice-chevron">›</span>
            </button>
          ))}
        </div>
        <div className="quiz-footer">
          <button className="back-question" onClick={() => { if (step > 0) setStep(step - 1); }} disabled={step === 0}>이전 질문</button>
          <span>천천히 생각하고 선택해 보세요.</span>
        </div>
      </section>
    </main>
  );
}
