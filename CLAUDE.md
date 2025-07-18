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

## Code Style

Project uses Prettier for formatting. Run `npm run format` to format Vue and JS files in src/.