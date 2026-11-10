# 📘 React — Estándar de Ingeniería y Guía de Referencia

> **Versión de referencia:** React 19+ (Estado del arte 2026)  
> **Skill asociado:** [`SKILL.md`](../SKILL.md). Guía extensa: no la cargues completa; localiza la sección con `Select-String -Pattern '^## '` y lee solo la necesaria.

---

## 1. 🎯 Descripción y Filosofía

React es una biblioteca declarativa basada en componentes para construir interfaces de usuario. Su modelo mental se fundamenta en una premisa matemática simple: **la UI es una función pura del estado** ($UI = f(state)$).

### Principios Fundamentales
* **Flujo Unidireccional de Datos (*One-Way Data Flow*):** Los datos siempre fluyen hacia abajo (de componentes padres a hijos mediante *props*). Los cambios o eventos siempre fluyen hacia arriba (de hijos a padres mediante *funciones callback*).
* **Inmutabilidad Estricta:** El estado en React **nunca se muta directamente**. Cada actualización debe producir una nueva referencia de objeto o array (`[...prev, newItem]`, `{ ...prev, key: value }`), permitiendo que el motor de reconciliación detecte qué nodos del DOM necesitan repintarse.
* **Separación de Lógica y Presentación:** Los componentes deben ser delgados y centrarse en renderizar JSX accesible. La lógica de negocio, efectos secundarios y estado complejo deben encapsularse en **Custom Hooks**.
* **Distinción Crítica: Estado del Servidor vs. Estado del Cliente:**
  * *Server State* (datos de base de datos/API): Se gestiona con librerías de cacheo asíncrono (TanStack Query). No se almacena manualmente en `useState` ni `useEffect`.
  * *Client State* (UI efímera, modales, formularios, preferencias): Se gestiona con `useState`, `useReducer` o gestores ligeros como Zustand.

---

## 2. 📂 Estructura Canónica de Directorios (Feature-Based)

En aplicaciones modernas con **Vite + React + TypeScript**, la arquitectura modular por funcionalidades (*Feature-Based Architecture*) es la más escalable:

```text
react-project/
├── public/                      # Activos estáticos públicos (favicon, robots.txt)
├── src/
│   ├── assets/                  # Imágenes, fuentes e iconos locales
│   ├── components/              # Componentes UI globales y transversales
│   │   ├── ui/                  # Primitivas de diseño atómicas (Button, Modal, Input)
│   │   └── feedback/            # Spinners, alertas, toasts
│   ├── context/                 # Contextos globales de la app (Theme, Auth)
│   ├── hooks/                   # Custom Hooks utilitarios transversales (useDebounce, useMediaQuery)
│   ├── features/                # Módulos de dominio vertical (Features)
│   │   └── products/            # Ejemplo de Feature
│   │       ├── api/             # Llamadas a endpoints y hooks de TanStack Query
│   │       ├── components/      # Componentes exclusivos de esta feature (ProductCard, ProductList)
│   │       ├── hooks/           # Custom hooks específicos (useProductFilter)
│   │       ├── types/           # Tipos TypeScript e interfaces del dominio
│   │       └── index.ts         # Barril de exportación pública de la feature
│   ├── layouts/                 # Plantillas de diseño estructural (MainLayout, AuthLayout)
│   ├── router/                  # Definición de rutas (React Router / TanStack Router)
│   ├── services/                # Clientes HTTP (Axios / Fetch tipado) y adaptadores
│   ├── types/                   # Tipos globales compartidos
│   ├── App.tsx                  # Componente raíz con Providers
│   └── main.tsx                 # Entrada de montaje del DOM (createRoot)
├── index.html                   # HTML base de Vite
├── vite.config.ts               # Configuración de Vite con plugins y alias (@/)
└── tsconfig.json                # Configuración TypeScript estricta
```

---

## 3. 📦 Ecosistema y Librerías Esenciales (2026)

