import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="테스트연구소 홈">
          <span className="brand-mark">T</span>
          <span>테스트연구소</span>
        </Link>
        <nav aria-label="주 메뉴">
          <Link href="/#tests">테스트하기</Link>
          <Link href="/about">소개</Link>
        </nav>
      </div>
    </header>
  );
}
