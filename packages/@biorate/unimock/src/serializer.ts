import { createHash } from 'node:crypto';
import type { SerializedValue } from './interfaces';
import {
  T_UNDEFINED,
  T_NULL,
  T_BOOLEAN,
  T_NUMBER,
  T_STRING,
  T_BIGINT,
  T_DATE,
  T_REGEXP,
  T_BUFFER,
  T_TYPED_ARRAY,
  T_INSTANCE,
  T_ERROR,
  T_REF,
  T_ARRAY,
  T_OBJECT,
  T_SYMBOL,
  PROP_PRIVATE_PREFIX,
  MARKER_CALLBACK,
  MARKER_FUNCTION,
  MARKER_SYMBOL,
  HASH_ALGORITHM,
  HASH_ENCODING,
  ENCODING_BASE64,
  STABLE_HASH_LENGTH,
} from './constants';
import { stripRequestEnabled } from './env';
import { getRefId, getUnimockRef } from './utils';
import { getClass } from './class-registry';

/**
 * @description Deterministic JSON-like stringification of arbitrary values.
 *   - Object keys are sorted alphabetically.
 *   - Functions and symbols are replaced with constant markers.
 *   - Circular references produce an empty string for the repeated path.
 *   Used internally by {@link stableHash} to produce consistent call keys.
 *
 * @param value - value to stringify
 * @param seen - set of objects currently on the recursion path (circular reference guard)
 */
export function stableStringify(value: unknown, seen?: Set<object>): string {
  if (value === null) return 'null';
  if (value === undefined) return '';
  if (typeof value === 'boolean' || typeof value === 'number')
    return JSON.stringify(value);
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'bigint') return JSON.stringify(value.toString());
  if (typeof value === 'function') return MARKER_FUNCTION;
  if (typeof value === 'symbol') return MARKER_SYMBOL;
  if (typeof value === 'object' && value !== null) {
    const s = seen ?? new Set<object>();
    if (s.has(value)) return '';
    s.add(value);
    try {
      if (Array.isArray(value))
        return `[${value.map((v) => stableStringify(v, s)).join(',')}]`;
      const keys = Object.keys(value as Record<string, unknown>).sort();
      return `{${keys
        .map(
          (k) =>
            `${JSON.stringify(k)}:${stableStringify(
              (value as Record<string, unknown>)[k],
              s,
            )}`,
        )
        .join(',')}}`;
    } finally {
      s.delete(value);
    }
  }
  return JSON.stringify(String(value));
}

/**
 * @description Computes a short, deterministic hash of a value using {@link stableStringify} + MD5.
 *   The hash length is controlled by {@link STABLE_HASH_LENGTH} (default 8 hex chars).
 *
 * @param value - value to hash
 */
export function stableHash(value: unknown): string {
  return createHash(HASH_ALGORITHM)
    .update(stableStringify(value))
    .digest(HASH_ENCODING)
    .slice(0, STABLE_HASH_LENGTH);
}

/**
 * @description Builds a deterministic call key used for snapshot lookup.
 *   Format: `prefix + method + ':' + stableHash(normalizedArgs)`.
 *   Args are normalized before hashing: ref-registered values become `@refId`,
 *   the execution-context `transaction` option is dropped, and runtime-generated
 *   `Date` values (timestamps) are replaced by a constant marker, so the same
 *   logical call hashes identically across record and replay runs.
 *
 * @param prefix - key prefix (empty for direct methods, `call:{refId}:` for connection-scoped calls)
 * @param method - method name
 * @param args - raw call arguments
 */
export function makeCallKey(prefix: string, method: string, args: unknown[]): string {
  const safeArgs = normalizeArgsForHash(
    args.map((a) => (typeof a === 'function' ? MARKER_CALLBACK : a)),
  );
  const h = safeArgs.length > 0 ? stableHash(safeArgs) : '';
  return `${prefix}${method}:${h}`;
}

function normalizeArgsForHash(args: unknown[]): unknown[] {
  return args.map((a) => normalizeValueForHash(a, new Set<object>()));
}

/**
 * @description Keys whose VALUES must not influence the call key.
 *   These fields carry run-specific identity: generated session ids (embed
 *   workstation/tx/date rolled by the app), crypto-random uuids, DB-sequence
 *   transaction ids and runtime timestamps. Hashing them guarantees that the
 *   same logical call hashes differently across record and replay runs.
 *   Occurrences of one logical call are still disambiguated by FIFO replay
 *   order (each call consumes the next recorded occurrence).
 */
