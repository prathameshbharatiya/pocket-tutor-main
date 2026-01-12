# Pocket Tutor MVP-1

A comprehensive AI-powered tutoring platform that provides personalized learning experiences through intelligent conversation and adaptive teaching methods.

## 🚀 Production Deployment Ready

This application is **ready to deploy** to production! All configuration files and deployment guides are included.

### Quick Deploy (< 1 hour)
📘 **See [QUICKSTART_DEPLOY.md](QUICKSTART_DEPLOY.md)** for step-by-step deployment in under 1 hour

### Full Documentation
📚 **See [DEPLOYMENT.md](DEPLOYMENT.md)** for comprehensive deployment guide with troubleshooting

### Production Checklist
✅ **See [PRODUCTION_READY.md](PRODUCTION_READY.md)** for deployment verification checklist

## 🏗️ Architecture

This application follows a modern full-stack architecture:

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js + TypeScript  
- **AI Service**: Python + FastAPI + OpenAI/Anthropic
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel (Frontend), Railway/Render (Backend & AI Service)

## 🚀 Features

- **Interactive AI Tutor**: Conversational AI that adapts to student learning style
- **Subject Coverage**: Math, Science, Literature, History, and more
- **Progress Tracking**: Monitor learning progress and performance analytics
- **Multi-modal Learning**: Text, code examples, and interactive exercises
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

### Frontend
- React 18+ with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- React Query for state management
- Framer Motion for animations

### Backend
- Node.js with Express.js
- TypeScript for type safety
- JWT authentication
- Rate limiting and security middleware
- API documentation with Swagger

### AI Service
- Python 3.9+ with FastAPI
- OpenAI GPT models
- Anthropic Claude integration
- Vector embeddings for context
- Async request handling

### Database & Services
- Supabase (PostgreSQL)
- Real-time subscriptions
- Row Level Security (RLS)
- Authentication and user management
- File storage for attachments

## 📁 Project Structure

```
pocket-tutor-main/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API service layer
│   │   ├── types/          # TypeScript type definitions
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # Global styles and Tailwind config
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Node.js Express API
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── middleware/    # Express middleware
│   │   ├── services/       # Business logic services
│   │   ├── models/        # Data models and schemas
│   │   ├── utils/         # Utility functions
│   │   └── config/        # Configuration files
│   └── package.json
├── ai-service/             # Python FastAPI AI service
│   ├── app/
│   │   ├── routers/       # API routers
│   │   ├── services/      # AI service logic
│   │   ├── models/        # Pydantic models
│   │   └── utils/         # Helper functions
│   └── requirements.txt
├── supabase/              # Supabase configuration
│   ├── migrations/        # Database migrations
│   ├── functions/         # Edge functions
│   └── seed.sql          # Sample data
├── docs/                  # Documentation
│   ├── api.md           # API documentation
│   ├── architecture.md  # Architecture guide
│   └── deployment.md    # Deployment guide
├── deployment/           # Deployment configurations
│   ├── vercel.json      # Vercel configuration
│   ├── railway.json     # Railway configuration
│   └── docker-compose.yml
└── .env.example         # Environment variables template
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.9+
- Git

### Environment Setup

1. Clone the repository:
```bash
git clone https://github.com/your-username/pocket-tutor-main.git
cd pocket-tutor-main
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Fill in the required environment variables in `.env`:
   - Supabase URL and anon key
   - OpenAI API key
   - Database connection strings
   - JWT secrets

### Development Setup

#### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

#### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```

#### 3. AI Service Setup
```bash
cd ai-service
pip install -r requirements.txt
uvicorn app.main:app --reload
```

#### 4. Database Setup
```bash
# Install Supabase CLI
npm install -g supabase

# Link your project
supabase link --project-ref YOUR_PROJECT_ID

# Run migrations
supabase db push
```

### Build for Production

#### Frontend
```bash
cd frontend
npm run build
```

#### Backend
```bash
cd backend
npm run build
npm start
```

#### AI Service
```bash
cd ai-service
python -m pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## 🚢 Deployment

**🎯 Ready to deploy to production?**

This project includes complete production deployment configuration for:
- ✅ **Vercel** (Frontend)
- ✅ **Railway** (Backend & AI Service)
- ✅ **Supabase** (Database)

### Quick Start Deployment

**Option 1: Fast Track** (< 1 hour)
```bash
# Follow the quick start guide
See QUICKSTART_DEPLOY.md for step-by-step instructions
```

**Option 2: Detailed Guide** (with troubleshooting)
```bash
# Follow the comprehensive guide
See DEPLOYMENT.md for full deployment documentation
```

### Deployment Helper Script

Run the deployment verification script:
```bash
chmod +x scripts/deploy.sh
./scripts/deploy.sh
```

This will:
- ✅ Check all prerequisites
- ✅ Verify environment configuration
- ✅ Install dependencies
- ✅ Guide you through next steps

### What's Included

All deployment files are configured and ready:
- `vercel.json` - Frontend deployment configuration
- `backend/railway.json` - Backend deployment configuration
- `ai-service/railway.json` - AI service deployment configuration
- `backend/Procfile` - Alternative backend deployment
- `ai-service/Procfile` - Alternative AI service deployment
- `supabase/migrations/` - Complete database schema
- `.env.production.example` files - Environment variable templates

### Production Environment Variables

Templates provided for all services:
- `frontend/.env.production.example`
- `backend/.env.production.example`
- `ai-service/.env.production.example`

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete environment setup instructions.

### Deployment Platforms

| Service | Platform | Cost | Setup Time |
|---------|----------|------|------------|
| Frontend | Vercel | Free tier available | 5 minutes |
| Backend | Railway | $5/month + usage | 10 minutes |
| AI Service | Railway | $5/month + usage | 10 minutes |
| Database | Supabase | Free up to 500MB | 15 minutes |

**Total setup time: ~45 minutes**
**Monthly cost: ~$30-70 for 100 active users**

## 📚 API Documentation

API documentation is available at:
- Backend API: `http://localhost:3001/docs`
- AI Service: `http://localhost:8000/docs`

## 🧪 Testing

```bash
# Frontend tests
cd frontend && npm test

# Backend tests
cd backend && npm test

# AI Service tests
cd ai-service && python -m pytest
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@pockettutor.com or join our Discord community.

## 🙏 Acknowledgments

- OpenAI for providing the language models
- Supabase for the backend infrastructure
- Vercel for seamless frontend deployment