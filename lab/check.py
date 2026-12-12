"""Run from the repository root with python3 lab/check.py."""
import argparse
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

import reference
import starter


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    options = parser.add_mutually_exclusive_group()
    options.add_argument("--demo", action="store_true", help="Show shortcut failures")
    options.add_argument("--candidate", action="store_true", help="Check your edited starter.py")
    args = parser.parse_args()
    implementation = starter if args.demo or args.candidate else reference
    la = "America/Los_Angeles"
    chennai = "Asia/Kolkata"
    deadline = datetime(2027, 1, 10, 20, tzinfo=ZoneInfo(la))
    # Minutes until close, expected visibility in Los Angeles and Chennai.
    cases = [(720, True, False), (60, True, True), (1, True, True),
             (0, False, False), (-1, False, False)]
    failures = 0
    for minutes, expected_la, expected_chennai in cases:
        now = deadline - timedelta(minutes=minutes)
        for city, expected in [(la, expected_la), (chennai, expected_chennai)]:
            result = implementation.closing_today(now, deadline, city)
            passed = result is expected
            failures += int(not passed)
            local = now.astimezone(ZoneInfo(city))
            print("PASS" if passed else "FAIL", city, local.isoformat(),
                  f"expected={expected} observed={result}")
    print(f"{failures} mismatches in {2 * len(cases)} checks.")
    return 0 if args.demo else int(failures > 0)


if __name__ == "__main__":
    raise SystemExit(main())
