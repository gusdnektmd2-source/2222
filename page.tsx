import type { Metadata } from "next";
export const metadata: Metadata = { title: "서비스 소개" };
export default function AboutPage() {
  return <main className="text-page"><span className="eyebrow">ABOUT US</span><h1>테스트연구소를 소개합니다.</h1><p>테스트연구소는 일상에서 가볍게 즐길 수 있는 심리·능력·재미 테스트를 제공하는 콘텐츠 플랫폼입니다.</p><h2>콘텐츠 이용 안내</h2><p>사이트의 테스트와 결과는 오락 및 자기 성찰을 위한 콘텐츠입니다. 전문적인 심리검사, 의학적 진단 또는 능력 평가를 대체하지 않습니다.</p><h2>문의</h2><p>서비스 관련 문의: hello@example.com (출시 전 실제 운영 이메일로 변경하세요.)</p></main>;
}
