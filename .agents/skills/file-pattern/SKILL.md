---
name: Project File Pattern
description: Apply modern web design aesthetics and best practices
---
# Project File Pattern Skill

When working on project remember the file pattern and add and modify the files according to this tree diagram:

1.**Tree Diagram**: 


src/
│
├── app/                                  # 🔥 ROUTING + LAYOUT LAYER (Next.js core)
│   ├── layout.tsx                        # 🌍 Global layout (wraps entire app)
│   ├── page.tsx                          # 🏠 Home route UI
│   ├── loading.tsx                       # ⏳ Global loading state
│   ├── error.tsx                         # ❌ Global error boundary
│   ├── not-found.tsx                     # 🚫 404 page
│
│   ├── providers/                        # 🔌 Global Providers (client-side setup)
│   │   ├── index.tsx                     # 🔗 Combine all providers
│   │   ├── query-provider.tsx            # ⚡ React Query provider (API caching)
│   │   └── theme-provider.tsx            # 🎨 Theme setup
│
│   ├── (auth)/                           # 🔐 AUTH ROUTES GROUP (no URL change)
│   │   ├── layout.tsx                    # 🧱 Auth layout
│   │   ├── login/page.tsx                # 🔑 Login page
│   │   ├── register/page.tsx             # 📝 Register page
│   │   └── forgot-password/page.tsx      # 🔄 Reset password
│
│   ├── (dashboard)/                      # 📊 PROTECTED APP AREA
│   │   ├── layout.tsx                    # 🧱 Dashboard layout (sidebar, navbar)
│   │
│   │   ├── board/                        # 📌 Board route
│   │   │   ├── page.tsx                  # 🧩 Board UI entry
│   │   │   ├── loading.tsx               # ⏳ Board loading
│   │   │   └── error.tsx                 # ❌ Board error handling
│   │
│   │   ├── chat/page.tsx                 # 💬 Chat feature route
│   │   ├── analytics/page.tsx            # 📈 Analytics route
│   │   ├── users/page.tsx                # 👤 Users route
│   │   └── settings/page.tsx             # ⚙️ Settings route
│
│   └── api/                              # 🔁 BFF LAYER (backend inside Next.js)
│       ├── auth/route.ts                 # 🔐 Auth APIs
│       ├── tasks/route.ts                # 📌 Task APIs
│       └── users/route.ts                # 👤 User APIs
│
├── features/                             # 🔥 CORE BUSINESS LOGIC (MAIN LAYER)
│
│   ├── auth/                             # 🔐 AUTH FEATURE (mini app)
│   │   ├── components/                   # 🎨 UI (forms, buttons)
│   │   ├── hooks/                        # 🧠 Logic (login, register)
│   │   ├── api/                          # 🌐 API calls (login/register)
│   │   ├── store/                        # 🗂️ Auth state (Zustand)
│   │   ├── types/                        # 🧾 Types
│   │   ├── utils/                        # 🛠️ Validators/helpers
│   │   └── index.ts                      # 🚪 Public API (entry point)
│
│   ├── board/                            # 📌 BOARD FEATURE
│   │   ├── components/                   # 🎨 UI (Board, TaskCard)
│   │   ├── hooks/                        # 🧠 Logic (fetch/update tasks)
│   │   ├── api/                          # 🌐 Backend calls (CRUD)
│   │   ├── store/                        # 🗂️ Local state
│   │   ├── types/                        # 🧾 Task types
│   │   ├── utils/                        # 🛠️ Sorting helpers
│   │   └── index.ts                      # 🚪 Feature public API
│
│   ├── chat/                             # 💬 CHAT FEATURE
│   │   ├── components/                   # UI
│   │   ├── hooks/                        # socket logic
│   │   ├── api/                          # messages API
│   │   ├── store/                        # chat state
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│
│   ├── analytics/                        # 📈 ANALYTICS FEATURE
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│
│   └── users/                            # 👤 USERS FEATURE
│       ├── components/
│       ├── hooks/
│       ├── api/
│       ├── store/
│       ├── types/
│       ├── utils/
│       └── index.ts
│
├── shared/                               # 🔁 REUSABLE (NO BUSINESS LOGIC)
│   ├── components/
│   │   ├── ui/                           # 🎨 Generic UI (Button, Input)
│   │   ├── layout/                       # 🧱 Navbar, Sidebar
│   │   └── feedback/                     # ⚠️ Loader, Error UI
│   │
│   ├── hooks/                            # 🔄 Reusable hooks
│   ├── utils/                            # 🛠️ Helpers
│   ├── constants/                        # 📌 App constants
│   └── types/                            # 🧾 Shared types
│
├── lib/                                  # 🔧 CORE CONFIG / INFRASTRUCTURE
│   ├── react-query/                      # ⚡ Query client config
│   ├── auth/                             # 🔐 Auth config
│   ├── db/                               # 🗄️ Database client
│   ├── socket/                           # 🔌 Socket setup
│   ├── fetcher.ts                        # 🌐 Custom fetch logic
│   └── utils.ts
│
├── services/                             # 🌍 EXTERNAL SERVICES
│   ├── api-client.ts                     # 🌐 Axios instance (interceptors)
│   ├── websocket.ts                      # 🔌 WebSocket handler
│   └── analytics.ts                      # 📊 Tracking tools
│
├── store/                                # 🧠 GLOBAL STATE (app-wide)
│   ├── authStore.ts                      # 🔐 Auth global state
│   └── uiStore.ts                        # 🎛️ UI global state
│
├── styles/                               # 🎨 GLOBAL STYLES
│   ├── globals.css
│   └── tailwind.css
│
├── middleware.ts                         # 🛡️ AUTH / ROUTE GUARD
│
└── types/                                # 🌍 GLOBAL TYPES
    └── index.ts


