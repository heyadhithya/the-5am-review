"""Render the exercises from the repository's small Markdown subset."""
from html import escape
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
REPO = "https://github.com/heyadhithya/the-5am-review"
# The answer index is zero-based. Keep the choices independent of model output.
LESSONS = {
    "01-deadline": ("Product design", "Whose today?", "At 8 AM in LA, who sees the label?", ["Both cities", "LA only", "Chennai only"], 1),
    "02-fix": ("Engineering", "Fix the filter", "At the exact cutoff, where is the label visible?", ["Neither city", "Both cities", "LA only"], 0),
    "03-language": ("UX writing", "Where is my complaint?", "Which state confirms that the office received it?", ["A and B", "B and C", "C only"], 2),
    "04-retry": ("Engineering", "One tap, two complaints?", "How many records should exist after request B?", ["One", "Two", "Three"], 1),
    "05-source": ("Research", "Read the fine print", "Is a college ID sufficient proof of residence?", ["Yes", "No", "Unclear"], 2),
    "06-review": ("Evaluation", "Blind review", "Who supplies independently checkable execution logs?", ["Neither", "A only", "B only"], 0),
}


def inline(value):
    value = re.sub(r'`([^`]+)`', r'<code>\1</code>', escape(value))
    for name in ("starter.py", "reference.py"):
        value = value.replace(f"[{name}](../lab/{name})", f'<a href="{REPO}/blob/main/lab/{name}">{name}</a>')
    return value


def answer_html(text):
    blocks = []
    for block in text.strip().split("\n\n"):
        if not block.startswith("|"):
            blocks.append("<p>" + inline(block) + "</p>")
            continue
        rows = []
        for index, line in enumerate(block.splitlines()):
            if index == 1:
                continue
            tag = "th" if index == 0 else "td"
            cells = "".join(f"<{tag}>{escape(cell.strip())}</{tag}>" for cell in line.strip("|").split("|"))
            rows.append(f"<tr>{cells}</tr>")
        blocks.append('<div class="scroll"><table>' + "".join(rows) + '</table></div>')
    return "".join(blocks)


def exercise(slug, index):
    category, title, question, choices, correct = LESSONS[slug]
    text = (ROOT / "prompts" / (slug + ".md")).read_text(encoding="utf-8")
    intro = text.split("\n\n")[2]
    prompt, retry = re.findall(r"```text\n(.+?)\n```", text, re.S)
    answer = text.split("</summary>")[1].split("</details>")[0]
    options = "".join(f'<button type="button" data-choice="{i}">{escape(label)}</button>' for i, label in enumerate(choices))
    return f"""<details class="lesson" id="{slug}" data-category="{category}">
<summary><span class="num">{index:02}</span><span><small>{category}</small>{escape(title)}</span></summary>
<div class="body">
<p>{inline(intro)}</p>
<section><div class="row"><h3>Try the prompt</h3><button class="copy">Copy prompt</button></div>
<pre>{escape(prompt)}</pre></section>
<fieldset data-correct="{correct}"><legend>{escape(question)}</legend>{options}<p role="status"></p></fieldset>
<details class="key"><summary>Check the answer</summary>{answer_html(answer)}</details>
<section><div class="row"><h3>Second round</h3><button class="copy">Copy follow-up</button></div>
<pre>{escape(retry)}</pre></section>
<div class="row"><a href="{REPO}/blob/main/prompts/{slug}.md">View on GitHub</a><button class="share">Copy link</button></div>
</div></details>"""


def main():
    lessons = "\n".join(exercise(slug, i) for i, slug in enumerate(LESSONS, 1))
    template = (ROOT / "tools/template.html").read_text(encoding="utf-8")
    (ROOT / "docs/index.html").write_text(template.replace("{{lessons}}", lessons), encoding="utf-8")


if __name__ == "__main__":
    main()
