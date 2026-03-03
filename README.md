## About

This is a minimal Next.js App Router reproduction for a crash in the patched global `fetch` when a `Request` object with a JSON body is passed and the server responds with an error status.
It is intended for filing an issue with Next.js and includes a small mock server to trigger 4xx/5xx responses.

## Getting Started

1. Install dependencies:

```bash
pnpm install --frozen-lockfile
```

2. Start the mock server:

```bash
pnpm mock-server
```

3. In another terminal, start the Next.js application:

```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser and click the "Error!!" button to see the fetch error in action.

## Reproduction (API-side)

The core repro is a `Request` object passed directly to `fetch` in an App Router context, targeting an endpoint that returns 4xx/5xx.

```ts
const req = new Request('https://httpstat.us/401', {
    method: 'POST',
    body: JSON.stringify({ test: true }),
    headers: { 'Content-Type': 'application/json' }
});

// Crashes on Node >= 24.14.0 when the response is an error
const res = await fetch(req);
```

Expected: `res.ok === false` and no crash.

Actual: `TypeError: expected non-null body source`.

## Notes / Workarounds

If you need to continue development until the framework is fixed:

```ts
// Fails on error response
fetch(new Request(url, init));

// Works
fetch(url, init);
```

Other options: use native undici fetch, downgrade Node.js to <= 24.13.1, or change `Content-Type` if possible.

## Environment

- Node.js: v24.14.0
- Next.js: v16.1.6
