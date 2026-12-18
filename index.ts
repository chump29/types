type Nullable<T> = T | null

type Nullish<T> = T | null | undefined

type Optional<T> = T | undefined

type Prettify<T> = { [K in keyof T]: T[K] } & {}

export { type Nullable, type Nullish, type Optional, type Prettify }
