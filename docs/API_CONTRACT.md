# Mock API Contract

> All endpoints are simulated locally from JSON files in `/src/data/`.
> Real HTTP behavior is simulated: latency, error rates, status codes.

## Base

All endpoints return:

```json
{
  "success": true,
  "data": {},
  "timestamp": "2026-07-24T00:00:00.000Z"
}
```