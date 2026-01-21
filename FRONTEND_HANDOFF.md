# Frontend Developer Handoff Guide

## 👋 Welcome!

The backend is **100% complete and production-ready**. This guide will help you implement the frontend components efficiently.

## 📋 Quick Start Checklist

- [ ] Read `QUICK_START.md` - Get the backend running (10 minutes)
- [ ] Read `PROJECT_SUMMARY.md` - Understand what's built
- [ ] Review `IMPLEMENTATION_STATUS.md` - See your roadmap
- [ ] Test backend APIs with Postman/curl
- [ ] Review Figma designs (links in README.md)
- [ ] Start with Layout components (see below)

## 🎯 Your Mission

Build the frontend components that consume the fully-functional backend APIs. Everything is ready for you - authentication, AI features, lesson management, and more.

## 🛠 Setup Your Environment (5 Minutes)

```powershell
# 1. Start backend
cd backend
npm install
copy .env.template .env
# Edit .env: Add JWT_SECRET (any random string for now)
npm run dev

# 2. Import sample lessons (in another terminal)
cd backend
npm run import:lessons -- --file=data/sample-lessons.json

# 3. Frontend setup (in another terminal)
cd frontend
npm install
echo NEXT_PUBLIC_API_URL=http://localhost:5000 > .env.local
npm run dev
```

Visit: http://localhost:3000

## 📁 Create This Folder Structure

```powershell
# From frontend directory
New-Item -ItemType Directory -Path app\(auth)\login, app\(auth)\register, app\dashboard, app\lessons\[hsk]\[lessonId], app\about, app\course-details, components, lib, public\locales -Force
```

## 🎨 Design System (Already Configured)

