"""Exercise: find the two mistakes in this rolling-window shortcut."""
from datetime import timedelta


def closing_today(now, deadline, visitor_zone):
    """Inputs are aware datetimes and an IANA time zone name."""
    return timedelta(0) <= deadline - now <= timedelta(hours=24)
