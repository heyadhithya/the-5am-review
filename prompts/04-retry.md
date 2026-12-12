[The 5 AM Review](../README.md) / One tap, two complaints?

# One tap, two complaints?

Grama Arivu · Debugging · Any chat. Simulate a lost receipt with this fictional log.

## Copy into a fresh conversation

```text
A server receives the following events in order.
1. Request A, text “Streetlight out”. Saved as record 71.
2. Connection drops before the phone receives the response.
3. Phone retries request A. Server returns record 72.
4. Resident deliberately files request B with the same text.
   Server returns record 73.

Describe the first observable problem. Show expected and actual
record counts after each submission, assuming each new ID means
a new record. Suggest a local test that protects both retries
and legitimate new complaints. Separate evidence from hypotheses.
```

<details>
<summary><strong>Check the answer</strong></summary>

Expected counts after the three submissions are 1, 1, 2. Actual counts are 1, 2, 3. The retry should return 71. B should have a separate ID. Checking text equality alone could discard B. The log cannot establish the internal cause.

In a local test, lose the first response after the save, repeat the same request ID, then create a fresh request ID with matching text. Inspect stored rows and returned IDs.

</details>

## Try a second round

```text
What changes if two retries arrive at once? Specify a test with a simultaneous start and a database assertion. Mark the proposed test as unrun.
```

[Back to all six prompts](../README.md)
