import Link from "next/link";
import type { Test } from "@/lib/tests";

export default function TestCard({ test }: { test: Test }) {
  return (
    <Link href={`/quiz/${test.slug}`} className={`test-card ${test.accent}`}>
      <div className="card-top">
        <span className="card-category">{test.category} 테스트</span>
        <span className="card-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="card-emoji" aria-hidden="true">{test.emoji}</div>
      <h3>{test.title}</h3>
      <p>{test.subtitle}</p>
      <div className="card-bottom">
        <span>⏱ {test.duration}</span>
        <span>테스트 시작하기 →</span>
      </div>
    </Link>
  );
}
