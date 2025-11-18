# ApplyAway v2

ApplyAway is a comprehensive job search automation platform that connects job seekers with professional assistants to streamline the job application process. The platform includes features like resume analysis, waitlist management, and email notifications.

## 🏗️ Architecture Overview

This is a **Next.js 14** application using the App Router, written in **TypeScript** and styled with **Tailwind CSS**. The application follows a modern full-stack architecture with server-side rendering, API routes, and third-party integrations.

### Tech Stack

- **Framework:** Next.js 14.2.16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4.1.9
- **UI Components:** Radix UI primitives with custom components
- **Database:** MongoDB (via `mongodb` driver)
- **Email Service:** Postmark
- **AI/ML:** OpenAI GPT-4o-mini for resume analysis
- **Analytics:** LogRocket for user tracking
- **Fonts:** Space Grotesk, DM Sans (via next/font)
- **Package Manager:** npm

## 📁 Project Structure

```
job-dashboard/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── analyze/              # Resume analysis endpoint
│   │   ├── analysis/[id]/        # Get analysis by ID
│   │   ├── send-email/           # Waitlist email handler
│   │   └── send-resume-email/    # Resume analysis email handler
│   ├── blog/                     # Blog pages
│   │   └── 5-mistakes-job-seekers-make/
│   ├── jobseeker/                # Job seeker dashboard
│   ├── onboarding/               # User onboarding flow
│   ├── resume-checker/           # Resume analysis tool
│   │   ├── analysis/[id]/        # Individual analysis results
│   │   └── email-sent/           # Confirmation page
│   ├── assistant/                # Assistant dashboard
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── ui/                       # Reusable UI components (Radix-based)
│   ├── WaitlistModal.tsx         # Waitlist signup modal
│   ├── logrocket-provider.tsx    # LogRocket initialization
│   ├── MetaPixel.tsx             # Facebook Pixel tracking
│   └── theme-provider.tsx        # Theme context provider
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts             # Mobile detection hook
│   └── use-toast.ts              # Toast notification hook
├── lib/                          # Utility libraries
│   ├── mongo.ts                  # MongoDB client singleton
│   └── utils.ts                  # Utility functions (cn, etc.)
├── public/                       # Static assets
│   └── logos/                    # Company logos
└── styles/                       # Additional stylesheets
```

## 🛣️ Routes & Pages

### Public Pages

| Route                               | Description                                             |
| ----------------------------------- | ------------------------------------------------------- |
| `/`                                 | Landing page with hero, features, pricing, testimonials |
| `/resume-checker`                   | Free resume analysis tool upload page                   |
| `/resume-checker/analysis/[id]`     | Individual resume analysis results                      |
| `/resume-checker/email-sent`        | Confirmation page after resume submission               |
| `/blog/5-mistakes-job-seekers-make` | Blog article page                                       |
| `/assistant`                        | Assistant dashboard (role-specific)                     |
| `/jobseeker`                        | Job seeker dashboard (role-specific)                    |
| `/onboarding`                       | User onboarding flow                                    |

### API Routes

| Endpoint                 | Method | Description                                                                  |
| ------------------------ | ------ | ---------------------------------------------------------------------------- |
| `/api/analyze`           | POST   | Analyzes resume file (PDF/DOCX) using OpenAI, stores in MongoDB, sends email |
| `/api/analysis/[id]`     | GET    | Retrieves a specific resume analysis from MongoDB                            |
| `/api/send-email`        | POST   | Sends waitlist signup email via Postmark                                     |
| `/api/send-resume-email` | POST   | Sends resume analysis results via email                                      |

## 🔑 Key Features

### 1. **Resume Analysis Tool**

- Drag-and-drop file upload (PDF, DOC, DOCX)
- AI-powered analysis using OpenAI GPT-4o-mini
- Evaluates 5 key sections:
  - Contact Information
  - Professional Summary
  - Work History
  - Skills
  - Education
- Generates overall score (0-100) with status (excellent/good/needs-work)
- Provides actionable feedback and suggestions
- Stores analysis in MongoDB with unique ID
- Sends magic link via email for secure access

### 2. **Waitlist Management**

- Modal-based signup form
- Collects: first name, last name, email, phone, current role, tier preference
- Consent checkbox with TCPA compliance
- Honeypot field (`website`) for spam prevention
- Email notifications to admin via Postmark
- Success confirmation view with next steps

### 3. **Landing Page**

- Hero section with social proof badges
- "How It Works" 3-step process
- Pricing tiers (Professional Starter, Career Accelerator, Premium Concierge)
- Statistics section (2,500+ applications, 85% response rate)
- Testimonials with avatars
- Company logo showcase (Uber, AWS, LinkedIn, Etsy, Salesforce)
- Sticky navigation with CTA button
- Social proof notification popup

### 4. **Analytics & Tracking**

