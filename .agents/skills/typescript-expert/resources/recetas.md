# Recetas TypeScript

## A. Datos externos: `unknown` + Zod
```typescript
import { z } from 'zod';

export const PayloadSchema = z.object({
  id: z.string().uuid(),
  amount: z.number().positive(),
  metadata: z.record(z.string(), z.string()).optional(),
});

export type Payload = z.infer<typeof PayloadSchema>;

export function parsePayload(raw: unknown): Payload {
  return PayloadSchema.parse(raw);
}
```

## B. Estados con uniones discriminadas
Evita varios booleanos (`isLoading`, `isError`, `isSuccess`).
```typescript
export type RequestState<T> =
  | { readonly status: 'idle' }
  | { readonly status: 'pending' }
  | { readonly status: 'fulfilled'; readonly data: T }
  | { readonly status: 'rejected'; readonly error: string };
```

## C. Errores de dominio previsibles: `Result`
```typescript
export type Result<T, E = Error> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });
```

## D. Enums como objeto `as const`
```typescript
export const HttpMethod = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
} as const;

export type HttpMethod = (typeof HttpMethod)[keyof typeof HttpMethod];
```
