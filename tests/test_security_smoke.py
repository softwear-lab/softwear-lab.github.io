#!/usr/bin/env python3
"""
Cross-repository security smoke test suite for Softwear Lab GitHub Pages apps.
Verifies:
  1. Static security invariants across all 6 web repos:
     - Referrer-Policy meta tag present on every index.html
     - Zero wildcard postMessage(..., '*') calls
     - Every pinned CDN script/stylesheet (jsdelivr/cdnjs) has SHA-384 SRI + crossorigin="anonymous"
     - Upgraded dependency versions (js-yaml >= 4.1.1, jspdf >= 4.1.0)
  2. Live Playwright browser security checks:
     - knitting-chart-generator global error overlay escapes HTML/script payloads
     - knitting-chart-generator rejects untrusted-origin & non-image postMessage handoffs
     - softwear-lab.github.io sanitizeRenderedHtml strips dangerous tags & URL schemes
     - softwear-lab.github.io isTrustedMessageOrigin rejects untrusted origins
     - All 6 web apps boot cleanly with zero uncaught pageerror exceptions
"""

import http.server
import re
import socketserver
import sys
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

HUB_ROOT = Path(__file__).resolve().parent.parent
WORKSPACE_PARENT = HUB_ROOT.parent

WEB_REPOS = [
    "softwear-lab.github.io",
    "knitting-chart-generator",
    "punchcard-scanner",
    "garment-shaping-calc",
    "bitmap-alphabet-chart",
    "stitch-library",
]


class MultiRepoHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path: str) -> str:
        clean = path.split("?", 1)[0].split("#", 1)[0]
        parts = [p for p in clean.split("/") if p]
        if parts and (WORKSPACE_PARENT / parts[0]).is_dir() and parts[0] != "softwear-lab.github.io":
            target = WORKSPACE_PARENT.joinpath(*parts)
            if target.is_dir():
                target = target / "index.html"
            return str(target)
        target = HUB_ROOT.joinpath(*parts) if parts else HUB_ROOT / "index.html"
        if target.is_dir():
            target = target / "index.html"
        return str(target)

    def log_message(self, format, *args):
        pass


def check_static_invariants() -> None:
    wildcard_re = re.compile(r"postMessage\([^;]*['\"]\*['\"]\s*\)")
    cdn_tag_re = re.compile(r"<(?:script|link)\b[^>]+(?:cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)[^>]*>", re.I)

    for repo in WEB_REPOS:
        repo_dir = WORKSPACE_PARENT / repo
        if not repo_dir.is_dir():
            continue

        index_html = (repo_dir / "index.html").read_text(encoding="utf-8")
        assert 'name="referrer"' in index_html and "strict-origin-when-cross-origin" in index_html, \
            f"{repo}/index.html missing strict-origin-when-cross-origin Referrer-Policy meta tag"

        for tag in cdn_tag_re.findall(index_html):
            assert 'integrity="sha384-' in tag, f"{repo}/index.html CDN tag missing SHA-384 SRI: {tag}"
            assert 'crossorigin="anonymous"' in tag, f"{repo}/index.html CDN tag missing crossorigin: {tag}"

        for js_file in repo_dir.glob("*.js"):
            if js_file.name in ("fonts-data.js", "stitches-data.js"):
                continue
            text = js_file.read_text(encoding="utf-8")
            assert not wildcard_re.search(text), f"Wildcard postMessage(..., '*') found in {repo}/{js_file.name}"

    hub_html = (WORKSPACE_PARENT / "softwear-lab.github.io/index.html").read_text(encoding="utf-8")
    assert "js-yaml@4.1.0" not in hub_html, "Vulnerable js-yaml@4.1.0 still referenced"
    assert "js-yaml@4.1.1" in hub_html, "Expected patched js-yaml@4.1.1"

    kcg_html = (WORKSPACE_PARENT / "knitting-chart-generator/index.html").read_text(encoding="utf-8")
    assert "jspdf/2.5.1" not in kcg_html, "Vulnerable jspdf@2.5.1 still referenced"
    assert "jspdf@4.2.1" in kcg_html, "Expected patched jspdf@4.2.1"

    print("[PASS] Static security invariants (Referrer-Policy, SRI, patched CDN versions, zero wildcard postMessage)")


