# Business Process Documentation Tool - Development Guide

## Project Overview

An AI-powered web application that helps teams document business processes through an interactive wizard, generating professional SOPs and swim lane diagrams.

**Live Development Server**: http://localhost:3000

---

## Tech Stack

### Core Framework
- **Next.js 14+** (App Router) with TypeScript
- **React 18+** with Server and Client Components
- **Tailwind CSS** for styling
- **shadcn/ui** component library

### State Management & Forms
- **Zustand** - Lightweight state management for wizard
- **React Hook Form** - Form handling with validation
- **Zod** - Schema validation

### Database & ORM
- **Prisma** - Type-safe ORM
- **PostgreSQL** - Primary database (schema ready, not yet connected)

### AI Integration (Planned)
- **Anthropic Claude** (Haiku for quick tasks, Sonnet for analysis)
- **Vercel AI SDK** - Framework-agnostic AI integration

### Document Generation (Planned)
- **Mermaid.js** - Diagram generation
- **docx** library - Word document export
- Native Markdown generation

---

## Project Structure

```
business-process-analyzer/
├── prisma/
│   └── schema.prisma          # Database schema with Process, ProcessStep, Role models
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with custom fonts
│   │   ├── page.tsx           # Landing page (beautiful, animated)
│   │   ├── globals.css        # Global styles + custom color scheme
│   │   ├── dashboard/
│   │   │   └── page.tsx       # Dashboard (empty state, ready for data)
│   │   └── process/
│   │       └── new/
│   │           └── page.tsx   # Process wizard entry point
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   └── process-wizard/
│   │       ├── WizardContainer.tsx    # Main wizard wrapper with progress
│   │       ├── BasicInfoStep.tsx      # Step 1: Name & description
│   │       ├── RolesStep.tsx          # Step 2: Define roles
│   │       ├── ProcessStepsForm.tsx   # Step 3: Document steps
│   │       └── ReviewStep.tsx         # Step 4: Preview & export
│   ├── store/
│   │   └── processWizardStore.ts      # Zustand store for wizard state
│   ├── types/
│   │   ├── process.ts         # TypeScript interfaces for processes
│   │   └── ai.ts              # TypeScript interfaces for AI integration
│   └── lib/
│       └── prisma.ts          # Prisma client singleton
├── .env                       # Environment variables (DATABASE_URL)
└── package.json
```

---

## Design System

### Typography
- **Display Font**: Playfair Display (serif) - Used for headlines
- **Body Font**: DM Sans (sans-serif) - Used for UI and body text

### Color Palette (Light Mode)
```css
--background: oklch(0.98 0.005 85)      /* Warm cream */
--foreground: oklch(0.25 0.04 250)      /* Deep navy */
--primary: oklch(0.28 0.06 250)         /* Navy primary */
--accent: oklch(0.70 0.15 65)           /* Warm amber */
--secondary: oklch(0.75 0.12 70)        /* Gold secondary */
--muted: oklch(0.95 0.01 85)            /* Subtle warm gray */
--card: oklch(0.995 0.003 85)           /* Warm white cards */
--border: oklch(0.90 0.01 85)           /* Soft borders */
```

### Key Design Principles
1. **Editorial Flair**: Professional but not sterile
2. **Generous Whitespace**: Clean, breathable layouts
3. **Purposeful Animation**: Smooth transitions that enhance UX
4. **Warm Neutrals**: Avoiding harsh whites and pure blacks
5. **Distinctive Branding**: Custom animated flow diagram background

---

## Database Schema