- LogRocket session recording
- Facebook Meta Pixel tracking
- Multiple conversion tracking points (10+ CTA buttons)
- User interaction logging

## 🔧 Environment Variables

Create a `.env.local` file in the root directory:

```bash
# OpenAI
OPENAI_API_KEY=sk-...

# MongoDB
MONGODB_URI=mongodb+srv://...
MONGODB_DB=applyaway

# Postmark Email
POSTMARK_SERVER_TOKEN=...
POSTMARK_TO_EMAIL=admin@applyaway.com
POSTMARK_STREAM=outbound

# App URL
NEXT_PUBLIC_APP_URL=https://applyaway-v2.vercel.app

# LogRocket (optional)
NEXT_PUBLIC_LOGROCKET_ID=azeoo6/applyaway

# Facebook Pixel (optional)
NEXT_PUBLIC_META_PIXEL_ID=...
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm
- MongoDB instance (Atlas or local)
- Postmark account for emails
- OpenAI API key if you're using the Resume Checker

### Installation

```bash
# Install dependencies
npm install --legacy-peer-deps

# Create environment file (Optional)
cp .env.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Database Schema

### MongoDB Collections

#### `resume_analyses`

```typescript
{
  _id: ObjectId,
  userEmail: string,
  targetRole?: string,
  rawResumeText: string,
  version: string,
  createdAt: ISOString,
  overallScore: number (0-100),
  status: "excellent" | "good" | "needs-work",
  strongPoints: string[],
  sections: [
    {
      name: string,
      score: number (0-100),
      status: "excellent" | "good" | "needs-work",
      feedback: string,
      suggestions: string[]
    }
  ]
}
```

## 🎨 UI Components

The application uses a comprehensive set of reusable components built on Radix UI primitives:

- **Forms:** Input, Label, Textarea, Select, Checkbox, Radio Group
- **Feedback:** Alert, Toast, Dialog, Sheet, Popover
- **Navigation:** Breadcrumb, Navigation Menu, Tabs, Sidebar
- **Display:** Card, Badge, Avatar, Separator, Progress
- **Interaction:** Button, Dropdown Menu, Context Menu, Hover Card
- **Data:** Table, Accordion, Collapsible
- **Layout:** Resizable, Aspect Ratio, Scroll Area

All components are styled with Tailwind CSS and support theming via CSS variables.

## 📧 Email Workflows

### Waitlist Signup Email

- **Trigger:** User submits waitlist form
- **Recipient:** Admin (configured in env)
- **Content:** User details, tier preference, consent status
- **Spam Protection:** Honeypot field validation

### Resume Analysis Email

- **Trigger:** Resume analysis completion
- **Recipient:** User's provided email
- **Content:** Magic link to view results
- **Link Format:** `/resume-checker/analysis/[mongoId]`
- **Security:** No authentication required (magic link acts as access token)

## 🔐 Security Considerations

1. **File Upload Validation:**

   - 10MB file size limit
   - Restricted file types (PDF, DOCX, TXT)
   - Server-side mime type checking

2. **Spam Prevention:**

   - Honeypot field in waitlist form
   - Client-side email validation
   - Rate limiting recommended (not implemented)

3. **Data Privacy:**

   - Resume text stored in MongoDB
   - No third-party data sharing (as stated in UI)
   - Magic links for secure result access

4. **API Security:**
   - Environment variable protection
   - No exposed credentials in client code
   - CORS considerations for production

## 📈 Performance Optimizations

- **Image Optimization:** Next.js Image component with automatic optimization
- **Font Optimization:** next/font with preloading and variable fonts
- **Code Splitting:** Automatic route-based code splitting
- **Server Components:** Default to Server Components where possible
- **Lazy Loading:** Dynamic imports for heavy components
- **CSS Optimization:** Tailwind JIT compiler, unused CSS purging

## 🧪 Testing

Currently no test suite is implemented. Recommended additions:

## 📝 Development Guidelines

### Code Style

- TypeScript strict mode enabled
- Functional components with hooks
- Server Components by default, Client Components when needed (`"use client"`)
- Tailwind CSS for styling (no CSS modules)

### Component Patterns

```typescript
// Server Component (default)
export default function Page() { ... }

// Client Component (interactive)
"use client";
export default function InteractiveComponent() { ... }

// API Route
export async function POST(req: Request) { ... }
```

### State Management

- React hooks (useState, useEffect) for local state
- No global state management (Redux, Zustand, etc.)
- Server state managed via API routes

## 🐛 TODOs

- [ ] Add rate limiting to API routes
- [ ] Implement user authentication system
- [ ] Add admin dashboard for managing waitlist
- [ ] Create automated test suite
- [ ] Add error boundary components
- [ ] Implement resume template generation
- [ ] Add internationalization (i18n)
- [ ] Optimize MongoDB queries with indexes
- [ ] Add resume revision comparison feature
- [ ] Implement real-time assistant chat