### Colors (Use These Tailwind Classes)
- **Primary**: `text-primary`, `bg-primary`, `border-primary` (#178C8C)
- **Accent**: `text-accent`, `bg-accent` (#F8B828)
- **Text**: `text-text-secondary` (#444444)
- **Background**: `bg-background-light` (light teal)

### Fonts
- **Headings**: `font-sans` (Poppins)
- **Body**: `font-sans` (Inter fallback)

### Spacing
- **Generous whitespace**: Use `p-8`, `gap-6`, `space-y-4`
- **Card padding**: `p-6`
- **Button padding**: `px-6 py-3`

## 🚀 Implementation Order (4-Week Plan)

### Week 1: Foundation (Days 1-7)

#### Day 1-2: Layout Components

**1. Create `app/layout.tsx`**
```typescript
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingAIButton from '@/components/FloatingAIButton';

export const metadata: Metadata = {
  title: 'Mandarin Master',
  description: 'Learn Chinese with AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingAIButton />
      </body>
    </html>
  );
}
```

**2. Create `components/Navbar.tsx`**
- Logo: "Mandarin Master" (left)
- Links: Home, About, Course Details
- Auth buttons: Login, Register (right)
- Use Figma colors: Logo in `#C9C600`, buttons in `#178C8C`

**3. Create `components/Footer.tsx`**
- Social icons (left): Facebook, Instagram, Twitter, TikTok
- Copyright text (center)

**4. Create `components/FloatingAIButton.tsx`**
- Fixed position: bottom-right
- Robot icon + "Hey, need help?"
- Opens chat modal
- Always visible on every page

#### Day 3-4: Authentication

**5. Create `lib/api.ts`** (API Client)
```typescript
import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  withCredentials: true,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = Cookies.get('token') || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

**6. Create `app/(auth)/login/page.tsx`**
- Email + Password fields
- Validation (client-side)
- Call `POST /api/auth/login`
- Store token in cookie
- Redirect to dashboard on success
- Beautiful design with Tailwind

**7. Create `app/(auth)/register/page.tsx`**
- Email + Password + Confirm Password
- Language preference dropdown
- Call `POST /api/auth/register`
- Auto-login after registration
- Redirect to dashboard

#### Day 5-7: Homepage

**8. Create `app/page.tsx`**
- Hero section (2-column layout):
  - Left: "Hello, we are here to teach you about chinese language"
  - Right: Illustration (use placeholder or Figma asset)
- 4 HSK buttons (HSK-1, HSK-2, HSK-3, HSK-4)
- "What do you want to learn?" heading
- Match Figma design exactly
- Link buttons to `/lessons/[hsk]`

### Week 2: Lesson System (Days 8-14)

#### Day 8-9: Lesson Table of Contents

**9. Create `app/lessons/[hsk]/page.tsx`**
- Yellow header: "HSK-X" + subtitle
- "目录 contents" heading
- Grid of lesson cards (5 columns)
- Fetch lessons: `GET /api/lessons?hsk=X`
- Match Figma TOC design
- Click card → Navigate to lesson

#### Day 10-11: Lesson View (Part 1)

**10. Create `app/lessons/[hsk]/[lessonId]/page.tsx`**
- Fetch lesson: `GET /api/lessons/:lessonId`
- Two-column layout:
  - **Left column** (2/3 width): Lesson content
  - **Right column** (1/3 width): Grammar tutor
- Display lesson title
- Render lines with LessonLine component

**11. Create `components/LessonLine.tsx`**
- Display: Chinese | Pinyin | Translation
- Play buttons: 🔊 Chinese | 🔊 English
- Words are clickable
- Click word → Open WordModal
- Highlight current line during audio playback

#### Day 12-13: Interactive Features

**12. Create `components/WordModal.tsx`**
- Modal/popup overlay
- Show: Word, Pinyin, Meaning
- Stroke order image placeholder
- Play word audio button
- Close button

**13. Create `components/AudioPlayer.tsx`**
- Reusable audio player
- Props: `audioUrl`, `language`, `onPlay`, `onEnd`
- Playback speed selector (0.75x, 1x, 1.25x, 1.5x)
- Current time / duration display
- Play/pause/stop controls

#### Day 14: Grammar Tutor

**14. Create `components/GrammarTutor.tsx`**
- Chat interface (messages list + input)
- Send message → `POST /api/ai/grammar`
- Display AI responses
- Constrained to lesson content
- User messages (right), AI messages (left)
- Loading indicator during AI response

### Week 3: Dashboard & Progress (Days 15-21)

#### Day 15-16: Dashboard

**15. Create `app/dashboard/page.tsx`**
- Fetch user: `GET /api/auth/me`
- Fetch progress: `GET /api/progress/:userId`
- Display:
  - Welcome message: "Welcome, [name]"
  - HSK progress bars (1-4)
  - "Continue last lesson" button
  - Daily goal card
  - Personalized recommendations (from AI)
- Call `POST /api/ai/recommend` for suggestions

**16. Create `components/ProgressBar.tsx`**
- Props: `percentage`, `label`, `color`
- Visual progress indicator
- Show percentage text
- Animate on load (optional)

#### Day 17-18: Language & Settings

**17. Create `components/LanguageSelector.tsx`**
- Dropdown with flags
- Languages: English, Chinese, Spanish, Arabic
- Update user: `PUT /api/auth/update-language`
- Persist selection
- Change UI text immediately

**18. Create locale files**
- `public/locales/en.json`
- `public/locales/zh.json`
- `public/locales/es.json`
- `public/locales/ar.json`

Example `en.json`:
```json
{
  "nav": {
    "home": "Home",
    "about": "About",
    "courseDetails": "Course Details",
    "login": "Login",
    "register": "Register"
  },
  "hero": {
    "title": "Hello, we are here to teach you about chinese language",
    "subtitle": "What do you want to learn?"
  },
  "dashboard": {
    "welcome": "Welcome, {{name}}",
    "continueLesson": "Continue last lesson",
    "dailyGoal": "Daily Goal: Learn {{count}} new words"
  }
}
```

#### Day 19-21: Static Pages

**19. Create `app/about/page.tsx`**
- About the project
- Developer information
- Mission statement
- Use attractive layout with images

**20. Create `app/course-details/page.tsx`**
- HSK level descriptions (1-4)
- Features list:
  - AI grammar tutor
  - Practice roleplay
  - Interactive lessons
  - Progress tracking
- Pricing (if applicable)

### Week 4: Polish & Advanced (Days 22-28)

#### Day 22-23: Practice Mode

**21. Create practice interface in lesson page**
- "Practice with AI" button
- Opens roleplay modal
- Scenario selection dropdown
- Microphone input (optional)
- Text input as fallback
- Call `POST /api/ai/practice`
- Display conversation history

#### Day 24-25: Responsive Design

**22. Make everything responsive**
- Test on mobile (320px - 768px)
- Test on tablet (768px - 1024px)
- Test on desktop (1024px+)
- Adjust layouts with Tailwind breakpoints:
  - `sm:`, `md:`, `lg:`, `xl:`
- Hamburger menu for mobile nav

#### Day 26-27: Testing

**23. Write basic tests**
- Install Jest + Testing Library
- Test authentication flow
- Test lesson fetching
- Test audio playback
- Install Playwright
- Write E2E test: Register → Login → View Lesson

#### Day 28: Final Polish

**24. Polish & Optimize**
- Add loading states
- Add error boundaries
- Optimize images
- Add meta tags (SEO)
- Test all user flows
- Fix any bugs
- Performance audit

## 🔌 Backend API Quick Reference

### Authentication
```typescript
// Register
POST /api/auth/register
Body: { email, password, preferredLanguage }

// Login
POST /api/auth/login
Body: { email, password }
Returns: { token, user }

// Get current user
GET /api/auth/me
Headers: Authorization: Bearer <token>
```

### Lessons
```typescript
// Get lessons by HSK level
GET /api/lessons?hsk=1

// Get specific lesson
GET /api/lessons/:lessonId

// Get by HSK and number
GET /api/lessons/by-number/:hsk/:number
```

### AI Features
```typescript
// Grammar tutor (lesson-specific)
POST /api/ai/grammar
Body: { lessonId, question }

// General help
POST /api/ai/help
Body: { question }

// Practice roleplay
POST /api/ai/practice
Body: { lessonId, userInput, scenario, conversationHistory }

// Get recommendations
POST /api/ai/recommend
```

### Progress
```typescript
// Get user progress
GET /api/progress/:userId

// Update progress
POST /api/progress/update
Body: { lessonId, hskLevel, percentCompleted, xpDelta }
```

## 🎨 Component Examples

### Example: LessonLine Component

```typescript
'use client';

import { useState } from 'react';
import WordModal from './WordModal';

interface Word {
  word: string;
  pinyin: string;
  meaning: string;
  audioUrl?: string;
}

interface Props {
  lineId: string;
  chinese: string;
  pinyin: string;
  translation: string;
  words: Word[];
  chineseAudioUrl?: string;
  englishAudioUrl?: string;
}

export default function LessonLine({
  chinese,
  pinyin,
  translation,
  words,
  chineseAudioUrl,
  englishAudioUrl,
}: Props) {
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  const handleWordClick = (word: Word) => {
    setSelectedWord(word);
  };

  return (
    <div className="border-b border-gray-200 py-4">
      <div className="flex items-center gap-4">
        {/* Chinese with clickable words */}
        <div className="flex-1">
          <div className="text-2xl mb-2">
            {chinese.split('').map((char, i) => (
              <span
                key={i}
                className="cursor-pointer hover:text-primary transition-colors"
                onClick={() => {
                  const word = words.find(w => w.word === char);
                  if (word) handleWordClick(word);
                }}
              >
                {char}
              </span>
            ))}
          </div>
          <div className="text-gray-600 mb-1">{pinyin}</div>
          <div className="text-gray-800">{translation}</div>
        </div>

        {/* Audio controls */}
        <div className="flex gap-2">
          {chineseAudioUrl && (
            <button
              className="p-2 bg-primary text-white rounded-full hover:bg-primary-dark"
              onClick={() => {
                const audio = new Audio(chineseAudioUrl);
                audio.play();
              }}
            >
              🔊 中
            </button>
          )}
          {englishAudioUrl && (
            <button
              className="p-2 bg-accent text-white rounded-full hover:bg-accent-dark"
              onClick={() => {
                const audio = new Audio(englishAudioUrl);
                audio.play();
              }}
            >
              🔊 EN
            </button>
          )}
        </div>
      </div>

      {/* Word Modal */}
      {selectedWord && (
        <WordModal
          word={selectedWord}
          onClose={() => setSelectedWord(null)}
        />
      )}
    </div>
  );
}
```

## 💡 Pro Tips

### 1. State Management
Start simple with React hooks. Add Zustand or Context only if needed.

### 2. Error Handling
```typescript
try {
  const response = await api.get('/api/lessons?hsk=1');
  setLessons(response.data.lessons);
} catch (error) {
  if (axios.isAxiosError(error)) {
    setError(error.response?.data?.error || 'Failed to load lessons');
  }
}
```

### 3. Loading States
Always show loading indicators:
```typescript
const [loading, setLoading] = useState(false);

// Before API call
setLoading(true);

// After API call
setLoading(false);
```

### 4. TypeScript Interfaces
Create interfaces for API responses:
```typescript
interface Lesson {
  _id: string;
  hskLevel: number;
  lessonNumber: number;
  title: string;
  lines: Line[];
  grammarPoints: GrammarPoint[];
}
```

### 5. Reusable Hooks
```typescript
// hooks/useAuth.ts
export function useAuth() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    api.get('/api/auth/me')
      .then(res => setUser(res.data.user))
      .catch(() => setUser(null));
  }, []);
  
  return { user, isAuthenticated: !!user };
}
```

## 🐛 Common Issues & Solutions

### Issue: CORS Error
**Solution**: Backend CORS is configured for `http://localhost:3000`. If using different port, update `backend/.env`:
```env
FRONTEND_URL=http://localhost:3001
```