### Process Model
```prisma
model Process {
  id          String   @id @default(cuid())
  name        String
  description String   @db.Text
  processType String?  // e.g., "Manufacturing", "Service Delivery"
  industry    String?  // e.g., "Healthcare", "SaaS"
  complexity  String?

  steps       ProcessStep[]
  roles       Role[]

  aiRefinementCount Int @default(0)

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

### ProcessStep Model
```prisma
model ProcessStep {
  id          String   @id @default(cuid())
  processId   String
  stepNumber  Int
  name        String
  description String   @db.Text
  roleId      String?
  duration    String?
  resources   String?  @db.Text
  dependsOn   String[] // Array of step IDs

  // AI tracking
  originalText    String?  @db.Text
  aiRefinedText   String?  @db.Text
  aiSuggestions   Json?

  @@unique([processId, stepNumber])
}
```

### Role Model
```prisma
model Role {
  id          String   @id @default(cuid())
  processId   String
  name        String
  department  String?
  steps       ProcessStep[]

  @@unique([processId, name])
}
```

---

## State Management (Zustand Store)

### ProcessWizardStore
Location: `src/store/processWizardStore.ts`

**State Shape**:
```typescript
{
  currentStep: number;           // 0-3 (wizard step index)
  processData: {
    name: string;
    description: string;
    processType?: string;
    industry?: string;
  };
  steps: ProcessStepInput[];     // Array of process steps
  roles: RoleInput[];            // Array of roles
  aiContext: AIContext;          // AI suggestion context
}
```

**Key Actions**:
- `setCurrentStep(step)` - Navigate wizard
- `updateProcessData(data)` - Update process metadata
- `addRole(role)` / `updateRole(id, role)` / `removeRole(id)` - Manage roles
- `addStep(step)` / `updateStep(id, step)` / `removeStep(id)` - Manage steps
- `reorderSteps(startIndex, endIndex)` - Reorder steps (for future drag-drop)
- `reset()` - Clear wizard state

---

## User Flow

### Landing Page (`/`)
1. Hero section with animated flow diagram background
2. Feature showcase (3 cards)
3. "How It Works" section (3 steps)
4. Final CTA section
5. Footer

**CTAs**:
- "Start Documenting" → `/process/new`
- "Dashboard" → `/dashboard`

### Process Wizard (`/process/new`)

#### Step 1: Basic Info
- **Required**: Process name (min 3 chars)
- **Required**: Description (min 10 chars)
- **Optional**: Process type (dropdown)
- **Optional**: Industry (text input)
- **Validation**: React Hook Form + Zod

#### Step 2: Roles
- Add roles with name + optional department
- Dynamic list with add/remove
- **Validation**: At least 1 role required to proceed
- Roles are used in Step 3 for assignment

#### Step 3: Process Steps
- **Main Form** (left 2/3):
  - Step name (required)
  - Description (required)
  - Assigned role (dropdown)
  - Duration (optional, e.g., "5 minutes")
  - Resources/tools (optional)
  - Add button creates new step
- **Steps List**:
  - Shows all added steps with step number
  - Displays handoff badges when role changes
  - Remove button for each step
  - Drag handle (ready for drag-drop implementation)
- **AI Sidebar** (right 1/3):
  - Shows placeholder for AI suggestions
  - Unlocks after 3+ steps added
  - Ready for Phase 2 AI integration

#### Step 4: Review
- **3 Tabs**:
  1. Overview - Full process summary
  2. Flow Chart - Placeholder for swim lane diagram
  3. Markdown Preview - Generated Markdown SOP
- **Actions**:
  - Export Markdown (placeholder)
  - Save Process (placeholder, shows success state)
  - Navigate to dashboard after save

### Dashboard (`/dashboard`)
- Empty state with CTA when no processes
- Grid of process cards (when data exists)
- "New Process" button → `/process/new`

---

## Current Implementation Status

### ✅ Completed (Phase 1 - MVP)
- [x] Next.js project setup with TypeScript
- [x] Prisma schema definition
- [x] TypeScript type definitions
- [x] Beautiful landing page with animations
- [x] Complete 4-step wizard UI
- [x] Zustand state management
- [x] Form validation (React Hook Form + Zod)
- [x] Handoff detection between roles
- [x] Markdown preview generation
- [x] Dashboard page (empty state)
- [x] shadcn/ui component integration
- [x] Custom color scheme and fonts
- [x] Responsive design (mobile-first)

### 🚧 Next Phase (Phase 2 - AI Integration)
- [ ] Database connection and migrations
- [ ] API routes for CRUD operations
- [ ] AI service implementation:
  - [ ] `/src/services/ai-service.ts`
  - [ ] `/src/services/ai-prompts.ts`
- [ ] AI endpoints:
  - [ ] POST `/api/ai/refine` - Step description refinement
  - [ ] POST `/api/ai/suggest-steps` - Missing step detection
  - [ ] POST `/api/ai/detect-handoffs` - Implicit handoff identification
- [ ] Real-time AI suggestions in wizard
- [ ] Debounced AI calls (1.5s delay)
- [ ] AI response caching

### 📅 Future Phases

#### Phase 3 - Exports & Visualization
- [ ] Markdown exporter service
- [ ] DOCX exporter (using `docx` library)
- [ ] Swim lane diagram generation (Mermaid.js)
- [ ] Export API endpoints
- [ ] Download functionality

#### Phase 4 - Advanced Features
- [ ] Process templates library
- [ ] Drag-and-drop step reordering
- [ ] Search and filtering
- [ ] Process analytics
- [ ] Collaboration features
- [ ] Authentication (NextAuth.js)

---

## Environment Setup

### Required Environment Variables

Create `.env.local` in root directory:

```env
# Database (PostgreSQL)
DATABASE_URL="postgresql://user:password@localhost:5432/process_doc"

# AI Provider (when implementing Phase 2)
ANTHROPIC_API_KEY="sk-ant-..."

# Optional: Alternative AI provider
OPENAI_API_KEY="sk-..."