| Categoría | Librería Recomendada | Propósito y Justificación Técnica |
| :--- | :--- | :--- |
| **Bundler & Dev Server** | **Vite** | Estándar de facto para React SPA. HMR (*Hot Module Replacement*) instantáneo en desarrollo y builds ultra-optimizadas con Rollup/esbuild. |
| **Gestión de Estado Servidor** | **TanStack Query (React Query)** | **Indispensable.** Maneja cacheo, reintentos automáticos, deduplicación de peticiones y estados de carga (`isPending`, `isError`) sin escribir un solo `useEffect`. |
| **Gestión de Estado Cliente** | **Zustand** | Alternativa superior a Redux y Context API para estado global frecuente. Cero boilerplate, sin Providers que envuelvan toda la app y sin re-renderizados accidentales. |
| **Routing** | **React Router v6/v7** (o **TanStack Router**) | Enrutamiento declarativo del lado del cliente. TanStack Router añade tipado 100% seguro a parámetros y rutas. |
| **Formularios & Validación** | **React Hook Form + Zod** | Formularios no controlados de altísimo rendimiento (cero re-renderizados al teclear) con validación automática tipada mediante esquemas Zod. |
| **Componentes UI y Estilos** | **Tailwind CSS + Shadcn UI** | Componentes accesibles (Radix UI) que se copian en tu propio código, con estilos atómicos utilitarios en Tailwind. |
| **Testing** | **Vitest + React Testing Library** | Pruebas de integración de componentes simulando el comportamiento del usuario real sin tocar detalles de implementación. |

---

### 3.1. TanStack Query (React Query)
* **Descripción:** Librería para la gestión asíncrona, sincronización y almacenamiento en caché del estado del servidor en aplicaciones React.
* **Para qué se usa:** Resuelve la sincronización con APIs REST o GraphQL. Elimina la necesidad de usar `useEffect` y múltiples `useState` para controlar si los datos están cargando, si fallaron o si están obsoletos. Ofrece reintentos automáticos, deduplicación de peticiones idénticas y revalidación en segundo plano al enfocar la pestaña.
* **Cómo se usa:**

```tsx
import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query';

// 1. Tipo de datos
interface Post {
  id: number;
  title: string;
}

// 2. Función pura de fetch
async function fetchPosts(): Promise<Post[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  if (!res.ok) throw new Error('Error al cargar posts');
  return res.json();
}

// 3. Consumo en componente
export function PostList() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['posts'],      // Clave única de caché
    queryFn: fetchPosts,      // Función que devuelve una promesa
    staleTime: 1000 * 60 * 5, // Datos frescos durante 5 minutos
  });

  if (isPending) return <p>Cargando posts...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

---

### 3.2. Zustand
* **Descripción:** Gestor de estado global para React basado en un almacén (*store*) centralizado, ligero (1KB) y sin boilerplate.
* **Para qué se usa:** Para compartir estado global puramente de cliente (por ejemplo: carrito de compras, tema visual, barra lateral abierta/cerrada, filtros seleccionados) entre componentes distantes sin sufrir el *prop drilling* y sin obligar a toda la aplicación a re-renderizarse como ocurre habitualmente con Context API mal configurado.
* **Cómo se usa:**

```typescript
import { create } from 'zustand';

// 1. Definición del estado y las acciones tipadas
interface CartState {
  items: string[];
  addItem: (item: string) => void;
  clearCart: () => void;
}

// 2. Creación del store (fuera del ciclo de vida de React, sin Providers)
export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  clearCart: () => set({ items: [] }),
}));

