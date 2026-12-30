#!/usr/bin/env python3
"""
End-to-end Playwright smoke & integration suite for the Softwear Lab Studio Hub
(softwear-lab.github.io) with live sibling tool iframes.

Serves /home/antigravity/softwear-lab/ on a local HTTP port and routes
softwear-lab.github.io/index.html + sibling tool directories so cross-iframe
postMessage sync (theme, EN/PL language, and Punchcard Scanner -> Knitting Chart
Generator handoff) runs end-to-end without hitting the network.
"""

import http.server
import socketserver
import sys
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

HUB_ROOT = Path(__file__).resolve().parent.parent
WORKSPACE_PARENT = HUB_ROOT.parent


class MultiRepoHandler(http.server.SimpleHTTPRequestHandler):
    """Serves softwear-lab.github.io at / and sibling repos at /<repo-name>/."""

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


def run_suite() -> int:
    httpd = socketserver.TCPServer(("127.0.0.1", 0), MultiRepoHandler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()

    failures = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1440, "height": 900})
            page_errors = []
            page.on("pageerror", lambda err: page_errors.append(str(err)))

            # Route GitHub Pages iframe URLs to our local sibling server so we test real local builds
            def route_local_tools(route):
                url = route.request.url
                prefix = "https://softwear-lab.github.io/"
                if url.startswith(prefix):
                    local_url = f"http://127.0.0.1:{port}/" + url[len(prefix):]
                    route.continue_(url=local_url)
                else:
                    route.continue_()

            page.route("https://softwear-lab.github.io/**", route_local_tools)

            page.goto(f"http://127.0.0.1:{port}/index.html", wait_until="networkidle")
            page.wait_for_timeout(500)

            # 1. Default landing view is the Blog 5-tool guide (bilingual EN/PL with 5 screenshots), plus top nav controls
            assert page.is_visible("#tool-switcher-btn"), "Active Tool dropdown button should be visible"
            assert page.is_visible("#lang-toggle-btn"), "Hub EN/PL language toggle should be visible"
            assert page.locator("#view-blog").evaluate("el => el.classList.contains('active')"), "Blog view should be active by default"
            assert page.locator("#nav-item-blog").evaluate("el => el.classList.contains('active')"), "Blog nav tab should be active by default"
            assert "All 5 Studio Tools" in page.locator(".article-title").inner_text()
            imgs = page.evaluate("() => Array.from(document.querySelectorAll('.article-content img')).map(i => i.complete && i.naturalWidth > 0)")
            assert len(imgs) == 5 and all(imgs), f"All 5 blog use-case screenshots should load cleanly: {imgs}"
            print("[PASS] Hub defaults to the 5-tool Blog guide with all 5 screenshots loaded")

            # 1b. Launch Shaping Calculator from in-article link & verify default Sock mode
            page.locator(".article-content a[href='#shaping']").click()
            page.wait_for_timeout(600)
            assert page.locator("#view-studio").evaluate("el => el.classList.contains('active')"), "Clicking #shaping should switch to Studio view"
            assert page.is_visible("#active-tool-standalone"), "Standalone open button should be visible in Studio view"
            assert "Shaping Calculator" in page.inner_text("#active-tool-name")
            assert page.locator("#iframe-shaping").evaluate("el => el.classList.contains('active')")
            shaping_frame = page.frame_locator("#iframe-shaping")
            assert shaping_frame.locator("#svg-stage svg").is_visible(), "Default Shaping Calculator SVG should render"
            assert shaping_frame.locator(".mode-tab[data-mode='sock']").evaluate("el => el.classList.contains('active')"), "Sock tab should be active by default"
            assert shaping_frame.locator("#panel-sock").is_visible(), "Sock panel should be visible by default"
            print("[PASS] Blog link launches Shaping Calculator (Sock mode) inside Studio")

            # 2. Switch tool via dropdown to Punchcard Scanner
            page.click("#tool-switcher-btn")
            page.wait_for_timeout(150)
            assert not page.locator("#tool-switcher-menu").evaluate("el => el.classList.contains('hidden')"), "Tool dropdown menu should open"
            page.click(".tool-menu-item[data-tool='punchcard']")
            page.wait_for_timeout(600)
            assert "Punchcard Scanner" in page.inner_text("#active-tool-name")
            assert page.locator("#iframe-punchcard").evaluate("el => el.classList.contains('active')")
            print("[PASS] Active Tool dropdown switches to Punchcard Scanner")

            # 3. Hub EN/PL toggle syncs into BOTH loaded iframes (Punchcard Scanner + Shaping Calculator) and Blog post
            page.click("#lang-toggle-btn")
            page.wait_for_timeout(300)
            assert page.inner_text("#lang-toggle-label").strip() == "PL"
            scanner_frame = page.frame_locator("#iframe-punchcard")
            assert "karta" in scanner_frame.locator(".empty-pattern-pill[data-type='punchcard']").inner_text().lower()
            assert "kopiuj" in shaping_frame.locator("#btn-copy-schedule").inner_text().lower()
            assert "krótki przewodnik" in (page.locator(".article-title").text_content() or "")
            knitting_frame = page.frame_locator("#iframe-knitting")
            print("[PASS] Hub EN/PL toggle synced Polish live into both loaded tool iframes & Blog")

            # Switch back to EN
            page.click("#lang-toggle-btn")
            page.wait_for_timeout(250)
            assert page.inner_text("#lang-toggle-label").strip() == "EN"

            # 4. Hub Theme toggle syncs into iframe
            init_theme = page.evaluate("() => document.documentElement.getAttribute('data-theme')")
            page.click("#theme-toggle-btn")
            page.wait_for_timeout(250)
            new_theme = page.evaluate("() => document.documentElement.getAttribute('data-theme')")
            assert new_theme != init_theme
            iframe_theme = page.locator("#iframe-punchcard").evaluate("el => el.contentDocument.documentElement.getAttribute('data-theme')")
            assert iframe_theme == new_theme, f"Iframe theme {iframe_theme} != Hub theme {new_theme}"
            print(f"[PASS] Hub theme toggle synced into iframe ({init_theme} -> {new_theme})")

            # 5. End-to-End Cross-Tool Handoff: Punchcard Scanner -> "Open in Chart Generator ->"
            scanner_frame.locator("#btn-try-sample").click()
            page.wait_for_timeout(800)
            assert scanner_frame.locator("#btn-send-to-chartgen").is_visible(), "Handoff button should appear in embedded Punchcard Scanner"
            scanner_frame.locator("#btn-send-to-chartgen").click()
            knitting_frame.locator(".sidebar-panel").wait_for(state="visible", timeout=5000)

            assert page.locator("#iframe-knitting").evaluate("el => el.classList.contains('active')"), "Hub should switch to Knitting Chart Generator on handoff"
            assert knitting_frame.locator(".sidebar-panel").is_visible(), "Chart Generator sidebar should reveal after receiving handoff image"
            assert knitting_frame.locator("#chart-width-val").input_value() == "24", f"Expected width=24 from 24x40 punchcard handoff, got {knitting_frame.locator('#chart-width-val').input_value()}"
            print("[PASS] End-to-End Punchcard Scanner -> Knitting Chart Generator handoff (24x40)")

            # 6. Switch to Alphabet Typesetter via dropdown, verify EN/PL sync & handoff to Chart Generator
            page.click("#tool-switcher-btn")
            page.wait_for_timeout(120)
            assert page.locator(".tool-menu-item").count() == 5, f"Expected 5 tools in Hub dropdown, got {page.locator('.tool-menu-item').count()}"
            page.click(".tool-menu-item[data-tool='alphabet']")
            page.wait_for_timeout(600)
            assert "Alphabet Typesetter" in page.inner_text("#active-tool-name")
            alphabet_frame = page.frame_locator("#iframe-alphabet")
            assert alphabet_frame.locator("#chart-canvas").is_visible()
            alphabet_frame.locator("#btn-send-to-chartgen").click()
            page.wait_for_timeout(700)
            assert page.locator("#iframe-knitting").evaluate("el => el.classList.contains('active')"), "Alphabet handoff should switch to Chart Generator"
            assert knitting_frame.locator("#chart-width-val").input_value() == "58", f"Expected width=58 from Alphabet handoff, got {knitting_frame.locator('#chart-width-val').input_value()}"
            print("[PASS] Alphabet Typesetter loaded in Hub & handed off 58x25 chart to Chart Generator")

            # 7. Switch to Garment Shaping Calculator via dropdown & verify live EN/PL sync
            page.click("#tool-switcher-btn")
            page.wait_for_timeout(120)
            page.click(".tool-menu-item[data-tool='shaping']")
            page.wait_for_timeout(600)
            assert "Shaping Calculator" in page.inner_text("#active-tool-name")
            shaping_frame = page.frame_locator("#iframe-shaping")
            assert shaping_frame.locator("#svg-stage svg").is_visible()
            page.click("#lang-toggle-btn")
            page.wait_for_timeout(250)
            assert "Kopiuj" in shaping_frame.locator("#btn-copy-schedule").inner_text()
            page.click("#lang-toggle-btn")
            page.wait_for_timeout(200)
            print("[PASS] Garment Shaping Calculator loaded in Hub & synced EN/PL live")

            if page_errors:
                failures.append(f"Uncaught page errors: {page_errors}")

            browser.close()
    finally:
        httpd.shutdown()

    if failures:
        print("\nFAILURES:")
        for f in failures:
            print("  -", f)
        return 1
    print("\nALL HUB INTEGRATION TESTS PASSED!")
    return 0


if __name__ == "__main__":
    sys.exit(run_suite())
