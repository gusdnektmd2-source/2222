import type { Metadata } from "next";
export const metadata: Metadata = { title: "개인정보처리방침" };
export default function PrivacyPage() {
  return <main className="text-page"><span className="eyebrow">PRIVACY</span><h1>개인정보처리방침</h1><p className="policy-warning">운영 시작 전 실제 운영자 정보, 수집 항목, 보유 기간, 문의처에 맞게 반드시 수정해야 하는 기본 초안입니다. 이 문서는 법률 검토를 대체하지 않습니다.</p><h2>1. 수집하는 정보</h2><p>현재 첫 버전은 회원가입 기능을 제공하지 않으며, 테스트 답변은 브라우저에서 계산하고 별도 서버에 저장하지 않습니다. 다만 호스팅·보안·방문 통계 및 광고 서비스를 연결하면 IP 주소, 쿠키, 접속 기록 등 정보가 처리될 수 있습니다.</p><h2>2. 쿠키 및 분석 도구</h2><p>Google Analytics 또는 광고 서비스를 연결하는 경우 해당 서비스의 쿠키 및 유사 기술이 사용될 수 있습니다. 실제 사용 여부와 목적, 거부 방법을 서비스 연결 시점에 구체적으로 기재해야 합니다.</p><h2>3. 제3자 제공 및 처리 위탁</h2><p>Vercel, Google 등 외부 서비스를 도입하는 경우 실제 처리 항목, 목적, 국가, 보유 기간 및 관련 정책을 확인해 반영해야 합니다.</p><h2>4. 문의</h2><p>개인정보 관련 문의: hello@example.com (실제 운영 이메일로 변경하세요.)</p><p>시행일: 실제 공개일 기재</p></main>;
}