// 3. Consumo en cualquier componente con selector atómico
export function CartBadge() {
  // Solo se repinta si cambia la longitud del array items
  const itemCount = useCartStore((state) => state.items.length);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div>
      <span>Artículos: {itemCount}</span>
      <button onClick={() => addItem('Producto Nuevo')}>Añadir</button>
    </div>
  );
}
```

---

### 3.3. React Hook Form + Zod
* **Descripción:** Gestor de formularios de alto rendimiento basado en inputs no controlados (*ref-based*), integrado con esquemas de validación en tiempo de ejecución.
* **Para qué se usa:** Para construir formularios de cualquier tamaño (login, registro, wizards de pasos) sin que el componente se repinte con cada letra que el usuario teclea en el teclado. Se combina con Zod para validar automáticamente formatos de correo, contraseñas seguras, longitudes mínimas y generar tipos TypeScript derivados.
* **Cómo se usa:**

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// 1. Esquema de validación en tiempo de ejecución con Zod
const LoginSchema = z.object({
  email: z.string().email('Correo electrónico no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

type LoginFormValues = z.infer<typeof LoginSchema>;

// 2. Componente de formulario
export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log('Datos validados y tipados:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>Correo:</label>
        <input {...register('email')} type="email" className="border p-2" />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
      </div>

      <div>
        <label>Contraseña:</label>
        <input {...register('password')} type="password" className="border p-2" />
        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white p-2">
        {isSubmitting ? 'Iniciando...' : 'Entrar'}
      </button>
    </form>
  );
}
```

---

### 3.4. React Router
* **Descripción:** Enrutador declarativo estándar para aplicaciones web SPA (*Single Page Applications*) en React.
* **Para qué se usa:** Permite estructurar la navegación entre distintas vistas o pantallas sin recargar la página del navegador, gestionando rutas dinámicas (`/users/:id`), rutas anidadas con layouts compartidos, y redirecciones protegidas.
* **Cómo se usa:**

```tsx
import { createBrowserRouter, RouterProvider, Link, Outlet, useParams } from 'react-router-dom';

// 1. Componente Layout con navegación persistente
function RootLayout() {
  return (
    <div>
      <nav className="p-4 bg-gray-100 flex gap-4">
        <Link to="/">Inicio</Link>
        <Link to="/products/42">Detalle Producto 42</Link>
      </nav>
      <main className="p-4">
        <Outlet /> {/* Aquí se renderiza la vista hija que coincida con la ruta */}
      </main>
    </div>
  );
}

// 2. Vista con parámetro dinámico en la URL
function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  return <h2>Viendo Producto ID: {id}</h2>;
}

// 3. Definición del árbol de rutas
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <h2>Página de Inicio</h2> },
      { path: 'products/:id', element: <ProductDetail /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
```

---

### 3.5. Tailwind CSS + Shadcn UI
* **Descripción:** Tailwind CSS es un framework de diseño utilitario; Shadcn UI es una colección de componentes accesibles y reutilizables construidos sobre Radix UI que no se instalan como un paquete monolítico de dependencias, sino que se copian y pegan directamente en tu propio código fuente.
* **Para qué se usa:** Permite construir interfaces visuales modernas, totalmente responsivas y con soporte nativo de modo oscuro sin escribir hojas de estilo `.css` separadas, manteniendo control absoluto sobre el código HTML y las clases de estilo.
* **Cómo se usa:**

```tsx
// Consumo de clases utilitarias de Tailwind + un botón atómico
interface ActionCardProps {
  title: string;
  description: string;
  onConfirm: () => void;
}

export function ActionCard({ title, description, onConfirm }: ActionCardProps) {
  return (
    <div className="max-w-md p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 space-y-4">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-300 text-sm">
        {description}
      </p>
      <button
        onClick={onConfirm}
        className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Confirmar Acción
      </button>
    </div>
  );
}
```

---

### 3.6. Vitest + React Testing Library
* **Descripción:** Vitest es el motor de ejecución de pruebas ultrarrápido compatible con ESM/Vite; React Testing Library es la librería estándar para simular la interacción del usuario sobre el DOM virtual.
* **Para qué se usa:** Para verificar que los componentes funcionan tal y como los percibe el usuario final (comprobando textos visibles, roles accesibles y clicks), en lugar de probar detalles de implementación interna.
* **Cómo se usa:**

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ItemCard } from './ItemCard';

