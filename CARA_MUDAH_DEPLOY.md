# 🚀 Cara Mudah Deploy

## ✅ Option 1: Double-Click Script (Paling Mudah!)

1. **Double-click file:** `deploy.bat`
2. **Tunggu** sampai selesai
3. **Done!** Vercel akan auto-deploy

## ✅ Option 2: Vercel Dashboard (Manual Redeploy)

1. Buka: https://vercel.com/kecohmy-7924s-projects/biolinkk
2. Klik tab **"Deployments"**
3. Klik **"..."** (three dots) pada latest deployment
4. Pilih **"Redeploy"**
5. Tunggu 2-3 minit

**Note:** Ini akan redeploy dengan code yang sama (dari last commit). Kalau nak update files, kena push dulu.

## ✅ Option 3: Vercel CLI (Jika Install)

```powershell
# Install Vercel CLI (sekali je)
npm install -g vercel

# Deploy
cd D:\New202\Biolinks
vercel --prod
```

## ✅ Option 4: GitHub Web Interface

1. Buka GitHub repo
2. Upload files melalui web interface
3. Commit & push
4. Vercel auto-deploy

---

**Recommended:** Guna `deploy.bat` - double-click je! 🚀