### Issue: 401 Unauthorized
**Solution**: Token not being sent. Check:
1. Token stored in cookie/localStorage
2. `api.ts` interceptor adds token to headers
3. Token not expired (7 days by default)

### Issue: Cannot find module '@/components/...'
**Solution**: Check `tsconfig.json` has paths configured:
```json
{
  "paths": {
    "@/*": ["./*"]
  }
}
```

### Issue: Tailwind classes not working
**Solution**: Ensure file is in `tailwind.config.js` content array

## ✅ Definition of Done

For each component/page:
- [ ] Matches Figma design
- [ ] Responsive (mobile, tablet, desktop)
- [ ] API integration working
- [ ] Loading states shown
- [ ] Error handling implemented
- [ ] Accessible (semantic HTML, ARIA)
- [ ] TypeScript types defined
- [ ] No console errors/warnings

## 📞 Need Help?

- **Backend API**: See `README.md` - API Documentation section
- **Design**: Check Figma links in `README.md`
- **Setup Issues**: See `QUICK_START.md` - Troubleshooting section
- **Implementation Plan**: Review `IMPLEMENTATION_STATUS.md`

## 🎉 You've Got This!

The hard part (backend) is done. You're building UI components that call ready-made APIs. Follow the week-by-week plan, test frequently, and you'll have a complete app in 4 weeks!

**Happy coding! 加油！🚀**
