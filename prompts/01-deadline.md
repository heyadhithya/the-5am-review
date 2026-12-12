[The 5 AM Review](../README.md) / Whose today?

# Whose today?

Hackfinch · Product design · Any chat. Decide whether a filter uses the local calendar or the next 24 hours.

## Copy into a fresh conversation

```text
A hackathon closes at 8 PM in Los Angeles on 10 January 2027.
In January, Chennai is 13 hours 30 minutes ahead of Los Angeles.
Show “Closing today” only while registration is open and the
deadline falls on the visitor’s local date. Hide it at the cutoff.

Compare Los Angeles and Chennai at 8 AM, 7 PM and 8 PM LA time
on 10 January. Return one row per instant with both local dates,
times and show/hide decisions. Explain the first disagreement.
```

<details>
<summary><strong>Check the answer</strong></summary>

| LA time on 10 Jan | Chennai time | LA | Chennai |
|---|---|---|---|
| 8 AM | 10 Jan, 9:30 PM | Show | Hide |
| 7 PM | 11 Jan, 8:30 AM | Show | Show |
| 8 PM | 11 Jan, 9:30 AM | Hide | Hide |

The deadline falls on 11 January in Chennai. The local date changes before the deadline does.

</details>

## Try a second round

```text
Change the label to “Closing within 24 hours”. Which cells change and why?
```

[Back to all six prompts](../README.md)
