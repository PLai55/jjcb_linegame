# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start local development server (uses devlocal environment)
- `npm run preview` - Preview production build locally
- `npm run test:unit` - Run unit tests with vitest
- `npm run format` - Format code with prettier

## Build Commands

- `npm run build:dev` - Build for development environment
- `npm run build:qa` - Build for QA environment  
- `npm run build:uat` - Build for UAT environment (shared DB with prod)
- `npm run build:prod` - Build for production environment
- `npm run build:gs-dev` - Build for Gold Silver dev environment
- `npm run build:gs-qa` - Build for Gold Silver QA environment

## Architecture Overview

This is a Vue 3 + Vite gaming platform with two main sections:

### Application Structure
- **Official Landing Pages** (`/views/official/`) - Marketing site with game info, events, rankings
- **Game Lobby** (`/views/play-now/`) - Interactive gaming interface with chat, gifts, clubs

### Key Technical Patterns

**State Management (Pinia)**
- `useUserInfoStore.js` - Central user profile, authentication, coins, VIP status
- `chatServiceStore.js` - WebSocket chat functionality
- `clubStore.js` - Club/group management
- `useFriendStore.js` - Friend system

**API Layer**
- All API calls use centralized `fetchService.js` with axios
- Automatic token injection via request interceptors
- Structured API modules in `/api/` directory (account, game, gift, etc.)

**Routing Architecture**
- Two main layouts: `OfficialLayout` and `PlayNowLayout`
- Official routes: marketing pages, events, rankings
- Play-now routes: game lobby, chat, user management
- Route guards protect game lobby with authentication

**Component Organization**
- `components/official/` - Landing page components
- `components/play-now/` - Game lobby components
- `components/feedback/` - Popups, loading states
- `components/data-entry/` - Form inputs, buttons

### Environment Configuration

Multiple environment files support different deployment targets:
- `.env.devlocal` - Local development
- `.env.dev` - Development server
- `.env.qa` - QA environment
- `.env.uat` - UAT testing (production database)
- `.env.production` - Production

Each environment configures:
- API endpoints (`VITE_API_BASE_URL`)
- WebSocket chat (`VITE_CHAT_SERVICE_DOMAIN`)
- LINE Login integration (`VITE_LIFF_ID`, `VITE_LINE_CLIENT_ID`)
- Google Tag Manager (`VITE_GTM_ID`)

### Build System

Vite configuration includes:
- Dynamic HTML template selection (tracking vs base)
- Proxy configuration for `/api` routes
- Asset versioning with timestamps
- File renaming for deployment

### Key Features

**Authentication**
- LINE Login integration with LIFF
- Session-based authentication with tokens
- User profile management across official and game sections

**Gaming Features**
- Gift system with password protection
- Club/group functionality
- Friend system and chat
- VIP levels and rewards
- Payment integration

**Real-time Features**
- WebSocket chat system
- Live notifications
- Real-time coin updates

## Testing

Unit tests use vitest with Vue Test Utils. Run `npm run test:unit` to execute tests.

## Advanced Composables Architecture

This project uses sophisticated Vue 3 composables for state management and business logic:

**Core Game Management**
- `useGameManagement.js` - Central composable managing game lobby state with shallowReactive optimization
- Uses unified navigation pattern with `navigate('back'|'index')` strategy system
- Implements game caching with 5-minute TTL via `GameCache` class
- State is organized into logical groups: `searchState`, `uiState`, `gameState`

**Performance Optimizations**
- `shallowReactive` for state grouping without deep reactivity overhead
- `shallowRef` for large data arrays (game lists, provider menus)
- Debounced scroll operations and unified scroll utilities
- Memoized game filtering and search operations

**Utility Patterns**
- `utils/gameUtils.js` - Pure functions for game operations with built-in caching
- `utils/soundsManager.js` - Centralized audio management
- `utils/common.js` - Shared utilities including debounce functions

## Navigation Architecture

**Dual Layout System**
- `OfficialLayout` - Marketing pages with traditional navigation
- `PlayNowLayout` - Game lobby with complex state-dependent routing
- Authentication guards protect game lobby sections

**Game Lobby Navigation States**
- Main lobby (game categories sidebar)
- Provider menu (specific game provider view)  
- Search mode (overlay with filtered results)
- Navigation handled by unified `navigate()` function with strategy pattern

## State Management Patterns

**Pinia Store Architecture**
- `useUserInfoStore` - User profile, VIP status, coins, authentication state
- `chatServiceStore` - WebSocket chat with real-time messaging
- `clubStore` - Social features and group management
- All stores use reactive/ref patterns consistently

**Local Storage Integration**
- `useLocalStorage` composable for persistent client state
- Recent games tracking with LRU-style management
- Search history and user preferences

## Component Communication

**Parent-Child Patterns**
- Template refs passed to composables for DOM manipulation
- Event emission for cross-component actions (`@componentLoaded`, `@openChat`)
- Prop drilling minimized through composables

**Teleport Usage**
- Dynamic logo injection into header via `<Teleport to=".header-logo">`
- Popup system uses teleport for modal overlays

## Build and Environment Strategy

**Multi-Environment Support**
- 6 different build targets (dev, qa, uat, prod, gs-dev, gs-qa)
- Dynamic HTML template selection (tracking vs base)
- Environment-specific API endpoints and feature flags

**Asset Optimization**
- Timestamp-based versioning: `${version}-${MMddhhmmss}`
- Vite proxy for `/api` routes during development
- Optional bundle analysis tools (commented in vite.config.js)

## Code Style

Project uses Prettier for formatting. Run `npm run format` to format Vue and JS files in src/.

## Development Guidelines

**Composable Patterns**
- Use `shallowReactive` for grouping related state without deep watchers
- Implement cleanup functions in composables that manage resources
- Prefer strategy pattern over large conditional blocks in navigation

**Performance Considerations**
- Game lists use `shallowRef` due to large data sets
- Cache API responses with automatic TTL expiration
- Debounce scroll and search operations to prevent excessive DOM updates

**State Synchronization**
- Watch for state consistency between navigation modes
- Use `nextTick` for DOM-dependent operations after state changes
- Implement unified error handling across API calls