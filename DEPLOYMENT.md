# Deployment Guide

## Production Build

The project has been built for production. Build artifacts are in `.output/` directory.

### Build Output
```
.output/
  ├── public/       # Static assets (client build)
  └── server/       # Server runtime (Node.js)
```

## Deployment Options

### 1. **Vercel** (Recommended)
Deploy with one click on Vercel:
```bash
npm run build
# Push to GitHub, connect repo to Vercel
# Auto-deploys on push to main
```

### 2. **Railway.app**
Deploy to Railway:
```bash
npm install -g railway
railway up
```

### 3. **Node.js Server (Self-Hosted)**
```bash
# Install dependencies in production
npm install --omit=dev

# Run the built application
node .output/server/index.mjs
```
Default port: `3000`

Add to package.json for hosting:
```json
"start": "node .output/server/index.mjs"
```

### 4. **Docker**
Create `Dockerfile`:
```dockerfile
FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

COPY .output .output

EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
```

Build and run:
```bash
docker build -t medina-heritage .
docker run -p 3000:3000 medina-heritage
```

### 5. **Environment Variables**
Currently no environment variables required. If needed, add to `.env`:
```
# .env
BASE_URL=https://yourdomain.com
```

## Pre-Deployment Checklist

- ✅ Production build successful (`.output/` generated)
- ✅ All images verified in `/public/images/`
- ✅ `.gitignore` configured
- ✅ `package.json` has build script
- ✅ Dependencies optimized (GSAP only runtime dependency)

## Performance

- Total build size: 1.96 MB (487 KB gzip)
- Client bundle: ~172 KB (gzip: ~65 KB)
- Static assets: ~150 KB

## After Deployment

1. Test on production URL
2. Verify images load correctly
3. Test animations (GSAP ScrollTrigger)
4. Check responsive design on mobile
5. Monitor performance metrics

## Troubleshooting

**Issue**: Images not loading
- Check image paths in `/public/images/`
- Verify relative paths start with `/images/`

**Issue**: Animations not working
- Ensure GSAP library loaded (production build includes it)
- Check browser console for JavaScript errors

**Issue**: High memory usage
- Memory usage is normal for Node.js process
- Consider using PM2 for process management on VPS