# Next.js
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Database Setup

1. **Start PostgreSQL** (local or cloud service like Supabase)

2. **Update DATABASE_URL** in `.env`

3. **Run Prisma migrations**:
```bash
cd business-process-analyzer
npx prisma generate
npx prisma migrate dev --name init
```

4. **View database** (optional):
```bash
npx prisma studio
```

---

## Development Commands

### Start Development Server
```bash
cd business-process-analyzer
npm run dev
```
Visit: http://localhost:3000

### Database Commands
```bash
# Generate Prisma Client
npx prisma generate

# Create migration
npx prisma migrate dev --name <migration_name>

# Open Prisma Studio (database GUI)
npx prisma studio

# Reset database (warning: deletes all data)
npx prisma migrate reset
```

### Build & Deploy
```bash
# Production build
npm run build

# Start production server
npm run start
```

---

## AI Integration Strategy (Phase 2)

### AI Touchpoints

1. **Step Description Refinement** (Real-time, debounced 1.5s)
   - Model: Claude Haiku (fast, cost-effective)
   - Trigger: User types in step description
   - UI: Suggestion appears in sidebar with "Apply" button
   - Endpoint: `POST /api/ai/refine`

2. **Missing Step Detection** (On-demand)
   - Model: Claude Sonnet (better analysis)
   - Trigger: User clicks "Check for missing steps" (after 3+ steps)
   - UI: Cards showing suggested steps with "Insert after Step X"
   - Endpoint: `POST /api/ai/suggest-steps`

3. **Handoff Identification** (Automatic)
   - Algorithmic: Detect role changes between steps
   - AI Enhancement: Identify implicit handoffs in text
   - Model: Claude Haiku
   - Endpoint: `POST /api/ai/detect-handoffs`

### AI Prompt Templates

Location: `src/services/ai-prompts.ts` (to be created)

Example structure:
```typescript
export const AI_PROMPTS = {
  refineStepDescription: (stepText: string, context: AIContext) => `
    You are helping document a business process...
    [Structured prompt template]
  `,

  suggestMissingSteps: (processData, steps) => `
    Analyze this process and identify missing steps...
    [Structured prompt template]
  `,

  identifyHandoffs: (steps, roles) => `
    Identify role transitions (handoffs) in this process...
    [Structured prompt template]
  `
};
```

### Cost Optimization
- Debouncing (1.5s delay before API calls)
- Response caching for identical requests
- Model selection (Haiku for simple, Sonnet for complex)
- Rate limiting per session
- User control (AI suggestions are opt-in)

---

## API Routes (To Be Implemented)

### Process CRUD
```typescript
// GET /api/processes - List all processes
// POST /api/processes - Create new process
// GET /api/processes/[id] - Get single process
// PUT /api/processes/[id] - Update process
// DELETE /api/processes/[id] - Delete process
```

### AI Endpoints
```typescript
// POST /api/ai/refine - Refine step description
// POST /api/ai/suggest-steps - Suggest missing steps
// POST /api/ai/detect-handoffs - Detect handoffs
```

### Export Endpoints
```typescript
// GET /api/export/markdown/[id] - Export to Markdown
// GET /api/export/docx/[id] - Export to DOCX
// GET /api/export/diagram/[id] - Generate swim lane diagram
```

---

## Component Architecture

### Landing Page Components
- `page.tsx` - Main landing page
- Inline SVG for animated background
- Uses Button, Badge from shadcn/ui
- Custom CSS animations (fadeInUp, fadeInDown, drawLine)

### Wizard Components

#### WizardContainer
- Props: None (manages own state via Zustand)
- Features:
  - Progress indicator with 4 steps
  - Animated step circles with completion checkmarks
  - Sticky header with navigation
  - Tab-based step rendering
  - Back/Next navigation (mobile)

#### BasicInfoStep
- Props: `{ onNext: () => void }`
- Form: React Hook Form + Zod validation
- Fields: name*, description*, processType, industry
- Updates Zustand store on submit

#### RolesStep
- Props: `{ onNext, onBack }`
- Dynamic role list with add/remove
- Real-time validation (min 1 role)
- Generates unique IDs with nanoid

#### ProcessStepsForm
- Props: `{ onNext, onBack }`
- Complex layout: 2-column (main + sidebar)
- Features:
  - Add step form with all fields
  - Steps list with handoff detection
  - AI sidebar (placeholder)
  - Badge indicators for role, duration, resources

#### ReviewStep
- Props: `{ onBack }`
- 3 tabs: Overview, Flow Chart, Markdown
- Save/Export actions
- Success state with dashboard link

---

## Styling Conventions

### Tailwind Classes
- Use semantic color variables: `bg-background`, `text-foreground`, `border-border`
- Consistent spacing: `gap-4`, `space-y-6`, `p-6`
- Responsive: Mobile-first with `md:` and `lg:` breakpoints
- Animations: Use `animate-` utilities or custom `@keyframes`