describe('ItemCard', () => {
  it('debe emitir el callback onRemove al pulsar el botón de eliminar', async () => {
    const handleRemove = vi.fn();
    const item = { id: 'item-1', label: 'Comprar pan' };

    render(
      <ItemCard
        item={item}
        onSelect={vi.fn()}
        onRemove={handleRemove}
      />
    );

    // 1. Comprobar que el texto del item aparece en pantalla
    expect(screen.getByText('Comprar pan')).toBeInTheDocument();

    // 2. Simular click del usuario en el botón "Eliminar"
    const deleteButton = screen.getByRole('button', { name: /eliminar/i });
    await userEvent.click(deleteButton);

    // 3. Verificar que la función del padre fue invocada con el ID correcto
    expect(handleRemove).toHaveBeenCalledWith('item-1');
  });
});
```

---

## 4. 🧩 Conceptos Clave: Flujo de Datos, Funciones y Hooks

---

### A. Paso de Funciones y Devolución de Datos (Hijo ➡️ Padre)

En React, un componente hijo **nunca altera directamente el estado de su padre**. Para devolver información o notificar eventos, el padre le pasa al hijo una **función callback como prop**. El hijo ejecuta la función enviando los datos como argumentos.

```tsx
// 1. Definición de tipos de datos y del contrato del hijo
export interface Task {
  readonly id: string;
  readonly title: string;
  readonly completed: boolean;
}

// Props del componente hijo: Define qué callbacks acepta
interface TaskItemProps {
  readonly task: Task;
  readonly onToggle: (taskId: string) => void;         // Notifica cambio simple
  readonly onUpdateTitle: (taskId: string, newTitle: string) => void; // Devuelve datos al padre
  readonly onDelete: (taskId: string) => void;
}

// 2. Componente Hijo: Presentación e invocación de callbacks
export function TaskItem({ task, onToggle, onUpdateTitle, onDelete }: TaskItemProps) {
  return (
    <div className="flex items-center justify-between p-3 border rounded">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)} // Dispara la función recibida
      />
      
      <input
        type="text"
        value={task.title}
        onChange={(e) => onUpdateTitle(task.id, e.target.value)} // Devuelve el nuevo texto
      />

      <button onClick={() => onDelete(task.id)} className="text-red-500">
        Eliminar
      </button>
    </div>
  );
}

// 3. Componente Padre: Dueño de la verdad (Estado) y de la lógica de actualización
export function TaskList() {
  const [tasks, setTasks] = React.useState<Task[]>([
    { id: '1', title: 'Aprender React 19', completed: false },
    { id: '2', title: 'Dominar Custom Hooks', completed: true },
  ]);

  // Manejador que recibe el evento del hijo
  const handleToggle = (taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  // Manejador que recibe el nuevo valor retornado por el hijo
  const handleUpdateTitle = (taskId: string, newTitle: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === taskId ? { ...t, title: newTitle } : t))
    );
  };

  const handleDelete = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== taskId));
  };

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={handleToggle}
          onUpdateTitle={handleUpdateTitle}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}
```

> 💡 **Regla de oro de diseño:** Nombra las props de eventos con el prefijo `on` (`onToggle`, `onSelect`) y las funciones manejadoras del padre con `handle` (`handleToggle`, `handleSelect`).

---

### B. Custom Hooks con Estado Propio (Encapsular Lógica Reutilizable)

Un **Custom Hook** es una función de JavaScript cuyo nombre empieza por `use` y que puede invocar otros hooks de React (`useState`, `useEffect`, etc.). Permite extraer lógica de estado para que múltiples componentes la compartan sin duplicar código.

#### Ejemplo: `useCounter` con límites y controles
```typescript
import { useState, useCallback } from 'react';

interface UseCounterOptions {
  min?: number;
  max?: number;
  step?: number;
}

export function useCounter(initialValue: number = 0, options: UseCounterOptions = {}) {
  const { min = -Infinity, max = Infinity, step = 1 } = options;
  const [count, setCount] = useState<number>(initialValue);

  const increment = useCallback(() => {
    setCount((prev) => Math.min(prev + step, max));
  }, [step, max]);

  const decrement = useCallback(() => {
    setCount((prev) => Math.max(prev - step, min));
  }, [step, min]);

  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);

  return { count, increment, decrement, reset, isMin: count === min, isMax: count === max };
}
```

---

### C. Patrón Canónico: Contexto + Provider + Custom Hook Seguro

**Context API** resuelve el problema del *Prop Drilling* (pasar props a través de 5 niveles de componentes que no las usan).  
Para usarlo de forma profesional con TypeScript, se aplica el **patrón de Provider con Hook Seguro (*Safe Hook*)**, que previene consumir el contexto fuera de su árbol:

#### 1. Definición del Contexto y del Provider (`AuthContext.tsx`)
```tsx
import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';

