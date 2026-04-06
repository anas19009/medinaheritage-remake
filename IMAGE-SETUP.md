# 📸 Adding Images to Medina Heritage

## Quick Setup Guide

### 1. Hero Section Images (3 full-screen slides)
Add images to: `/assets/images/hero/`

**Required Files:**
- `slide-1.webp` - L'Art Vivant / Exhibition slide
- `slide-2.webp` - Rooftop / Restaurant slide  
- `slide-3.webp` - Concept Store / M Vitrine slide

**Recommended Dimensions:** 1920x1080px (or larger)
**Format:** WebP (best) or JPG

**Floating & Scrolling Effects Applied:**
- ✨ Parallax scroll effect (moves at different speed when scrolling)
- 📐 Background attachment creates floating illusion
- 🎬 Smooth transitions between slides

---

### 2. Spaces Gallery Images (4 cards)
Add images to: `/assets/images/spaces/`

**Required Files:**
- `rooftop.webp` - M Rooftop restaurant photo
- `exhibition.webp` - M Exhibition gallery photo
- `vitrine.webp` - M Vitrine store photo
- `zahria.webp` - La Zahria event photo

**Recommended Dimensions:** 1200x800px
**Format:** WebP or JPG

**Scrolling & Floating Effects Applied:**
- 🎯 Clip-path reveal animation (image slides in from top)
- 🖼️ Scale animation on hover (image scales to 1.06x)
- 📱 Smooth transitions when switching spaces
- 🌊 Will-change optimizes performance

---

### 3. News Section Images (3 thumbnails)
Add images to: `/assets/images/news/`

**Required Files:**
- `news-1.webp` - La Zahria ceremony article
- `news-2.webp` - M Exhibition Hassan Hajjaj series
- `news-3.webp` - M Vitrine new creators article

**Recommended Dimensions:** 800x600px
**Format:** WebP or JPG

**Scrolling Effects Applied:**
- 📖 Clip-path vertical reveal (slides in from bottom)
- 🎨 Scale zoom effect on scroll trigger
- ⌛ Staggered animations (each article reveals sequentially)
- 🎬 Image scales from 1.1x down to 1.0x smoothly

---

### 4. Instagram Grid Images (5 showcase images)
Add images to: `/assets/images/instagram/`

**Required Files:**
- `ig-1.webp`
- `ig-2.webp`
- `ig-3.webp`
- `ig-4.webp`
- `ig-5.webp`

**Recommended Dimensions:** 600x600px (square)
**Format:** WebP or JPG

**Floating & Scrolling Effects Applied:**
- 🎪 Clip-path horizontal reveal (slides in from right)
- 🖼️ Hover scale effect (1.06x zoom on hover)
- ✂️ Each image crops perfectly in square grid
- 🌀 Smooth staggered reveals on scroll

---

## Image Optimization Tips

### File Format Choice:
- **WebP** - Best compression, modern browsers ✅ RECOMMENDED
- **JPG** - Best compatibility, slightly larger files
- **PNG** - Use only if transparency needed (larger files)

### Image Compression:
Use these tools to optimize before adding:
- **Online:** TinyPNG, ImageOpt, Squoosh.app
- **Target:** Keep files under 200KB each
- **Quality:** 85-90% is usually imperceptible

### Responsive Images:
- Images automatically scale for mobile
- Use high-quality originals (1920x1080 minimum for hero)
- Platform handles responsive sizing

---

## Image Loading Performance

### Automatic Preloading
Images are preloaded on page mount for better performance:
```javascript
// Happens automatically in pages/index.vue
preloadImages(imageConfig.hero);
preloadImages(imageConfig.spaces);
preloadImages(imageConfig.news);
preloadImages(imageConfig.instagram);
```

### Background Attachment
- Images use `background-attachment: scroll` (default)
- Hero uses `background-attachment: fixed` for parallax
- Optimized with `will-change: transform`

---

## Scrolling Effects Explanation

### Parallax (Hero Background)
```
Page scrolls ↓
Background moves slower → Creates depth illusion ✌️
```

### Clip-Path Reveals
```
Image starts clipped (hidden) → On scroll, clip-path expands → Image reveals smoothly
```

### Scale Effects  
```
Initial: scale(1.1) - zoomed in
On load: scale(1.0) - zoom out smoothly
On hover: scale(1.06) - subtle zoom in
```

### Staggered Animations
```
Item 1 → slight delay → Item 2 → slight delay → Item 3
Creates cascade effect ↓↓↓
```

---

## Testing After Adding Images

1. **Add images to folders** (see paths above)
2. **Refresh browser** at `http://localhost:3000/`
3. **Check effects:**
   - ✅ Hero parallax when scrolling
   - ✅ Space gallery images show with hover zoom
   - ✅ News images clip-reveal on scroll
   - ✅ Instagram grid staggered reveals

4. **If images don't appear:**
   - Check image file names match exactly (case-sensitive)
   - Verify format is `.webp` or `.jpg` (not `.jpeg`)
   - Open browser DevTools (F12) → Network tab → look for 404 errors

---

## Fallback System

If an image fails to load, the system automatically falls back to:
- Semi-transparent background color
- Original CSS gradient (preserved as backup)
- Ensures content remains readable

---

## Example: Adding Hero Images

### Step 1: Prepare Images
- Take/download 3 high-quality photos
- Resize to 1920 x 1080px
- Compress using TinyPNG
- Convert to WebP format

### Step 2: Copy to Project
```
assets/images/hero/
  ├── slide-1.webp   (L'Art Vivant photo)
  ├── slide-2.webp   (Rooftop restaurant)
  └── slide-3.webp   (Concept store)
```

### Step 3: Done! 🎉
- Images automatically load
- Parallax effect works
- No code changes needed!

The `imageConfig.js` file handles everything.

---

## File Naming Convention

**Keep consistent naming:**
- ❌ Don't use: `slide 1.webp`, `Slide_1.webp`, `SLIDE-1.webp`
- ✅ Use: `slide-1.webp`, `rooftop.webp`, `ig-1.webp`

**All lowercase, hyphens for separation**

---

## Questions?

If images still don't appear:
1. Check browser console for errors (F12)
2. Verify file names match `config/images.js`
3. Ensure images are in correct folders
4. Try clearing browser cache (Ctrl+Shift+Delete)