### Font Classes
- Headlines: `font-serif` (Playfair Display)
- Body: `font-sans` (DM Sans, default)
- Weights: `font-medium`, `font-semibold`, `font-bold`

### Component Patterns
- Cards: `<Card className="p-6">` with hover effects
- Buttons: Size variants (`sm`, `default`, `lg`) with icons
- Badges: Semantic variants (`default`, `secondary`, `outline`)
- Inputs: Consistent height (`h-11`, `h-12`) for alignment

---

## Testing Strategy (Future)

### Unit Tests
- Zustand store actions
- Form validation schemas
- Utility functions

### Integration Tests
- Wizard flow (all 4 steps)
- API route handlers
- Database operations

### E2E Tests (Playwright/Cypress)
- Complete user journey: Landing → Wizard → Dashboard
- Export functionality
- AI suggestions integration

---

## Deployment

### Recommended Platform: Vercel

1. **Connect Repository**: Link GitHub repo to Vercel

2. **Environment Variables**: Add in Vercel dashboard:
   - `DATABASE_URL`
   - `ANTHROPIC_API_KEY`
   - `NEXT_PUBLIC_APP_URL`

3. **Database**: Use Vercel Postgres or external PostgreSQL (Supabase, Railway)

4. **Build Settings**: Auto-detected (Next.js)

5. **Deploy**: Push to main branch

### Production Checklist
- [ ] Database migrations run
- [ ] Environment variables configured
- [ ] API keys secured
- [ ] Error tracking (Sentry)
- [ ] Analytics (Vercel Analytics)
- [ ] Rate limiting implemented
- [ ] CORS configured

---

## Troubleshooting

### Common Issues

**Issue**: Wizard not advancing to next step
- **Fix**: Check form validation - all required fields must pass

**Issue**: Roles not showing in step dropdown
- **Fix**: Ensure at least 1 role added in Step 2

**Issue**: Prisma Client errors
- **Fix**: Run `npx prisma generate` after schema changes

**Issue**: Tailwind classes not applying
- **Fix**: Restart dev server, check `globals.css` imports

**Issue**: TypeScript errors in components
- **Fix**: Ensure Zustand store types match component expectations

---

## Performance Optimization

### Current Optimizations
- Font loading: `display: swap` to prevent FOIT
- Next.js Image component (ready to use)
- Code splitting via Next.js App Router
- CSS-only animations (no JS library overhead)

### Future Optimizations
- React Server Components for static content
- Streaming SSR for wizard pages
- Database query optimization (Prisma)
- AI response caching (Redis)
- CDN for static assets

---

## Accessibility

### Current Implementation
- Semantic HTML structure
- Keyboard navigation support (shadcn/ui)
- ARIA labels on interactive elements
- Focus management in wizard
- Color contrast meets WCAG AA

### Future Improvements
- Screen reader testing
- Focus trap in modals
- Skip navigation links
- Reduced motion preferences

---

## Contributing Guidelines

### Code Style
- TypeScript strict mode
- ESLint + Prettier configured
- Functional components with hooks
- Explicit return types for functions
- Descriptive variable names

### Commit Messages
```
feat: Add AI refinement for process steps
fix: Resolve wizard navigation bug
docs: Update claude.md with API routes
style: Format with Prettier
refactor: Extract step form logic
```

### Branch Strategy
- `main` - Production-ready code
- `develop` - Integration branch
- `feature/*` - New features
- `fix/*` - Bug fixes

---

## Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [Anthropic Claude API](https://docs.anthropic.com)

### Design Inspiration
- Editorial layouts and magazine design
- Professional SaaS applications
- Process documentation tools

---

## License & Credits

**Built with**:
- Next.js by Vercel
- shadcn/ui by shadcn
- Tailwind CSS
- Prisma
- AI capabilities by Anthropic

---

## Next Steps for Development

1. **Connect Database**:
   ```bash
   # Update .env with PostgreSQL URL
   npx prisma migrate dev --name init
   ```

2. **Implement Process API**:
   - Create `/api/processes/route.ts`
   - Add CRUD operations
   - Connect to Prisma

3. **Add AI Integration**:
   - Install Anthropic SDK
   - Create AI service layer
   - Implement refinement endpoint
   - Add suggestion UI in wizard

4. **Build Export Features**:
   - Markdown generator
   - DOCX exporter
   - Mermaid diagram renderer

5. **Deploy to Production**:
   - Push to Vercel
   - Configure environment
   - Test production build

---

**Last Updated**: 2025-12-07
**Version**: 1.0.0-beta (MVP Complete)
**Status**: Ready for Phase 2 (AI Integration)
