[The 5 AM Review](../README.md) / Fix the filter

# Fix the filter

Hackfinch · Coding workspace. Copy [starter.py](../lab/starter.py) into a clean workspace. For chat only, paste the file and request a proposed patch with unrun checks labeled.

## Copy into a fresh conversation

```text
Fix closing_today in starter.py. Keep its function signature.
The inputs are timezone-aware datetimes and an IANA zone name.
Return a boolean. Reject timestamps missing a time zone.
The listing is visible only before the cutoff and only on the
visitor’s local date of closing. Use the Python standard library.

The cutoff is 2027-01-10 20:00 America/Los_Angeles.
At 08:00, 19:00 and 20:00 there, expect True/True/False in LA
and False/True/False in Asia/Kolkata.
Run fixed-clock tests before and after the edit if you can.
Keep expectations fixed. Report the diff, actual test output
and anything unverified. Stop before deployment.
```

<details>
<summary><strong>Check the answer</strong></summary>

After reading the patch, put it in lab/starter.py in your working copy. From the repository root run `python3 lab/check.py --candidate`. The check covers ten date decisions. Separately check that removing timezone information raises ValueError. Compare with [reference.py](../lab/reference.py).

The original shortcut treats tomorrow as today and includes the closing instant. The supplied starter should miss three of ten decisions.

</details>

## Try a second round

```text
Add a test for one minute before closing. Then test two UTC timestamps spanning midnight in UTC but still on the same local date in LA. Explain the expected results.
```

[Back to all six prompts](../README.md)
