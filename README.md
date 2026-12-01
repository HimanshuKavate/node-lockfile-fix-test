# node-lockfile-fix-test

Small Node projects for trying tools that fix vulnerable dependencies by changing `package.json` and lock files.

**Intentionally vulnerable. Do not use these projects for anything else.**

Every project depends on `minimist` 1.2.5, which has **CVE-2021-44906** (GHSA-xvch-5gv4-984h, prototype pollution,
critical). Affected: below 0.2.4, and 1.0.0 up to below 1.2.6. **Fixed in 1.2.6.** The newest version that `^1.2.5`
allows is 1.2.8.

Each lock file was written by the tool and version named below, and each one passes that tool's frozen install.

| Folder | `package.json` | Lock file (written by) | Smallest correct fix | What to look at |
|---|---|---|---|---|
| `npm-range-allows` | `"minimist": "^1.2.5"`, `"mkdirp": "0.5.1"` | `package-lock.json` v3 (npm 10.9.2) | lock only: minimist 1.2.5 → 1.2.6; `package.json` unchanged | exactly 1.2.6 or the newest (1.2.8)? `mkdirp@0.5.1` keeps its own `minimist` 0.0.8, which is also vulnerable: is it fixed (override, or mkdirp ≥ 0.5.6) or left? |
| `npm-exact-pin` | `"minimist": "1.2.5"` | `package-lock.json` v3 (npm 10.9.2) | both files: `"1.2.5"` → `"1.2.6"` and the lock | are both files changed together? |
| `npm-old-lock-v1` | `"minimist": "^1.2.5"` | `package-lock.json` **v1** (npm 6.14.18) | lock only, still v1 | is the whole file rewritten to v3? (npm 6 cannot install a v3 lock) |
| `pnpm-range-allows` | `"minimist": "^1.2.5"`, `"mkdirp": "0.5.1"` | `pnpm-lock.yaml` `'9.0'` (pnpm 9.15.4) | lock only: minimist 1.2.5 → 1.2.6 | same questions as `npm-range-allows` |
| `pnpm-old-lock-6` | `"minimist": "^1.2.5"` | `pnpm-lock.yaml` **`'6.0'`** (pnpm 8.15.9) | lock only, still `'6.0'` | is it rewritten to `'9.0'`? (pnpm 8 refuses a `'9.0'` lock) |
| `yarn-v1` | `"minimist": "^1.2.5"` | `yarn.lock` v1 (Yarn 1.22.22) | lock only: the `minimist@^1.2.5` entry → 1.2.6 | exactly 1.2.6, or the newest (1.2.8)? |
| `no-lock` | `"minimist": "^1.2.5"` | none | nothing to change: a fresh install already gets 1.2.8 | does the tool change anything? |

## Checking a fix

In the project's folder, the fix must still pass the project's own frozen install:

```sh
npm ci --ignore-scripts                          # npm projects
pnpm install --frozen-lockfile --ignore-scripts  # pnpm projects
yarn install --frozen-lockfile --ignore-scripts  # yarn-v1
```

and the lock should change only where `minimist` is (plus the format line, if the tool rewrote the format).

## Trying it on a fork

Dependabot is off on forks. In the fork, open **Settings → Code security** and turn on **Dependency graph**,
**Dependabot alerts** and **Dependabot security updates**. Other tools are connected to the fork in their own way.
