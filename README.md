# Business Process Documentation Tool

Transform tribal knowledge into clear, professional SOPs with AI-powered guidance.

![Version](https://img.shields.io/badge/version-1.0.0--beta-blue)
![Next.js](https://img.shields.io/badge/Next.js-14+-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)

## 🎯 Overview

An AI-powered web application that guides teams through documenting business processes via an interactive wizard, automatically generating professional Standard Operating Procedures (SOPs) and swim lane diagrams.

**Live Development**: [http://localhost:3000](http://localhost:3000)

### ✨ Key Features

- 🧙 **Guided Wizard**: Step-by-step process capture with intelligent form validation
- 🤖 **AI Assistance**: Smart suggestions for missing steps and process improvements (Phase 2)
- 👥 **Role Management**: Track handoffs between team members and departments
- 📊 **Visual Diagrams**: Automatic swim lane diagram generation (Phase 3)
- 📝 **Multiple Exports**: Markdown, DOCX, and diagram formats
- 🎨 **Beautiful UI**: Professional, editorial-inspired design with custom animations

## 🚀 Quick Start

```bash
# Navigate to project directory
cd business-process-analyzer

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

Visit **http://localhost:3000** to see the application.

## 📖 Usage

### Creating Your First Process

1. **Landing Page** → Click "Start Documenting"
2. **Step 1 - Basic Info**:
   - Enter process name (e.g., "Customer Onboarding")
   - Describe the purpose and goal
   - Optionally categorize by type and industry
3. **Step 2 - Define Roles**:
   - Add team members or departments (e.g., "Sales Rep", "Support Manager")
   - Include optional department names
4. **Step 3 - Document Steps**:
   - Add each process step sequentially
   - Assign roles to identify handoffs
   - Include duration estimates and required resources
   - View automatic handoff detection
5. **Step 4 - Review & Export**:
   - Preview your complete process
   - View generated Markdown
   - Save or export documentation

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State**: Zustand for wizard state management
- **Forms**: React Hook Form + Zod validation
- **Database**: Prisma ORM + PostgreSQL (ready for Phase 2)
- **AI**: Anthropic Claude integration planned
- **Fonts**: Playfair Display (serif) + DM Sans (sans-serif)

## 📁 Project Structure

```
business-process-analyzer/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Beautiful landing page
│   │   ├── dashboard/            # Process dashboard
│   │   └── process/new/          # 4-step wizard
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components
│   │   └── process-wizard/       # Wizard step components
│   ├── store/                    # Zustand state management
│   ├── types/                    # TypeScript definitions
│   └── lib/                      # Utilities
├── prisma/
│   └── schema.prisma             # Database schema
├── claude.md                     # Comprehensive dev guide
└── README.md                     # This file
```

## 🎨 Design Features

### Color Palette
- **Background**: Warm cream `#F9F8F5`
- **Primary**: Deep navy
- **Accent**: Warm amber/gold
- **Cards**: Soft white with subtle shadows

### Typography
- **Headlines**: Playfair Display (elegant serif)
- **Body**: DM Sans (clean sans-serif)

### Animations
- Staggered fade-in effects on landing page
- Animated SVG flow diagram background
- Smooth wizard step transitions
- Hover effects on interactive elements

## 📚 Documentation

For complete development documentation, see **[`claude.md`](./claude.md)** which includes:

- Detailed architecture overview
- Database schema documentation
- Component API reference
- AI integration strategy
- State management patterns
- Deployment guide
- Troubleshooting tips

## 🔮 Roadmap

### ✅ Phase 1: MVP (Current - Complete)
- [x] Beautiful landing page with animations
- [x] 4-step process wizard
- [x] Form validation and state management
- [x] Handoff detection between roles
- [x] Markdown preview
- [x] Dashboard page
- [x] Responsive design

### 🚧 Phase 2: AI Integration (Next)
- [ ] Database persistence
- [ ] API routes for CRUD operations
- [ ] AI step description refinement
- [ ] Missing step suggestions
- [ ] Real-time AI assistance sidebar

### 📅 Phase 3: Advanced Features
- [ ] DOCX export with formatting
- [ ] Swim lane diagram generation
- [ ] Process templates library
- [ ] Drag-and-drop step reordering

### 📅 Phase 4: Collaboration
- [ ] User authentication
- [ ] Team workspaces
- [ ] Version control
- [ ] Comments and reviews

## 🧪 Development

### Available Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database (Phase 2)
npx prisma studio    # Open database GUI
npx prisma generate  # Generate Prisma Client
npx prisma migrate dev  # Run migrations
```

### Environment Variables (Phase 2)

Create `.env.local`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/process_doc"
ANTHROPIC_API_KEY="sk-ant-..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 🎯 Current Status

**✅ MVP Complete** - Phase 1 finished and fully functional!

- Users can walk through the entire wizard
- All forms validate properly
- State management works perfectly
- UI is polished and professional
- Design is distinctive and memorable

**Next**: Ready for Phase 2 (AI Integration & Database Persistence)

## 🤝 Contributing

This is a demo/prototype project. For production use:

1. Connect to a PostgreSQL database
2. Implement AI integration
3. Add authentication
4. Deploy to Vercel

## 📞 Support

- 📖 Read [`claude.md`](./claude.md) for comprehensive development guide
- 🐛 Report issues or request features
- 💬 Questions? Check the troubleshooting section in `claude.md`

---

**Built with** Next.js, TypeScript, Tailwind CSS, and ❤️

**Status**: Phase 1 Complete ✅ | Ready for AI Integration 🚀
