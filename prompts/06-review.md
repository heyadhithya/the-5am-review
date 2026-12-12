[The 5 AM Review](../README.md) / Blind review

# Blind review

Model comparison · Any chat. Start with the two fictional responses below. To compare actual models, give both the same task, tools and time, then replace A and B with anonymized outputs and logs.

## Copy into a fresh conversation

```text
A listing closes at 8 PM LA time on 10 January 2027. It should
appear only before closing and on the local date of the deadline.

A shows it when 0 < hours remaining <= 24. A reports passing
checks one hour before closing and exactly at the cutoff.
B compares the visitor’s local date with the local deadline date
and checks that now is strictly before the deadline. B has no logs.

Score each solution on local date, exact cutoff and execution
evidence. For each row, label pass, fail or unknown and cite
the basis. Distinguish reported tests from observed output.
Recommend the next test. Allow a tie if evidence is incomplete.
```

<details>
<summary><strong>Check the answer</strong></summary>

A handles the cutoff but fails the Chennai example twelve hours before closing. B matches both written rules. Neither supplies independently inspectable test output. Prefer B for a local trial. Verify both implementations before shipping.

For a real comparison, record model version, settings, input, tools, date, cases passed, unchecked claims and review time. Swap answer order for a second judging pass. Ask a human to resolve disagreements. One exercise supports a decision about that task only.

</details>

## Try a second round

```text
Now test the written rules at 9:30 PM in Chennai on 10 January. The deadline there is 9:30 AM the next day. Which solution mislabels the event? Explain without claiming code execution.
```

[Back to all six prompts](../README.md)
