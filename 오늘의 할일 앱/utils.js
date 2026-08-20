// 순수 유틸 함수 모음 (DOM에 의존하지 않아 테스트가 가능합니다)

function formatDate(date) {
  return new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" }).format(date).toUpperCase();
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;" }[character]));
}

// 브라우저(<script> 전역)와 Node.js(테스트) 양쪽에서 사용할 수 있도록 내보냅니다.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { formatDate, escapeHtml };
}
