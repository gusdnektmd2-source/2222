import Link from "next/link";
export default function NotFound() {
  return <main className="not-found"><span>🔎</span><h1>테스트를 찾을 수 없어요.</h1><p>주소가 잘못되었거나 테스트가 이동되었을 수 있어요.</p><Link href="/" className="button button-primary">메인으로 돌아가기</Link></main>;
}