const HASH_IGNORED_KEYS = new Set<string>([
  'transaction',
  'session_id',
  'uuid',
  'transaction_id',
  'last_stamp',
  'creation',
]);

function normalizeValueForHash(value: unknown, seen: Set<object>): unknown {
  if (value === null || typeof value !== 'object') return value;
  if (value instanceof Date) return '__DATE__';
  const refId = getUnimockRef(value) ?? getRefId(value);
  if (refId !== undefined) return `@${refId}`;
  const object = value as object;
  if (seen.has(object)) return '';
  seen.add(object);
  try {
    if (Array.isArray(value)) return value.map((v) => normalizeValueForHash(v, seen));
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(value)) {
      if (HASH_IGNORED_KEYS.has(k)) continue;
      out[k] = normalizeValueForHash(value[k as keyof typeof value], seen);
    }
    return out;
  } finally {
    seen.delete(object);
  }
}

/**
 * @description Serialises an arbitrary JavaScript value into the uniform {@link SerializedValue} format.
 *   Handles primitives, Date, RegExp, Buffer, Error, arrays, and plain objects.
 *   Objects with prototype !== Object.prototype are treated as opaque and returned as `{t: 'ref'}`.
 *   When {@link stripRequestEnabled} is set, the `request` key is skipped (Axios HTTP internals).
 *
 * @param value - value to serialise
 * @param seen - cyclic reference guard (Map of object → placeholder, stores only objects
 *   currently on the recursion path — removed once their subtree has been serialised)
 */
export function serialize(
  value: unknown,
  seen?: Map<object, string>,
  symbols?: boolean,
): SerializedValue {
  if (value === undefined) return { t: T_UNDEFINED };
  if (value === null) return { t: T_NULL };
  if (typeof value === 'boolean') return { t: T_BOOLEAN, v: value };
  if (typeof value === 'number') return { t: T_NUMBER, v: value };
  if (typeof value === 'string') return { t: T_STRING, v: value };
  if (typeof value === 'bigint') return { t: T_BIGINT, v: value.toString() };
  if (typeof value === 'symbol') {
    if (symbols) return { t: T_SYMBOL, v: value.description ?? '' };
    return { t: T_STRING, v: MARKER_SYMBOL };
  }
  if (typeof value === 'function') return { t: T_STRING, v: MARKER_CALLBACK };
  if (value instanceof Date) return { t: T_DATE, v: value.toISOString() };
  if (value instanceof RegExp)
    return { t: T_REGEXP, v: { s: value.source, f: value.flags } };
  if (Buffer.isBuffer(value)) return { t: T_BUFFER, v: value.toString(ENCODING_BASE64) };
  if (ArrayBuffer.isView(value)) {
    // Non-Buffer ArrayBuffer views (e.g. pdf-lib's Uint8Array) round-trip their
    // bytes exactly; the type normalizes to Uint8Array on deserialization.
    return {
      t: T_TYPED_ARRAY,
      v: Buffer.from(value.buffer, value.byteOffset, value.byteLength).toString(
        ENCODING_BASE64,
      ),
    };
  }
  if (value instanceof Error) {
    // Own enumerable fields (e.g. AxiosError's response/config/code) travel in
    // `p` so replay restores the error shape, not just name/message/stack.
    const props = Object.entries(value as unknown as Record<string, unknown>)
      .filter(([k]) => k !== 'name' && k !== 'message' && k !== 'stack')
      .filter(([k]) => !(stripRequestEnabled() && k === 'request'));
    return {
      t: T_ERROR,
      v: {
        n: value.name,
        m: value.message,
        s: value.stack,
        ...(props.length > 0
          ? { p: props.map(([k, v]) => ({ k, v: serialize(v, seen, symbols) })) }
          : {}),
      },
    };
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { toJSON?: unknown }).toJSON === 'function'
  ) {
    // JSON.stringify semantics: class instances with toJSON (e.g. decimal.js) are stored as
    // their JSON form so replay returns the same value the real HTTP layer produced.
    return serialize(
      (value as unknown as { toJSON: () => unknown }).toJSON(),
      seen,
      symbols,
    );
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    // Prototype-less objects (Object.create(null)) have no constructor — they must
    // fall through to the plain-object branch instead of throwing on `.name`.
    typeof value.constructor === 'function' &&
    getClass(value.constructor.name) &&
    value.constructor.name !== 'Object'
  ) {
    // Opt-in class identity: instances of registered classes round-trip with
    // their prototype (instanceof works in replay). Unregistered classes keep
    // the legacy plain-object branch below — snapshots never change unless the
    // consumer registers something.
    const map = seen ?? new Map<object, string>();
    if (map.has(value)) return { t: T_UNDEFINED };
    map.set(value, '');
    try {
      const entries = Object.entries(value as Record<string, unknown>);
      const mapped: { k: string; v: SerializedValue }[] = [];
      for (const [k, v] of entries) {
        if (k.startsWith(PROP_PRIVATE_PREFIX)) continue;
        if (stripRequestEnabled() && k === 'request') continue;
        mapped.push({ k, v: serialize(v, map, symbols) });
      }
      return { t: T_INSTANCE, v: { c: value.constructor.name, p: mapped } };
    } finally {
      map.delete(value);
    }
  }
  if (Array.isArray(value)) {
    const map = seen ?? new Map<object, string>();
    if (map.has(value)) return { t: T_UNDEFINED };
    map.set(value, '');
    try {
      const mapped: SerializedValue[] = [];
      for (const item of value) mapped.push(serialize(item, map, symbols));
      return { t: T_ARRAY, v: mapped };
    } finally {
      map.delete(value);
    }
  }
  if (typeof value === 'object' && value !== null) {
    const map = seen ?? new Map<object, string>();
    if (map.has(value)) return { t: T_UNDEFINED };
    map.set(value, '');
    try {
      const entries = Object.entries(value as Record<string, unknown>);
      const mapped: { k: string; v: SerializedValue }[] = [];
      for (const [k, v] of entries) {
        if (k.startsWith(PROP_PRIVATE_PREFIX)) continue;
        if (stripRequestEnabled() && k === 'request') continue;
        mapped.push({ k, v: serialize(v, map, symbols) });
      }
      return { t: T_OBJECT, v: mapped };
    } finally {
      map.delete(value);
    }
  }
  return { t: T_STRING, v: String(value) };
}

