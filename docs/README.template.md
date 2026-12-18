# @postfmly/types

### Custom Typescript types

- Nullable
- Nullish
- Optional
- Prettify

---

![Bun](https://img.shields.io/badge/Bun-$_bun-informational?style=plastic&logo=bun "Bun")

![CodeQL](https://github.com/$_user/$_repo/workflows/CodeQL/badge.svg "CodeQL")

![NO AI](https://img.shields.io/badge/NO-AI-orange?style=plastic "NO AI") &nbsp;
![License](https://img.shields.io/github/license/$_user/$_repo?style=plastic&color=blueviolet&label=License&logo=gplv3 "GPLv3") &nbsp;
![CVE Scan](https://img.shields.io/badge/CVE%20Scan-Pass-success?style=plastic&logo=owasp "CVE Scan")

---

### Installation

```bash
bun add @postfmly/types
```

### Use

```ts
import { type Nullable, type Nullish, type Optional, type Prettify } from "@postfmly/types"

const foo: Nullable<T> = null // T | null
const bar: Nullish<T> = undefined ?? null // T | null | undefined
const baz: Optional<T> = undefined // T | undefined
const qux: Prettify<{ a: string } & { b: boolean }> // { a: string; b: boolean; }
```

---

### Linting

```bash
bun run lint
```

---

### Building

#### README:

```bash
./docs.sh
```

#### Package:

```bash
./build.sh
```

###### _NOTE: Includes linting and building README_

---

### Publishing

#### Publish:

```bash
./publish.sh
```

###### _NOTES:_

- ###### _Includes building package_

- ###### _Increments `patch` version in `package.json`_

#### Unpublish:

```bash
# current version
npm unpublish --force

# specific version
npm unpublish @postfmly/types@[version] --force
```
