/** Array guaranteed to contain at least one element of type `T`. */
type NonEmptyArray<T> = [T, ...T[]]

/** Value of type `T` that can also be `null`. */
type Nullable<T> = T | null

/** Value of type `T` that can also be `null` or `undefined`. */
type Nullish<T> = T | null | undefined

/** Value of type `T` that can also be `undefined`. */
type Optional<T> = T | undefined

/** Flattens intersected object types into a single readable shape in IDE tooltips. */
type Prettify<T> = { [K in keyof T]: T[K] } & {}

/**
 * Union of all property value types in object `T`.
 * @remarks Replaces `(typeof T)[keyof typeof T]` via `ValueOf<typeof obj>`
 */
type ValueOf<T> = T[keyof T]

export { type NonEmptyArray, type Nullable, type Nullish, type Optional, type Prettify, type ValueOf }
