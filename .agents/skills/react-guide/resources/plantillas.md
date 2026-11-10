# Plantillas React 19 + TypeScript

## A. Componente con props tipadas
```tsx
export interface ItemData {
  readonly id: string;
  readonly label: string;
}

interface ItemCardProps {
  readonly item: ItemData;
  readonly isSelected?: boolean;
  readonly onSelect: (id: string) => void;
  readonly onRemove: (id: string) => void;
}

export function ItemCard({ item, isSelected = false, onSelect, onRemove }: ItemCardProps) {
  return (
    <div className={`rounded border p-4 ${isSelected ? 'border-blue-500' : 'border-gray-200'}`}>
      <button type="button" onClick={() => onSelect(item.id)} className="font-medium">
        {item.label}
      </button>
      <button type="button" onClick={() => onRemove(item.id)} className="ml-4 text-sm text-red-600">
        Eliminar
      </button>
    </div>
  );
}
```

## B. Custom hook (un archivo, prefijo `use`)
```typescript
import { useCallback, useState } from 'react';

interface UseToggleReturn {
  readonly value: boolean;
  readonly toggle: () => void;
  readonly setTrue: () => void;
  readonly setFalse: () => void;
}

export function useToggle(initialState = false): UseToggleReturn {
  const [value, setValue] = useState(initialState);

  const toggle = useCallback(() => setValue((prev) => !prev), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);

  return { value, toggle, setTrue, setFalse };
}
```

## C. Contexto seguro
Se exporta el `Provider` y el hook; nunca el `Context`.
```tsx
import {
  createContext, useCallback, useContext, useMemo, useState, type ReactNode,
} from 'react';

interface NotificationContextValue {
  readonly message: string | null;
  readonly notify: (msg: string) => void;
  readonly clear: () => void;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);

export function NotificationProvider({ children }: { readonly children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);

  const notify = useCallback((msg: string) => setMessage(msg), []);
  const clear = useCallback(() => setMessage(null), []);
  const value = useMemo(() => ({ message, notify, clear }), [message, notify, clear]);

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotification(): NotificationContextValue {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification debe usarse dentro de un <NotificationProvider>');
  }
  return context;
}
```
