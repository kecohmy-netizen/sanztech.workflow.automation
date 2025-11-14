@echo off
echo 🚀 Deploying to Vercel...
echo.

cd /d "%~dp0"

echo 📦 Adding files...
git add .

echo 💾 Committing changes...
git commit -m "Update TikTok verification files"

echo 📤 Pushing to GitHub...
git push origin main

echo.
echo ✅ Done! Vercel will auto-deploy in 2-3 minutes.
echo.
echo Check deployment at: https://vercel.com/kecohmy-7924s-projects/biolinkk
echo.
pause

