#!/bin/bash
# CharmingVoice.ai - Setup and Deployment Commands

# ============================================
# STEP 1: INSTALL DEPENDENCIES
# ============================================
echo "📦 Installing dependencies..."
npm install

# ============================================
# STEP 2: TEST LOCALLY
# ============================================
echo "🧪 Starting development server..."
echo "Visit http://localhost:3000"
npm run dev

# ============================================
# STEP 3A: DEPLOY WITH VERCEL CLI (Option 1)
# ============================================
# Run this when ready to deploy:
# npm install -g vercel
# vercel

# ============================================
# STEP 3B: DEPLOY WITH GITHUB (Option 2)
# ============================================
# git init
# git add .
# git commit -m "CharmingVoice.ai - Next.js"
# git branch -M main
# git remote add origin https://github.com/YOUR_USERNAME/charming-voice.git
# git push -u origin main
# 
# Then go to vercel.com:
# 1. Click "New Project"
# 2. Import your GitHub repository
# 3. Click "Deploy"

# ============================================
# USEFUL COMMANDS
# ============================================

# Build for production (test locally):
# npm run build
# npm start

# Check code quality:
# npm run lint

# Export as static files:
# npm run export

# ============================================
# FOLDER STRUCTURE
# ============================================
# app/
#   ├── components/          (All React components)
#   ├── globals.css          (All styling)
#   ├── layout.tsx           (Root layout)
#   └── page.tsx             (Home page)
# public/                     (Static assets)
# package.json               (Dependencies)
# next.config.js             (Next.js config)
# vercel.json                (Vercel config)

# ============================================
# QUICK REFERENCE
# ============================================
# Development:     npm run dev
# Production:      npm run build && npm start
# Deploy to Vercel: vercel
# Check code:      npm run lint

echo "✅ Setup complete!"
echo "👉 Next: npm run dev"
echo "👉 Then: vercel"
