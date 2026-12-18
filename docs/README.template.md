# @postfmly/types

### Custom TypeScript types

- NonEmptyArray
- Nullable
- Nullish
- Optional
- Prettify
- ValueOf

---

![Bun](https://img.shields.io/badge/Bun-$_bun-informational?style=plastic&logo=bun "Bun")

![CodeQL](https://github.com/$_user/$_repo/workflows/CodeQL/badge.svg "CodeQL")

![NO AI](https://img.shields.io/badge/NO-AI-orange?style=plastic "NO AI") &nbsp;
![License](https://img.shields.io/github/license/$_user/$_repo?style=plastic&color=blueviolet&label=License&logo=gplv3 "GPLv3") &nbsp;
![CVE Scan](https://img.shields.io/badge/CVE%20Scan-Pass-success?style=plastic&logo=owasp "CVE Scan")

---

### Definitions

| Type               | Definition                      | Description                                                |
| :----------------- | :------------------------------ | :--------------------------------------------------------- |
| `NonEmptyArray<T>` | `[T, ...T[]]`                   | Array guaranteed to have at least one element              |
| `Nullable<T>`      | `T \| null`                     | Value that can also be `null`                              |
| `Nullish<T>`       | `T \| null \| undefined`        | Value that can also be `null` or `undefined`               |
| `Optional<T>`      | `T \| undefined`                | Value that can also be `undefined`                         |
| `Prettify<T>`      | `{ [K in keyof T]: T[K] } & {}` | Flattens intersected object types for cleaner IDE tooltips |
| `ValueOf<T>`       | `T[keyof T]`                    | Union of all property value types in an object             |

### Installation

```bash
bun add @postfmly/types
```

### Usage

```ts
import {
  type NonEmptyArray,
  type Nullable,
  type Nullish,
  type Optional,
  type Prettify,
  type ValueOf
} from "@postfmly/types"

const excuses: NonEmptyArray<string> = ["User error", "Works on my machine"] // [string, ...string[]]
const excuse = excuses[Math.floor(Math.random() * excuses.length)] ?? excuses[0] // string (never undefined)

const willpower: Nullable<string> = null // string | null

const weekendPlans: Nullish<string> = undefined // string | null | undefined

const userManualRead: Optional<boolean> = undefined // boolean | undefined

const taco: Prettify<{ shell: string } & { cheese: boolean }> = { shell: "crunchy", cheese: true } // { shell: string; cheese: boolean; }

const Status = { Active: "active", Inactive: "inactive" } as const
const currentStatus: ValueOf<typeof Status> = "active" // "active" | "inactive"
console.log(currentStatus === Status.Active) // true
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
