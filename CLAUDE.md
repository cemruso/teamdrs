# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Development**: `pnpm dev` - Start Next.js development server
- **Build**: `pnpm build` - Build the application for production
- **Start**: `pnpm start` - Start production server

## Architecture

This is a Next.js 13+ portfolio/marketing site for Untethered AI Labs using the App Router with TypeScript and Tailwind CSS v4.

### Key Structure

- **App Router**: Uses Next.js App Router (`app/` directory) with layout.tsx as root layout
- **Agents System**: Core business logic centers around AI agent products defined in `app/data/agents.ts`
- **Blog**: MDX-based blog with custom components in `app/blog/` using `next-mdx-remote`
- **Components**: React components in `app/components/` with shadcn/ui integration
- **Styling**: Tailwind CSS v4 with theme system supporting dark/light mode via `next-themes`

### Content Management

- **Agents**: Defined in `app/data/agents.ts` with slug-based routing (`/agents/[slug]`)
- **Blog Posts**: MDX files in `app/blog/posts/` with frontmatter metadata parsed by `app/blog/utils.ts`
- **Static Assets**: Images stored in `app/assets/images/` and `public/`

### Key Dependencies

- Next.js (canary), React 18
- Tailwind CSS v4 (alpha), shadcn/ui components
- MDX support via `next-mdx-remote` with syntax highlighting (`sugar-high`)
- Theme management with `next-themes`
- Analytics via Vercel Analytics and Speed Insights
- Geist font family

### Path Aliases

- `@/*` maps to project root (configured in tsconfig.json)
- Components alias: `@/app/components`
- Utils alias: `@/lib/utils`

### Routing

- Home: Agent showcase and company description
- `/agents` - Agent listings
- `/agents/[slug]` - Individual agent pages
- `/blog` - Blog post listings
- `/blog/[slug]` - Individual blog posts
- `/about` - About page