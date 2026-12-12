[![The 5 AM Review — six prompts, six ways to check the answer](docs/cover.png)](https://the-5am-review.vercel.app/)

# The 5 AM Review

[**Open the interactive library →**](https://the-5am-review.vercel.app/) · [PDF guide](The-5AM-Review.pdf) · [Python lab](#run-the-lab) · [Adapt a prompt](#bring-your-own-problem)

Search by topic, copy a prompt into your preferred AI chat and test your answer before opening the explanation. The [prompt builder](https://the-5am-review.vercel.app/#builder) works locally in your browser. Only solved exercise IDs are saved in local storage. Use **Reset progress** to clear them. Prompt drafts disappear on reload. Copying a prompt puts it on your device clipboard.

At 4:56 AM I posted about building with GPT-6.3 Astra. A reader asked, “Who reviews what ships at 5 AM?”

Here’s where I’d start. Pick a decision you can check independently. Write down what you expect. Then give the model a chance to surprise you.

## Try this in 60 seconds

Copy this into a fresh chat. No files, subscription-specific features or coding tools needed for this exercise.

```text
Two students open a hackathon listing at the same instant.
It is 8 AM in Los Angeles and 9:30 PM in Chennai on 10 January 2027.
Registration closes exactly 12 hours later.
Show “Closing today” only while registration is open and the deadline
falls on the student's local date.

Who sees the label now? Who sees it 11 hours later?
Show the current date and deadline in each city before answering.
```

<details>
<summary><strong>Reveal the answer</strong></summary>

At first, only Los Angeles. Its deadline is 8 PM that evening. Chennai’s deadline is 9:30 AM tomorrow.

Eleven hours later, both. It’s 7 PM on 10 January in LA and 8:30 AM on 11 January in Chennai. Each student has an hour left. A rolling 24-hour filter fails the first check.

</details>

## Pick the problem you have today

| If you’re trying to… | Open this prompt | What you’ll check |
|---|---|---|
| Turn a vague feature into a rule | [01 · Whose today?](prompts/01-deadline.md) | Six decisions across two cities |
| Let a coding agent work independently | [02 · Fix the filter](prompts/02-fix.md) | A small diff and repeatable tests |
| Explain a technical state to a real person | [03 · Tamil status messages](prompts/03-language.md) | What the reader believes happened |
| Prevent duplicate submissions | [04 · Lost receipt](prompts/04-retry.md) | Record IDs after a retry |
| Check a claim against a source | [05 · Read the fine print](prompts/05-source.md) | Evidence for each claim |
| Compare Astra, Claude or two versions of a prompt | [06 · Blind review](prompts/06-review.md) | A reproducible choice, including a tie |

The scenarios draw on Hackfinch, Grama Arivu and PennPathai. The examples use invented data. They illustrate design decisions and make no claims about production behaviour or model rankings. Each code block has a copy button on GitHub. Keep the answer key out of the first chat.

## Run the lab

Use Python 3.10+ with the system time zone database. Clone the repository and run the following commands.

```sh
git clone https://github.com/heyadhithya/the-5am-review.git
cd the-5am-review
python3 lab/check.py
python3 lab/check.py --demo
```

The first run checks a reference implementation. The demo shows where a plausible shortcut fails. If your system lacks local time zone data, install the Python **tzdata** package in your environment. On Windows, use **py** in place of **python3**.

For a hands-on challenge, give a coding assistant [the starter](lab/starter.py) and [prompt 02](prompts/02-fix.md). Keep the reference implementation out of its context. Read the proposed code before running it locally. The lab uses synthetic dates and needs no API key.

## Bring your own problem

```text
Help [person] make [decision] while [constraint].
Use [source, files or sample input]. Ask before [action].
When [ordinary case], I expect [result].
When [easy-to-miss case], I expect [different result].
Check both against [evidence]. Show expected and observed results.
Label anything you could not check. Stop before [boundary].
```

**For founders:** replace a prediction with a small experiment. For example, “Students say they miss deadlines. Give me two competing explanations, one interview question that separates them, and one result that would make you drop the reminder feature.”

**For students:** attempt the exercise first. Ask for one counterexample to your solution, then explain the fix in your own words.

## Run the library locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open [localhost:8000](http://localhost:8000). You can also open `docs/index.html` directly.

To edit a lesson, change its Markdown in `prompts/`. Keep both text blocks and the answer disclosure. Update the matching question in `tools/build.py` when the expected answer changes. Run `python3 tools/build.py` and commit the regenerated `docs/index.html`. Run `node --check docs/app.js` and `python3 lab/check.py` to verify the scripts.

## Deployment

Vercel serves the static files in `docs/` from the main branch. The production header policy lives in `docs/vercel.json`. Run `python3 tools/check_site.py` to validate the deployment file list and security policy. GitHub Pages continues to serve the same exercises at the original link.

## Share a case

[Open an issue](https://github.com/heyadhithya/the-5am-review/issues/new) with a minimal fictional input, your expected answer, the observed answer and how you checked it. Remove private details, tokens and client data. A useful contribution is a case where a reasonable-looking answer fails.

## Reading behind the exercises

The longer coding exercise uses [OpenAI’s guidance on goals](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex) and [persistent reasoning](https://developers.openai.com/api/docs/guides/persistent-reasoning). The comparison exercise draws on [evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices). These prompts work as ordinary instructions. Pasting a prompt does not activate a model setting.

Independent field guide by [Adithya S](https://adhithya.com).
