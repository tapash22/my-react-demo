# My React Demo

My React Demo is a React 19 + TypeScript finance dashboard and component practice project. It combines a protected dashboard, reusable UI components, charts, Redux state management, local authentication, 3D/animation examples, CRUD API examples, and responsive settings views.

## Features

- User login with browser local storage
- Protected and public route groups
- Responsive dashboard sidebar and header
- Light and dark themes
- Custom primary/accent color selection
- Budget, expense, saving-goal, account, report, referral, and settings views
- Chart.js doughnut, line, and label charts
- React Three Fiber and GSAP-based visual examples
- Redux Toolkit slices and RTK Query CRUD APIs
- Reusable cards, dialogs, tabs, tables, dropdowns, alerts, loaders, toasts, and forms
- Mobile notification modal and desktop notification dropdown
- Breadcrumb and route-based scroll/animation behavior
- Settings tabs persisted in local storage
- Demo item CRUD with local storage persistence

## Technology Stack

| Area | Technology |
|---|---|
| UI | React 19, React DOM 19 |
| Language | TypeScript 5.9 |
| Build tool | Vite 7 |
| Routing | React Router DOM 7 |
| State | Redux Toolkit, React Redux |
| Async/API state | RTK Query |
| Styling | Tailwind CSS 4, custom CSS |
| Charts | Chart.js, react-chartjs-2 |
| Animation | GSAP, Framer Motion |
| 3D | Three.js, React Three Fiber, Drei |
| Icons | React Icons |
| Fonts | Inter via @fontsource/inter |

## Application Flow

1. `src/main.tsx` mounts the application.
2. Providers are initialized in this order:
   - Redux `Provider`
   - `BrowserRouter`
   - `ThemeProvider`
   - `UserProvider`
   - `ToastProvider`
3. `MouseGlow` is rendered globally.
4. `AppRoutes` selects public or protected routes.
5. Authentication is read from `localStorage.auth`.
6. `PublicRoute` allows `/`, `/login`, and `/demo` only when unauthenticated.
7. `ProtectedRoute` allows `/dashboard/*` only when authenticated.
8. Successful login calls `login()`, saves the user in `UserProvider`, displays a success toast, and navigates to `/dashboard`.
9. The dashboard layout renders the sidebar, header, breadcrumbs, scroll container, and nested route through `<Outlet />`.
10. Route changes scroll the dashboard content area back to the top and run page transition animations.
11. Logout removes the authentication key and navigates to `/login`.

## Routes

### Public routes

| Path | View |
|---|---|
| `/` | Login |
| `/login` | Login |
| `/demo` | Demo |

### Protected dashboard routes

| Path | View |
|---|---|
| `/dashboard/home` | Dashboard overview |
| `/dashboard/budget-planning` | Budget planning |
| `/dashboard/expenses` | Expense management |
| `/dashboard/saving-goals` | Saving goals |
| `/dashboard/account-card` | Account card |
| `/dashboard/reports` | Reports |
| `/dashboard/settings` | Account/app settings |
| `/dashboard/referrals` | Referrals |
| `/dashboard/gallery` | 3D/visual gallery |

The `/dashboard` path redirects to `/dashboard/home`.

## Main Views

- **Home:** Welcome card, summary status cards, quick links, charts, recent activity, budget overview, transactions, and saving plans.
- **Budget Planning:** Budget planning UI and budget data.
- **Expenses:** Expense data and transaction-related UI.
- **Saving Goals:** Saving-plan overview and goal data.
- **Account Card:** Account information and card components.
- **Reports:** Financial report charts and metrics.
- **Referrals:** Referral information and links.
- **Settings:** Profile, app, security, help, and resources tabs. The active tab is stored in local storage.
- **Gallery:** 3D and interactive visual experience.

## State Management

### Redux Toolkit

The global store is defined in `src/store.ts` and contains:

- Counter slice
- Users slice
- Users RTK Query API
- Posts RTK Query API
- Photos RTK Query API

The generic CRUD API factory in `src/features/crudapi/createCrudApi.ts` provides:

- Get all
- Get by ID
- Create
- Update
- Delete
- Base64/image upload mutation
- Cache tags and automatic refetch invalidation

The default API base URL is `http://localhost:3001/`.

### Context and reducers

- `ThemeProvider` manages light/dark mode and runtime theme colors.
- `UserProvider` manages login user data and user updates.
- `ToastProvider` manages toast messages and their progress animation.
- `useReducer` examples manage item CRUD and practice data.
- Browser local storage is used for authentication, user data, settings tab selection, and demo items.

## Authentication

Authentication is intentionally local/demo-oriented:

