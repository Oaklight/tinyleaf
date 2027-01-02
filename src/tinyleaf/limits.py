"""Small in-memory authentication throttle with injectable time for tests."""

from collections import deque
import threading
import time


class AuthThrottle:
    def __init__(
        self, client_limit=5, global_limit=30, window_seconds=900, block_seconds=60, clock=None
    ):
        self.client_limit = client_limit
        self.global_limit = global_limit
        self.window_seconds = window_seconds
        self.block_seconds = block_seconds
        self.clock = clock or time.monotonic
        self._failures = {}
        self._blocked_until = {}
        self._lock = threading.Lock()

    def _prune(self, key, now):
        cutoff = now - self.window_seconds
        failures = self._failures.get(key)
        if failures:
            while failures and failures[0] <= cutoff:
                failures.popleft()
            if not failures:
                del self._failures[key]

    def retry_after(self, key):
        with self._lock:
            now = self.clock()
            self._prune(key, now)
            return max(0, int(self._blocked_until.get(key, 0) - now + 0.999))

    def record_failure(self, key):
        with self._lock:
            now = self.clock()
            self._prune(key, now)
            failures = self._failures.setdefault(key, deque())
            failures.append(now)
            limit = self.global_limit if key == "global" else self.client_limit
            if len(failures) >= limit:
                self._blocked_until[key] = now + self.block_seconds

    def record_success(self, key):
        with self._lock:
            self._failures.pop(key, None)
            self._blocked_until.pop(key, None)
