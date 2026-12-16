# Contributing to envguard

Thanks for helping out!

## Setup

```bash
git clone https://github.com/<your-username>/envguard.git
cd envguard
npm install
npm test
```

## Workflow

1. Open or pick an issue (look for `good first issue`).
2. Create a branch: `git checkout -b feat/my-change`.
3. Make your change and add a test in `test/`.
4. Run `npm test` and `npm run lint`.
5. Open a pull request describing what and why.

## Easy ways to contribute

- Add a secret pattern in `src/secrets.ts` (with a test).
- Add a new file extension or access pattern in `src/scan.ts`.
- Improve docs or add an example in `examples/`.

## Commit style

Use short, imperative messages, e.g. `feat: detect destructured env access`.

## Code of conduct

Be kind and constructive. Harassment of any kind is not tolerated.
