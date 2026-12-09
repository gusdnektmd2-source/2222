import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link href="/" className="footer-brand">테스트연구소</Link>
          <p>재미로 시작해서, 나를 발견하다.</p>
        </div>
        <div className="footer-links">
          <Link href="/about">서비스 소개</Link>
          <Link href="/privacy">개인정보처리방침</Link>
          <a href="mailto:hello@example.com">문의하기</a>
        </div>
        <small>© {new Date().getFullYear()} 테스트연구소. All rights reserved.</small>
        <small>본 사이트의 테스트는 재미와 자기 성찰을 위한 콘텐츠이며 전문적인 진단이나 평가가 아닙니다.</small>
      </div>
    </footer>
  );
}
