export default function AdPlaceholder() {
  // 애드센스 승인 전에는 광고를 임의로 삽입하지 않습니다.
  // 승인 후 공식 광고 코드를 정책에 맞게 이 컴포넌트에 연결하세요.
  return (
    <div className="ad-placeholder" aria-label="광고 영역">
      <span>광고 영역</span>
      <small>광고 승인 후 표시됩니다</small>
    </div>
  );
}