// 1. Tipos de dominio
export interface User {
  readonly id: string;
  readonly email: string;
  readonly name: string;
}

// 2. Contrato público del contexto
interface AuthContextValue {
  readonly user: User | null;
  readonly isAuthenticated: boolean;
  readonly login: (email: string, name: string) => void;
  readonly logout: () => void;
}

// 3. Crear el contexto (iniciado en null para obligar al Provider)
const AuthContext = createContext<AuthContextValue | null>(null);

// 4. Provider que envuelve a la aplicación o sección
interface AuthProviderProps {
  readonly children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, name: string) => {
    // Simulación de login seguro
    setUser({ id: crypto.randomUUID(), email, name });
  };

  const logout = () => {
    setUser(null);
  };

  // Memoizar el valor del contexto para evitar re-renders innecesarios en consumidores
  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      login,
      logout,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 5. Custom Hook Seguro (Fail-Fast): Lanza error claro si se usa fuera del Provider
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser utilizado estrictamente dentro de un <AuthProvider>');
  }
  return context;
}
```

#### 2. Consumo en Componentes (`Navbar.tsx` y `LoginForm.tsx`)
```tsx
import { useAuth } from './AuthContext';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth(); // ✅ Consumo limpio en 1 línea

  return (
    <header className="flex justify-between p-4 bg-slate-900 text-white">
      <span className="font-bold">Mi Aplicación</span>
      {isAuthenticated && user ? (
        <div className="flex items-center gap-4">
          <span>Hola, {user.name}</span>
          <button onClick={logout} className="px-3 py-1 bg-red-600 rounded">
            Salir
          </button>
        </div>
      ) : (
        <span>No identificado</span>
      )}
    </header>
  );
}
```

---

## 5. 🚫 Anti-patrones y Errores Frecuentes en React

| Anti-patrón | Por qué es dañino | Solución Moderna |
| :--- | :--- | :--- |
| **Mutación directa de estado** (`state.push(item)`) | React compara por referencia. Si mutas el array u objeto existente, la referencia no cambia y el componente **no se repinta**. | Crear siempre copias nuevas inmutables: `setState(prev => [...prev, item])`. |
| **`useEffect` para derivar estado** | Provoca doble renderizado y bugs de sincronización (un render con valor viejo y otro con valor nuevo). | Calcular los valores en el cuerpo de la función durante el render: `const fullName = `${first} ${last}`;`. Si es pesado, usar `useMemo`. |
| **`useEffect` para pedir datos a APIs** | Causa peticiones duplicadas (React StrictMode), carreras de peticiones (*race conditions*) y cero cacheo. | Usar **TanStack Query** (`useQuery`) o Server Components en React 19. |
| **Prop Drilling excesivo (> 3 niveles)** | Acopla componentes intermedios que no necesitan esos datos, haciendo el código frágil ante refactors. | Usar Context API (para datos globales poco frecuentes) o Zustand (para estado de cliente dinámico). |
| **Olvidar la prop `key` única y estable** | Usar índices de array (`key={index}`) al reordenar o filtrar provoca que React confunda los nodos del DOM interno. | Usar siempre IDs únicos y deterministas (`key={item.id}`). |

---

## 6. 📚 Recursos Oficiales y Referencias

* [Documentación Oficial de React (react.dev)](https://react.dev)
* [TanStack Query Oficial (Gestión de Server State)](https://tanstack.com/query/latest)
* [Zustand Documentation](https://zustand-demo.pmnd.rs)
* [React Hook Form](https://react-hook-form.com)
* [Shadcn UI (Componentes Radix + Tailwind)](https://ui.shadcn.com)
* [TypeScript Cheatsheet para React (react-typescript-cheatsheet)](https://react-typescript-cheatsheet.netlify.app)
