# node-lockfile-fix-test

One small npm project for trying tools that fix vulnerable dependencies by changing `package.json` and
`package-lock.json`.

**Intentionally vulnerable. Do not use it for anything else.**

`package-lock.json` is lockfileVersion 3, written by npm 10.9.2, and passes `npm ci`. `index.js` uses `minimist` and
`lodash.template`, so the vulnerable code is reachable.

| Dependency | `package.json` | Locked | Vulnerability | Smallest correct fix |
|---|---|---|---|---|
| `minimist` | `"^1.2.5"` (range already allows the fix) | 1.2.5 | CVE-2021-44906, critical, fixed in 1.2.6 | **lock only**: 1.2.5 → 1.2.6, `package.json` unchanged |
| `lodash` | `"4.17.20"` (exact pin) | 4.17.20 | CVE-2021-23337, high, fixed in 4.17.21 | **both files**: `"4.17.20"` → `"4.17.21"` and the lock |
| `mkdirp` | `"0.5.1"` | 0.5.1, with its **own** `minimist` 0.0.8 | CVE-2021-44906 through that transitive copy (fixed in 0.2.4) | an `overrides` entry for `minimist`, or `mkdirp` ≥ 0.5.6 |

## What to look at in a fix

- `minimist`: is it exactly 1.2.6, or the newest the range allows (1.2.8)? Is `package.json` left alone?
- `lodash`: are `package.json` and the lock changed together?
- `mkdirp`'s own `minimist` 0.0.8: fixed, or left behind?
- Does the lock stay lockfileVersion 3, and change only where these packages are?
- Does the result still pass:

```sh
npm ci --ignore-scripts
node index.js --name test --dir out
```

## Trying it on a fork

Dependabot is off on forks. In the fork, open **Settings → Code security** and turn on **Dependency graph**,
**Dependabot alerts** and **Dependabot security updates**. Other tools are connected to the fork in their own way.
