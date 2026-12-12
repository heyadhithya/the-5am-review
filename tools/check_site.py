"""Check the static release boundary and CSP before deployment."""
from html.parser import HTMLParser
import json
from pathlib import Path

site = Path(__file__).resolve().parents[1] / "docs"
allowed = {"index.html", "app.js", "style.css", "clock.png", "cover.png", "vercel.json"}
assert {path.name for path in site.iterdir()} == allowed, "Review changed deployment files"
config = json.loads((site / "vercel.json").read_text())
headers = {h["key"]: h["value"] for h in config["headers"][0]["headers"]}
policy = headers["Content-Security-Policy"]
for rule in ("default-src 'none'", "script-src 'self'", "connect-src 'none'",
             "frame-ancestors 'none'", "form-action 'none'", "base-uri 'none'"):
    assert rule in policy.split("; "), rule
assert headers["X-Content-Type-Options"] == "nosniff"
assert headers["Referrer-Policy"] == "no-referrer"


class CheckHTML(HTMLParser):
    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        assert not any(name.startswith("on") for name in values), tag
        assert tag not in ("base", "iframe", "form", "object", "embed", "style"), tag
        if tag == "script":
            assert values.get("src") == "app.js"
        if tag in ("img", "link"):
            assert values.get("src", values.get("href")) in allowed


parser = CheckHTML()
parser.feed((site / "index.html").read_text(encoding="utf-8"))
parser.close()
