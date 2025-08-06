# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start the Next.js development server on http://localhost:3000
- `npm run build` - Build the production application
- `npm run start` - Start the production server (after build)
- `npm run lint` - Run ESLint to check code quality

## Architecture Overview

This is a Next.js 15 application using the App Router architecture with TypeScript and Tailwind CSS v4.

### Project Structure
- `app/` - Next.js App Router directory containing pages and layouts
  - `layout.tsx` - Root layout with Geist font configuration
  - `page.tsx` - Home page component
  - `globals.css` - Global Tailwind CSS styles
- `public/` - Static assets (SVG icons and images)

### Technology Stack
- **Framework**: Next.js 15.4.4 with App Router
- **Language**: TypeScript with strict mode enabled
- **Styling**: Tailwind CSS v4 with PostCSS
- **Fonts**: Geist Sans and Geist Mono from Google Fonts
- **Linting**: ESLint with Next.js config and TypeScript support

### Key Configuration
- TypeScript path alias `@/*` maps to project root
- ESLint uses Next.js core-web-vitals and TypeScript configs
- Tailwind CSS uses the new v4 PostCSS integration
- Next.js Image component configured for optimized image loading

### Development Notes
- The app uses React 19.1.0 with Next.js 15
- Components follow functional component patterns with TypeScript
- CSS classes use Tailwind utility-first approach
- Images are optimized using Next.js Image component with proper alt text

###Tasks
1. First think through the problem, read the codebase for relevant files, and then write a plan.
2. The plan should have a list of todo items that you can check off as you complete them
3. Before you begin working, check in with me and I will verify the plan.
4. Then, begin working on the todo items, marking them as complete as you go.
5. Please every step of the way just give me a high level explanation of what changes you made
6. Make every task and code change you do as simple as possible. We want to avoid making any massive or complex changes. Every change should impact as little code as possible. Everything is about simplicity.