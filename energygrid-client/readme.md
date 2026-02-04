### Key Points
- Requests are batched (max 10 devices)
- Strict rate limiting enforced (1 req/sec)
- MD5 signature generated using URL path + token + timestamp
- Automatic retry on HTTP 429
- Clean separation of concerns