- `login()` sets `auth=true`.
- `logout()` removes `auth`.
- `useAuth()` reads the `auth` key.
- User form data is saved in `localStorage.user`.
- The user reducer restores the user from local storage at startup.

This project does not include a production authentication server or security mechanism.

## Project Structure

```text
src/
  animations/                 GSAP, parallax, and 3D scroll helpers
  assets/                     Images and shared TypeScript types
  components/
    3D/                       React Three Fiber components
    alert/                    Confirmation and error UI
    cards/                    Dashboard and information cards
    chart/                    Chart setup and chart components
    form/                     Login and item forms
    header/                   Sidebar and header
    hooks/                    Custom application hooks
    layout/                   Page and container layouts
    practice/                 Cart and React practice examples
    theme/                    Theme provider
    toaster/                  Toast provider and hook
  features/
    advance_redux_uses/       RTK Query and advanced Redux examples
    crudapi/                  Generic CRUD API factory
    users/                    Redux users slice
    onboarding/               Tour, modal, tooltip, and onboarding UI
  practice/                   GSAP and 3D practice pages
  reducer/                    useReducer examples
  routes/                     Authentication route guards
  store/                      Static dashboard and settings data
  utils/                      Formatting and shared helper functions
  views/auth/                 Public and dashboard pages
  App.tsx                     Standalone item/cart CRUD demo
  main.tsx                    Application entry point and providers
  store.ts                    Redux store configuration
public/
  db.json                     Local JSON Server data
  image/                      Publicly served images
dist/                         Generated production build
```

## Setup

### Requirements

- Node.js
- npm

### Install dependencies

```powershell
npm install
```

### Start the development server

```powershell
npm run dev
```

Vite is configured to use:

- URL: `http://localhost:5173`
- Strict port: enabled
- Browser: opens automatically

### Build for production

```powershell
npm run build
```

The generated production files are placed in `dist/`.

### Preview the production build

```powershell
npm run preview
```

The preview server uses port `5000`.

### Run ESLint

```powershell
npm run lint
```

## Local API Setup

Some RTK Query examples use `http://localhost:3001/`. A JSON Server instance can be started against the included data file:

```powershell
npx json-server --watch public/db.json --port 3001
```

If `json-server` is not available globally or through the project, install it before starting:

```powershell
npm install --save-dev json-server
```

## Styling

- Tailwind CSS is loaded through the Vite plugin.
- Global styles and theme variables are defined in `src/index.css`, `src/index2.css`, and `src/App.css`.
- Components use CSS variables such as `--background`, `--foreground`, `--surface`, `--border`, and `--sidebar-active-bg`.
- The theme provider toggles the `dark` class on the document root.
- Runtime theme overrides use `--<theme-key>-override` CSS custom properties.

## Component Examples

The repository includes reusable and educational implementations for:

- Forms and validation
- Login and item reducers
- Product/cart state
- Dialog and confirmation dialogs
- Tables and pagination
- Tabs and animated toggles
- Dropdowns and profile cards
- Search inputs
- Notifications and toasts
- Circular and linear progress bars
- Doughnut, line, and labeled charts
- GSAP transitions and morph effects
- Three.js scenes and scroll synchronization
- Mouse glow and parallax effects
- Memo, ref, debounce, and transition examples
- Redux counter, users, posts, and photos examples

## Important Implementation Notes

- `src/main.tsx` is the active application entry point.
- `src/App.tsx` is a standalone React/CRUD/cart practice demo and is not mounted by `src/main.tsx`.
- Routing uses React lazy loading; routes display `Loader` as a Suspense fallback.
- Dashboard route transitions run based on `location.pathname`.
- The sidebar is fixed on mobile and relative on desktop.
- Settings content persists only the active tab index.
- Theme choice and runtime theme colors are in-memory and are reset when the page reloads.
- Static demo data is primarily maintained in `src/store/*.ts`.
- Public images are in `public/image/`; imported images are in `src/assets/`.
- The production build uses relative asset paths through `base: "./"` in `vite.config.ts`.

## Development Guidelines

- Put reusable UI in `src/components/`.
- Put route-level pages in `src/views/`.
- Put shared application data in `src/store/`.
- Put Redux and RTK Query logic in `src/features/`.
- Put reusable pure helpers in `src/utils/`.
- Use existing page layout components for consistent dashboard structure.
- Use existing theme CSS variables instead of hardcoded colors.
- Use lazy imports for top-level dashboard views.
- Add route guards in `src/routes/AuthRoutes.tsx` and route definitions in `src/views/auth/AppRoutes.tsx`.
- Update this README whenever routes, state structure, setup commands, or major project flows change.
