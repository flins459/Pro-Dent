# Pro Dent Dental Clinic - Vercel Deployment Guide

This project is optimized for deployment on [Vercel](https://vercel.com).

## Deployment Steps

1. **Push to GitHub/GitLab/Bitbucket**: Ensure your code is in a git repository.
2. **Import to Vercel**:
   - Go to the Vercel Dashboard and click "New Project".
   - Import your repository.
3. **Configure Project**:
   - **Framework Preset**: Vercel should automatically detect **Vite**.
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Environment Variables**:
   - Add `GEMINI_API_KEY` to the Environment Variables section in Vercel if your app uses AI features.
5. **Deploy**: Click "Deploy".

## Client-Side Routing
The project includes a `vercel.json` file that ensures all routes are redirected to `index.html`, which is required for Single Page Applications (SPAs) using `react-router-dom`.

## Local Development
```bash
npm install
npm run dev
```
