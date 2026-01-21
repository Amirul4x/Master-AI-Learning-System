# Mandarin Master 🇨🇳

A full-stack Chinese learning web application for international students studying in China, supporting HSK levels 1-4 with AI-powered features.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Importing HSK Content](#importing-hsk-content)
- [Figma Design Integration](#figma-design-integration)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Deployment](#deployment)
- [Development Notes](#development-notes)

## ✨ Features

### Core Features
- **Multi-level HSK Support**: Complete support for HSK levels 1-4
- **Interactive Lessons**: Clickable words with pinyin, definitions, and audio
- **AI Grammar Tutor**: DeepSeek-powered lesson-specific grammar assistance
- **Practice Mode**: AI roleplay for real-life conversation practice
- **Text-to-Speech**: Separate audio for Chinese and English translations
- **Progress Tracking**: User progress, XP points, and quiz history
- **Multilingual UI**: Support for English, Chinese, Spanish, and Arabic
- **Floating Help Bot**: "Hey, Need Help?" AI assistant on every page
- **Quiz System**: Multiple choice, fill-in-the-blank, and listen-and-select quizzes
- **Personalized Recommendations**: AI-driven learning path suggestions

### Technical Features
- **Secure Authentication**: JWT-based auth with bcrypt password hashing
- **Rate Limiting**: Protection against API abuse
- **File Storage**: Local storage with optional AWS S3 integration
- **Responsive Design**: Mobile, tablet, and desktop support
- **RESTful API**: Well-documented backend API

## 🛠 Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: TanStack React Query (React Query v5)
- **Internationalization**: next-intl
- **HTTP Client**: Axios
- **Icons**: React Icons

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + bcrypt
- **Validation**: express-validator
- **File Upload**: Multer
- **Storage**: AWS S3 (optional) or local filesystem

### AI & Services
- **AI Provider**: DeepSeek API
- **TTS**: DeepSeek TTS (configurable)
- **Video Generation**: Placeholder (future integration)

### DevOps
- **Containerization**: Docker + Docker Compose
- **Process Management**: PM2 (optional)
- **Testing**: Jest + Playwright

## 📁 Project Structure

```
mandarin-master/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── user.model.ts
│   │   │   ├── lesson.model.ts
│   │   │   ├── progress.model.ts
│   │   │   ├── aiLog.model.ts
│   │   │   └── quiz.model.ts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── lessons.ts
│   │   │   ├── ai.ts
│   │   │   ├── progress.ts
│   │   │   ├── video.ts
│   │   │   └── import.ts
│   │   ├── utils/
│   │   │   ├── auth.ts
│   │   │   ├── deepseek.ts
│   │   │   ├── tts.ts
│   │   │   └── s3.ts
│   │   ├── scripts/
│   │   │   └── import_lessons.ts
│   │   └── server.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.template
│   └── Dockerfile
├── frontend/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── dashboard/
│   │   ├── lessons/
│   │   │   └── [hsk]/
│   │   │       ├── page.tsx (TOC)
│   │   │       └── [lessonId]/
│   │   │           └── page.tsx (Lesson view)
│   │   ├── about/
│   │   ├── course-details/
│   │   ├── layout.tsx
│   │   └── page.tsx (Homepage)
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── FloatingAIButton.tsx
│   │   ├── LessonLine.tsx
│   │   ├── WordModal.tsx
│   │   ├── GrammarTutor.tsx
│   │   ├── AudioPlayer.tsx
│   │   ├── ProgressBar.tsx
│   │   └── LanguageSelector.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   └── i18n.ts
│   ├── public/
│   │   └── locales/
│   │       ├── en.json
│   │       ├── zh.json
│   │       ├── es.json
│   │       └── ar.json
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 20+ and npm
- MongoDB 7.0+ (or MongoDB Atlas account)
- Docker and Docker Compose (for containerized setup)
- DeepSeek API key (optional for development - mock responses will be used)

### Option 1: Docker Setup (Recommended)

1. **Clone the repository**
   ```bash
   cd "d:\\project jala"
   ```

2. **Create environment files**
   ```bash
   # Backend
   cp backend/.env.template backend/.env
   
   # Frontend
   echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > frontend/.env.local
   ```

3. **Edit backend/.env**
   - Add your `DEEPSEEK_API_KEY`
   - Add your `JWT_SECRET` (generate a strong random string)
   - Update `MONGO_URI` if using MongoDB Atlas

4. **Start services with Docker Compose**
   ```bash
   docker-compose up -d
   ```

5. **Check services**
   ```bash
   docker-compose ps
   docker-compose logs -f
   ```

   Services will be available at:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000
   - MongoDB: localhost:27017

### Option 2: Local Development Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create and configure .env file**
   ```bash
   cp .env.template .env
   ```
   Edit `.env` with your configuration.

4. **Start MongoDB**
   - Using Docker: `docker run -d -p 27017:27017 --name mongo mongo:7.0`
   - Or use MongoDB Atlas

5. **Run backend in development mode**
   ```bash
   npm run dev
   ```

   Backend will run on http://localhost:5000

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env.local**
   ```bash
   echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local
   ```

4. **Run frontend in development mode**
   ```bash
   npm run dev
   ```

   Frontend will run on http://localhost:3000

## 🔐 Environment Variables

### Backend (.env)

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017/mandarin_master
# For Atlas: mongodb+srv://username:password@cluster.mongodb.net/mandarin_master

# JWT
JWT_SECRET=your_very_secure_secret_key_here
JWT_EXPIRE=7d

# DeepSeek API
DEEPSEEK_API_KEY=your_deepseek_api_key
DEEPSEEK_URL=https://api.deepseek.com/v1

# AWS S3 (Optional)
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_REGION=us-east-1
AWS_S3_BUCKET=mandarin-master-assets

# TTS Provider
TTS_PROVIDER=deepseek

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Storage
STORAGE_TYPE=local
LOCAL_STORAGE_PATH=./uploads
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 📚 Importing HSK Content

### Step 1: Prepare Your Lesson Data

Create a JSON file with your HSK lesson content following this structure:

```json
[
  {
    "hskLevel": 1,
    "lessonNumber": 1,
    "title": "Greetings",
    "lines": [
      {
        "lineId": "line1",
        "chinese": "你好",
        "pinyin": "nǐ hǎo",
        "translation": "Hello",
        "words": [
          {
            "word": "你",
            "pinyin": "nǐ",
            "meaning": "you"
          },
          {
            "word": "好",
            "pinyin": "hǎo",
            "meaning": "good"
          }
        ]
      }
    ],
    "grammarPoints": [
      {
        "id": "gp1",
        "title": "Basic Greetings",
        "description": "你好 (nǐ hǎo) is the most common greeting.",
        "examples": [
          {
            "chinese": "你好吗？",
            "pinyin": "nǐ hǎo ma?",
            "translation": "How are you?"
          }
        ]
      }
    ]
  }
]
```

### Step 2: Download Import Template

```bash
curl http://localhost:5000/api/import/template > template.json
```

### Step 3: Import Lessons

**Using the import script:**

```bash
cd backend
npm run import:lessons -- --file=../data/hsk1-lessons.json
```

**Or via API (requires admin auth):**

```bash
curl -X POST http://localhost:5000/api/import/lessons \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "file=@lessons.json"
```

### Step 4: Verify Import

Check MongoDB or visit:
```
http://localhost:5000/api/lessons?hsk=1
```

## 🎨 Figma Design Integration

The project uses designs from:
- **Homepage**: https://www.figma.com/design/je4ISy1DSDMT76PX4FLrcu/Ai-human-teacher?node-id=1-2
- **Table of Contents**: https://www.figma.com/design/je4ISy1DSDMT76PX4FLrcu/Ai-human-teacher?node-id=11-40

### Design Tokens Extracted

**Colors:**
- Primary: `#178C8C`, `#2C7575`, `#0E8585`
- Accent: `#F8B828`, `#C9C600`
- Text: `#000000`, `#444444`, `#007E7E`
- Background: `#FFFFFF`, `rgba(23, 140, 140, 0.05)`

**Typography:**
- Font Families: Poppins, Inter
- Heading sizes: 40px, 30px, 20px
- Body: 16-20px

**Spacing:**
- Border radius: 50px (buttons), 8px (cards)
- Padding: Generous whitespace for modern edtech feel

### Exporting Assets from Figma

1. **Get Figma Access**: Request edit access to the Figma file
2. **Export Images**:
   - Select image nodes
   - Right-click → Export
   - Choose PNG or SVG format
3. **Place in Project**:
   - Save to `frontend/public/images/`
   - Update image paths in components

## 📖 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "preferredLanguage": "en"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Lesson Endpoints

#### Get Lessons by HSK Level
```http
GET /api/lessons?hsk=1
Authorization: Bearer <token>
```

#### Get Lesson by ID
```http
GET /api/lessons/:lessonId
Authorization: Bearer <token>
```

### AI Endpoints

#### Grammar Tutor
```http
POST /api/ai/grammar
Authorization: Bearer <token>
Content-Type: application/json

{
  "lessonId": "lesson_id_here",
  "question": "What does 你好 mean?"
}
```

#### Help Bot
```http
POST /api/ai/help
Authorization: Bearer <token>
Content-Type: application/json

{
  "question": "How do I navigate to the dashboard?"
}
```

#### Practice Roleplay
```http
POST /api/ai/practice
Authorization: Bearer <token>
Content-Type: application/json

{
  "lessonId": "lesson_id",
  "userInput": "你好，我想买一杯咖啡",
  "scenario": "Ordering at a coffee shop",
  "conversationHistory": []
}
```

#### Get Recommendations
```http
POST /api/ai/recommend
Authorization: Bearer <token>
```

### Progress Endpoints

#### Get User Progress
```http
GET /api/progress/:userId
Authorization: Bearer <token>
```

#### Update Progress
```http
POST /api/progress/update
Authorization: Bearer <token>
Content-Type: application/json

{
  "lessonId": "lesson_id",
  "hskLevel": 1,
  "percentCompleted": 100,
  "xpDelta": 50
}
```

### Video Endpoint (Placeholder)

#### Generate Video
```http
POST /api/video/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "lessonId": "lesson_id"
}
```

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

### E2E Tests

```bash
cd frontend
npm run test:e2e
```

## 🚢 Deployment

### Deploy to Vercel (Frontend)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Set Environment Variables** in Vercel dashboard:
   - `NEXT_PUBLIC_API_URL=https://your-backend-url.com`

### Deploy Backend (Heroku/Railway/ECS)

#### Heroku Example

```bash
cd backend
heroku create mandarin-master-api
heroku config:set NODE_ENV=production
heroku config:set MONGO_URI=<your_atlas_uri>
heroku config:set JWT_SECRET=<your_secret>
heroku config:set DEEPSEEK_API_KEY=<your_key>
git push heroku main
```

#### Railway Example

```bash
railway login
railway init
railway up
```

### MongoDB Atlas Setup

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Add database user
4. Whitelist IP addresses
5. Get connection string
6. Update `MONGO_URI` in environment variables

## 💡 Development Notes

### DeepSeek System Prompts

System prompts are defined in `backend/src/utils/deepseek.ts`. You can tune them:

```typescript
export const SYSTEM_PROMPTS = {
  GRAMMAR_TUTOR: `You are an HSK grammar tutor...`,
  HELP_BOT: `You are a helpful assistant...`,
  PRACTICE_ROLEPLAY: `You are a roleplay partner...`,
  RECOMMENDATION: `You are a learning path advisor...`
};
```

### Adding New Languages

1. **Add locale to next.config.js**:
   ```javascript
   i18n: {
     locales: ['en', 'zh', 'es', 'ar', 'fr'], // Add 'fr'
     defaultLocale: 'en',
   }
   ```

2. **Create translation file**: `frontend/public/locales/fr.json`

3. **Update language selector** in `LanguageSelector.tsx`

### Mock Responses

If `DEEPSEEK_API_KEY` is not set, the backend returns mock responses for all AI endpoints, allowing development without API access.

### Security Best Practices

- Always use strong `JWT_SECRET` in production
- Enable HTTPS in production
- Use MongoDB Atlas with authentication
- Set proper CORS origins
- Enable rate limiting
- Keep dependencies updated

## 📞 Support

For issues or questions:
- Check the [API Documentation](#api-documentation)
- Review error logs: `docker-compose logs -f`
- Inspect MongoDB: Use MongoDB Compass or CLI

## 📄 License

MIT License

## 👥 Contributors

Built following the master prompt specifications for international students learning Chinese.

---

**Happy Learning! 加油！🚀**
