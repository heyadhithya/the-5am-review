"""Reference for the local-calendar rule."""
from datetime import timezone
from zoneinfo import ZoneInfo


def closing_today(now, deadline, visitor_zone):
    """Return True only for an open listing due on the visitor's local date."""
    if now.utcoffset() is None or deadline.utcoffset() is None:
        raise ValueError("Supply time zone information for both timestamps")
    zone = ZoneInfo(visitor_zone)
    still_open = now.astimezone(timezone.utc) < deadline.astimezone(timezone.utc)
    return still_open and now.astimezone(zone).date() == deadline.astimezone(zone).date()
