# 🎯 QUICK START: Add Images & Get Effects

## 3-Minute Setup

### What You Need
- 12 total images (WebP or JPG format)
- Recommended sizes (see below)

### The 3 Steps

#### 1️⃣ Prepare Your Images
```
Hero Slides (3)        → 1920×1080px each
Space Cards (4)        → 1200×800px each
News Thumbnails (3)    → 800×600px each
Instagram Grid (5)     → 600×600px each (square)

💡 Use: TinyPNG.com to compress, then convert to WebP
```

#### 2️⃣ Copy to Folders
```
assets/images/hero/          → slide-1.webp, slide-2.webp, slide-3.webp
assets/images/spaces/        → rooftop.webp, exhibition.webp, vitrine.webp, zahria.webp
assets/images/news/          → news-1.webp, news-2.webp, news-3.webp
assets/images/instagram/     → ig-1.webp, ig-2.webp, ig-3.webp, ig-4.webp, ig-5.webp
```

#### 3️⃣ Refresh Browser
```
http://localhost:3000 → F5 → Done! ✅
```

---

## Automatic Effects Included

Once images are added, you get:

✨ **Hero Section**
- Parallax scroll effect (background moves slower)
- Creates cinematic depth illusion

🖼️ **Space Gallery**
- Hover zoom (1.06x scale)
- Smooth transitions between spaces
- Clip-path reveal animation

📰 **News Section**
- Scroll-triggered reveals
- Staggered reveals (items appear sequentially)
- Scale zoom effect

📸 **Instagram Grid**
- Staggered clip-path reveals
- Hover zoom effects
- Smooth grid animations

---

## Image Configuration

All images are managed in: `config/images.js`

No code changes needed! Just add images and they're used automatically.

```
imageConfig.hero        → Hero carousel backgrounds
imageConfig.spaces      → Space gallery images
imageConfig.news        → News article images
imageConfig.instagram   → Instagram showcase images
```

---

## Files Modified/Created

✅ `config/images.js` - Image paths configuration
✅ `composables/useImages.ts` - Image helper functions
✅ `pages/index.vue` - Updated to use images
✅ `assets/css/main.css` - Enhanced for image animations
✅ `assets/images/` - Directory structure created
✅ `IMAGE-SETUP.md` - Detailed guide
✅ `IMAGES-READY.md` - Complete documentation

---

## Scrolling Effects Explained

### Parallax (Hero)
```
As you scroll down, hero background moves slower
= Cinematic depth effect 🎬
```

### Clip-Path Reveals
```
Image starts hidden/clipped
As you scroll to it, it reveals
= Smooth entrance effect 📖
```

### Scale Animations
```
Images start at 1.1x (zoomed in)
Animate to 1.0x (natural size)
= Zoom focus effect 🔍
```

### Floating Icons
```
Feature icons float up/down continuously
= Subtle motion that draws attention ✨
```

---

## Performance Tips

1. **Use WebP Format** → Smallest file size ⚡
2. **Compress Images** → Use TinyPNG.com 📦
3. **Keep Files Light** → < 500KB per image ideal
4. **Match Dimensions** → Prevents stretching 📐

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Images not showing | Check file names (case-sensitive) |
| Wrong image appears | Verify file placement in correct folder |
| Animations laggy | Reduce image file sizes |
| 404 errors in console | Image path/name mismatch |

---

## Testing Checklist

- [ ] All 12 images added to correct folders
- [ ] File names match exactly
- [ ] Images are .webp or .jpg format
- [ ] Browser refreshed (F5)
- [ ] Heroes show parallax on scroll
- [ ] Gallery images hover-zoom works
- [ ] News images clip-reveal on scroll
- [ ] Instagram grid reveals smoothly

---

## File Naming Reference

**Hero:**
- `/assets/images/hero/slide-1.webp`
- `/assets/images/hero/slide-2.webp`
- `/assets/images/hero/slide-3.webp`

**Spaces:**
- `/assets/images/spaces/rooftop.webp`
- `/assets/images/spaces/exhibition.webp`
- `/assets/images/spaces/vitrine.webp`
- `/assets/images/spaces/zahria.webp`

**News:**
- `/assets/images/news/news-1.webp`
- `/assets/images/news/news-2.webp`
- `/assets/images/news/news-3.webp`

**Instagram:**
- `/assets/images/instagram/ig-1.webp`
- `/assets/images/instagram/ig-2.webp`
- `/assets/images/instagram/ig-3.webp`
- `/assets/images/instagram/ig-4.webp`
- `/assets/images/instagram/ig-5.webp`

---

## Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| WebP | ✅ | ✅ | ❌ | ✅ |
| Background Images | ✅ | ✅ | ✅ | ✅ |
| CSS Animations | ✅ | ✅ | ✅ | ✅ |
| Clip-Path | ✅ | ✅ | ✅ | ✅ |

*Use JPG fallback for Safari WebP support*

---

## What's Working

✅ Parallax scrolling architecture
✅ Clip-path reveal system
✅ Scale/hover animations
✅ Staggered reveals
✅ Image preloading
✅ GPU acceleration (will-change)
✅ Mobile responsive

---

## Ready to Use!

The infrastructure is complete and tested. Just add your images and all effects work automatically.

Server running: `http://localhost:3000`

**Next Step:** 👉 [ADD YOUR IMAGES](IMAGE-SETUP.md)
