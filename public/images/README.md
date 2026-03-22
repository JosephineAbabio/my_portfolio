# Images Directory

This folder contains all the images for your portfolio.

## How to Add Your Images

1. **Hero Profile Image**: 
   - Place your profile photo here with the name `profile.jpg` (or `.png`, `.webp`)
   - Recommended size: 600x700px (but any size works, the CSS will handle it)
   - Recommended format: JPEG or PNG

2. **Other Images**:
   - Add any other portfolio/project images here
   - Update the paths in `src/config/images.js` to reference them

## Example Structure
```
public/images/
├── profile.jpg          (your hero section image)
├── project-1.jpg        (optional: for projects section)
├── project-2.jpg        (optional: for projects section)
└── ...
```

## File Size Tips
- Keep images under 500KB for faster loading
- Use `.webp` format for better compression
- Compress images using tools like TinyPNG or ImageOptim

## Updating Image Paths
Once you add your images, update the paths in `src/config/images.js`:

```javascript
export const images = {
  heroProfile: '/images/profile.jpg',  // Change filename as needed
  projectImage1: '/images/project-1.jpg',
  // Add more as needed...
}
```
