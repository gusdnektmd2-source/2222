import Link from "next/link";
import TestCard from "@/components/TestCard";
import AdPlaceholder from "@/components/AdPlaceholder";
import { tests } from "@/lib/tests";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-label"><span className="sparkle">✦</span> 오늘의 나를 발견하는 시간</span>
            <h1>재미로 시작해서,<br /><em>나를 발견하다.</em></h1>
            <p>심리부터 능력까지, 가볍게 즐기는 나만의 테스트.<br />친구와 함께하면 재미가 두 배!</p>
            <Link href="#tests" className="button button-primary hero-button">테스트 둘러보기 <span>↓</span></Link>
            <div className="hero-note"><span>✦</span> 짧고 간단하게 · 결과는 친구와 공유</div>
          </div>
          <div className="hero-art" aria-label="테스트를 상징하는 일러스트">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="floating-card floating-one">🧠<small>나의 성향</small></div>
            <div className="floating-card floating-two">💬<small>말의 감각</small></div>
            <div className="hero-center">🔎<span>TEST<br />LAB</span></div>
            <div className="floating-star star-one">✦</div>
            <div className="floating-star star-two">✧</div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div><strong>01</strong><span>간단한 질문</span></div>
        <div><strong>02</strong><span>재미있는 결과</span></div>
        <div><strong>03</strong><span>친구와 공유</span></div>
      </section>

      <section className="content-section" id="tests">
        <div className="section-heading">
          <div><span className="eyebrow">EXPLORE TESTS</span><h2>어떤 테스트를 해볼까요?</h2><p>지금 끌리는 테스트를 골라 시작해 보세요.</p></div>
          <span className="test-count">ALL TESTS <b>{tests.length}</b></span>
        </div>
        <div className="test-grid">
          {tests.map((test) => <TestCard key={test.slug} test={test} />)}
        </div>
        <AdPlaceholder />
      </section>

      <section className="share-banner">
        <div><span className="eyebrow">SHARE YOUR RESULT</span><h2>나만 알고 있기 아까운 결과,<br />친구와 함께 확인해 봐요.</h2><p>결과를 공유하고 서로의 유형을 비교해 보세요.</p></div>
        <div className="share-emoji">💌</div>
      </section>

      <section className="content-section bottom-section">
        <div className="section-heading"><div><span className="eyebrow">HOW IT WORKS</span><h2>테스트는 이렇게 즐겨요</h2></div></div>
        <div className="steps-grid">
          <div><span>01</span><b>테스트 선택</b><p>궁금한 주제의 테스트를 골라요.</p></div>
          <div><span>02</span><b>질문에 답하기</b><p>나에게 가장 가까운 답을 선택해요.</p></div>
          <div><span>03</span><b>결과 확인 & 공유</b><p>나의 결과를 확인하고 친구와 나눠요.</p></div>
        </div>
      </section>
    </main>
  );
}