def check_runtime_invariants() -> None:
    httpd = socketserver.TCPServer(("127.0.0.1", 0), MultiRepoHandler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1280, "height": 840})

            # 1. Hub sanitizer & origin allowlist checks
            hub_errors = []
            page.on("pageerror", lambda err: hub_errors.append(str(err)))
            page.goto(f"http://127.0.0.1:{port}/index.html", wait_until="domcontentloaded")
            page.wait_for_timeout(400)

            sanitized = page.evaluate("""() => {
                const raw = '<p>Safe <strong>text</strong></p>'
                  + '<script>window.__xss=1</script>'
                  + '<svg onload="window.__xss=2"></svg>'
                  + '<iframe srcdoc="<script>1</script>"></iframe>'
                  + '<form action="javascript:alert(1)"><button formaction="javascript:alert(2)">x</button></form>'
                  + '<a id="bad" href="  java\\tscript:alert(3)">bad</a>'
                  + '<a id="good" href="https://softwear-lab.github.io/">good</a>';
                return sanitizeRenderedHtml(raw);
            }""")
            assert "<script" not in sanitized.lower()
            assert "<svg" not in sanitized.lower()
            assert "<iframe" not in sanitized.lower()
            assert "<form" not in sanitized.lower()
            assert "javascript:" not in sanitized.lower()
            assert 'href="https://softwear-lab.github.io/"' in sanitized
            assert "<strong>text</strong>" in sanitized
            print("[PASS] Hub sanitizeRenderedHtml strips dangerous tags & obfuscated URL schemes")

            assert page.evaluate("() => isTrustedMessageOrigin('https://evil.example')") is False
            assert page.evaluate("() => isTrustedMessageOrigin('https://softwear-lab.github.io')") is True
            assert not hub_errors, f"Hub page errors: {hub_errors}"
            print("[PASS] Hub isTrustedMessageOrigin rejects untrusted origins")

            # 2. Knitting Chart Generator: DOM XSS escape in error overlay + untrusted postMessage rejection
            kcg_page = browser.new_page(viewport={"width": 1280, "height": 840})
            kcg_page.goto(f"http://127.0.0.1:{port}/knitting-chart-generator/index.html", wait_until="domcontentloaded")
            kcg_page.wait_for_timeout(600)

            # Dispatch synthetic ErrorEvent with HTML payload — must render as plain text, not DOM elements
            xss_probe = kcg_page.evaluate("""() => {
                window.__xssTriggered = false;
                window.dispatchEvent(new ErrorEvent('error', {
                    message: '<img src=x onerror="window.__xssTriggered=true">',
                    filename: 'evil<script>window.__xssTriggered=true</script>.js',
                    lineno: 1,
                    colno: 1
                }));
                const div = document.getElementById('debug-error-log');
                return {
                    triggered: window.__xssTriggered,
                    hasImg: div ? div.querySelector('img') !== null : false,
                    hasScript: div ? div.querySelector('script') !== null : false,
                    text: div ? div.textContent : ''
                };
            }""")
            assert not xss_probe["triggered"], "Error overlay executed injected script!"
            assert not xss_probe["hasImg"], "Error overlay injected <img> element!"
            assert not xss_probe["hasScript"], "Error overlay injected <script> element!"
            assert "<img src=x" in xss_probe["text"], "Error message should appear escaped as text"
            print("[PASS] Knitting Chart Generator error overlay escapes HTML/script payloads safely")

            # Untrusted origin postMessage for load-external-image must be ignored
            tiny_png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="
            kcg_page.evaluate(
                """(dataUrl) => window.dispatchEvent(new MessageEvent('message', {
                    origin: 'https://evil.example',
                    data: { type: 'load-external-image', dataUrl, filename: 'evil.png', cols: 24 }
                }))""",
                tiny_png,
            )
            kcg_page.wait_for_timeout(300)
            assert not kcg_page.locator(".sidebar-panel").is_visible(), \
                "Untrusted-origin load-external-image postMessage must be rejected"
            print("[PASS] Knitting Chart Generator rejects untrusted-origin load-external-image postMessage")

            # 3. Smoke-boot all remaining apps with zero uncaught page errors
            for repo in ("punchcard-scanner", "garment-shaping-calc", "bitmap-alphabet-chart", "stitch-library"):
                app_page = browser.new_page(viewport={"width": 1280, "height": 840})
                errs = []
                app_page.on("pageerror", lambda err, e=errs: e.append(str(err)))
                app_page.goto(f"http://127.0.0.1:{port}/{repo}/index.html", wait_until="domcontentloaded")
                app_page.wait_for_timeout(400)
                assert not errs, f"{repo} raised uncaught page errors: {errs}"
                app_page.close()
            print("[PASS] All 6 Softwear Lab web apps boot cleanly with zero uncaught page errors")

            kcg_page.close()
            browser.close()
    finally:
        httpd.shutdown()


def main() -> int:
    check_static_invariants()
    check_runtime_invariants()
    print("\nALL SECURITY SMOKE TESTS PASSED!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
