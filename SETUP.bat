@echo off
REM CharmingVoice.ai - Windows Setup and Deployment

echo.
echo ================================================
echo CharmingVoice.ai - Next.js Setup
echo ================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js detected
echo.

REM Step 1: Install dependencies
echo [1/3] Installing dependencies...
echo.
call npm install

if errorlevel 1 (
    echo ERROR: npm install failed!
    pause
    exit /b 1
)

echo.
echo ✓ Dependencies installed successfully!
echo.

REM Step 2: Show next steps
echo ================================================
echo NEXT STEPS
echo ================================================
echo.
echo [2] Test locally:
echo     npm run dev
echo     Then visit: http://localhost:3000
echo.
echo [3] Deploy to Vercel:
echo     Option A - Using Vercel CLI:
echo       npm install -g vercel
echo       vercel
echo.
echo     Option B - Using GitHub:
echo       git init
echo       git add .
echo       git commit -m "CharmingVoice.ai"
echo       git branch -M main
echo       git remote add origin https://github.com/YOUR_USERNAME/charming-voice.git
echo       git push -u origin main
echo       (Then import on vercel.com)
echo.
echo ================================================
echo USEFUL COMMANDS
echo ================================================
echo.
echo npm run dev       - Start development server
echo npm run build     - Build for production
echo npm start         - Start production server
echo npm run lint      - Check code quality
echo vercel            - Deploy to Vercel
echo.
echo ================================================
echo PROJECT STRUCTURE
echo ================================================
echo.
echo app/components/          - React components
echo app/globals.css          - All styling
echo app/layout.tsx           - Root layout
echo app/page.tsx             - Home page
echo public/                  - Static assets
echo package.json             - Dependencies
echo next.config.js           - Next.js config
echo vercel.json              - Vercel config
echo.
echo ================================================
echo.
echo Ready to go! Type 'npm run dev' to start locally.
echo.
pause
