const test = require("node:test");
const assert = require("node:assert/strict");
const { formatDate, escapeHtml } = require("./utils.js");

test("escapeHtml escapes &, <, >, ', \" ", () => {
  assert.equal(
    escapeHtml(`<script>alert('hi & "bye"')</script>`),
    "&lt;script&gt;alert(&#39;hi &amp; &quot;bye&quot;&#39;)&lt;/script&gt;"
  );
});

test("escapeHtml leaves plain text untouched", () => {
  assert.equal(escapeHtml("아침에 물 한 잔 마시기"), "아침에 물 한 잔 마시기");
});

test("formatDate formats a date in Korean month/day/weekday, uppercased", () => {
  // 2026-03-05 is a Thursday.
  const result = formatDate(new Date(2026, 2, 5));
  assert.equal(result, "3월 5일 (목)".toUpperCase());
});