/**
 * @description Reverses {@link serialize}, converting a {@link SerializedValue} back to its
 *   original JavaScript type.
 *   - `'ref'` entries are returned as the raw refId string (further resolution is done by
 *     the caller via {@link ConnectionHandler}).
 *   - `'pooled_string'` entries are NOT handled here — they are expanded transparently
 *     by {@link SnapshotStore.get} before reaching this function.
 *
 * @param value - serialised value to restore
 */
export function deserialize(value: SerializedValue): unknown {
  switch (value.t) {
    case T_UNDEFINED:
      return undefined;
    case T_NULL:
      return null;
    case T_BOOLEAN:
    case T_NUMBER:
    case T_STRING:
      return value.v;
    case T_BIGINT:
      return BigInt(value.v as string);
    case T_DATE:
      return new Date(value.v);
    case T_REGEXP:
      return new RegExp(value.v.s, value.v.f);
    case T_BUFFER:
      return Buffer.from(value.v, ENCODING_BASE64);
    case T_TYPED_ARRAY:
      return new Uint8Array(Buffer.from(value.v as string, ENCODING_BASE64));
    case T_ERROR: {
      // Restore the real class when registered (see registerClass);
      // unknown names fall back to the generic Error (legacy behavior).
      const v = value.v as {
        n: string;
        m: string;
        s?: string;
        p?: { k: string; v: SerializedValue }[];
      };
      const Ctor =
        (getClass(v.n) as (new (message?: string) => Error) | undefined) ?? Error;
      const error = Object.assign(new Ctor(v.m), { name: v.n, stack: v.s }) as Error &
        Record<string, unknown>;
      for (const { k, v: prop } of v.p ?? []) error[k] = deserialize(prop);
      return error;
    }
    case T_INSTANCE: {
      // Restore a registered class instance without invoking its constructor
      // (deterministic state restoration; constructors may require arguments).
      const v = value.v as { c: string; p: { k: string; v: SerializedValue }[] };
      const Ctor = getClass(v.c);
      if (!Ctor) return deserialize({ t: T_OBJECT, v: v.p });
      const instance = Object.assign(
        Object.create(Ctor.prototype),
        Object.fromEntries(v.p.map(({ k, v: prop }) => [k, deserialize(prop)])),
      );
      return instance;
    }
    case T_SYMBOL:
      return Symbol(value.v);
    case T_REF:
      return value.v;
    case T_ARRAY:
      return value.v.map((v) => deserialize(v));
    case T_OBJECT:
      return value.v.reduce((acc, { k, v }) => {
        acc[k] = deserialize(v);
        return acc;
      }, {} as Record<string, unknown>);
    default:
      return undefined;
  }
}
