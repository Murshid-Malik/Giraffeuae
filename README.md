# Zoomline Engineering Website

A professional three-page website for Zoomline Engineering Company with a green color theme, featuring an auto-rotating slideshow and modern, responsive design.

## 📁 Project Structure

```
zoomlion/
├── index.html          # Homepage with slideshow
├── about.html          # About page
├── contact.html        # Contact page with form
├── styles.css          # Main stylesheet with green theme
├── script.js           # JavaScript for slideshow and interactions
├── images/             # Image directory
│   ├── logo.png        # Company logo (image 1)
│   ├── slide1.jpg      # Slideshow image 1 (image 2)
│   └── slide2.jpg      # Slideshow image 2 (image 3)
└── README.md           # This file
```

## 🎨 Features

### Homepage (index.html)
- **Logo Placement**: Zoomline logo positioned in top-right corner
- **Auto-Rotating Slideshow**: 
  - 2 professional engineering images
  - Auto-rotation every 6 seconds (5-7 second range)
  - Manual navigation with left/right arrow buttons
  - Slide indicators (dots) at the bottom
  - Smooth transitions between slides
  - Keyboard navigation support (arrow keys)
  - Pause on hover
- **Features Section**: Four feature cards showcasing services
- **About Preview Section**: Brief company introduction with CTA

### About Page (about.html)
- Company information and mission
- Core values section
- Why choose Zoomline section
- Professional layout with green theme

### Contact Page (contact.html)
- Contact form with validation
- Contact information display
- Services listing
- Form submission handling

## 🎨 Design Theme

- **Color Scheme**: Professional shades of green
  - Primary Green: #2d5f3f
  - Secondary Green: #4a7c59
  - Light Green: #6b9f7a
  - Accent Green: #3d8b5c
  - Dark Green: #1a3d26

- **Typography**: Modern, professional fonts (Segoe UI, Arial)
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 📸 Image Requirements

Place the following images in the `images/` directory:

1. **logo.png** - Company logo (recommended size: 120x120px or larger)
   - Will be displayed in the top-right corner
   - Should have transparent background (PNG format)

2. **slide1.jpg** - First slideshow image (recommended size: 1920x600px or larger)
   - Professional engineering/construction image
   - Landscape orientation

3. **slide2.jpg** - Second slideshow image (recommended size: 1920x600px or larger)
   - Professional engineering/construction image
   - Landscape orientation

### Image Placeholder Notes
- If images are not available, the website will display placeholder areas
- The slideshow will show green background placeholders if images fail to load
- Replace placeholder images with your actual professional engineering images

## 🚀 Setup Instructions

1. **Add Your Images**
   - Place your logo as `images/logo.png`
   - Place your slideshow images as `images/slide1.jpg` and `images/slide2.jpg`
   - Ensure images are optimized for web (compressed but high quality)

2. **Open the Website**
   - Simply open `index.html` in a web browser
   - Or use a local development server:
     ```bash
     # Using Python 3
     python3 -m http.server 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     ```
   - Then navigate to `http://localhost:8000`

3. **Customize Content**
   - Edit HTML files to update text content
   - Modify `styles.css` to adjust colors, fonts, or layout
   - Update `script.js` to change slideshow timing or add features

## 🔧 Technical Details

### Slideshow Functionality
- **Auto-rotation**: Changes slides every 6 seconds
- **Manual Controls**: 
  - Left/Right arrow buttons
  - Clickable slide indicators
  - Keyboard arrow keys
- **User Interaction**: 
  - Pauses on hover
  - Resets timer when manually navigated
- **Transitions**: Smooth fade effect between slides

### Responsive Design
- **Desktop**: Full-width layout with all features
- **Tablet**: Adjusted grid layouts, optimized navigation
- **Mobile**: Single column layout, touch-friendly controls

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Customization Guide

### Changing Slideshow Timing
Edit `script.js`, line ~25:
```javascript
const slideIntervalTime = 6000; // Change to desired milliseconds (5000-7000)
```

### Changing Colors
Edit `styles.css`, update CSS variables in `:root` section:
```css
:root {
    --primary-green: #2d5f3f;  /* Change to your preferred green */
    --secondary-green: #4a7c59;
    /* ... */
}
```

### Adding More Slides
1. Add new slide HTML in `index.html`:
```html
<div class="slide">
    <img src="images/slide3.jpg" alt="Engineering Project 3" class="slide-image">
    <div class="slide-overlay">
        <div class="slide-content">
            <h2>Your Title</h2>
            <p>Your Description</p>
        </div>
    </div>
</div>
```

2. Add new indicator:
```html
<span class="indicator" data-slide="2"></span>
```

3. Update JavaScript (the code automatically handles dynamic slide counts)

## 🐛 Troubleshooting

### Images Not Displaying
- Check that image files are in the `images/` directory
- Verify file names match exactly (case-sensitive)
- Ensure images are in correct format (PNG for logo, JPG for slides)

### Slideshow Not Working
- Check browser console for JavaScript errors
- Ensure `script.js` is loaded correctly
- Verify HTML structure matches the expected format

### Styling Issues
- Clear browser cache
- Check that `styles.css` is linked correctly
- Verify CSS file path in HTML `<head>`

## 📧 Contact Form

The contact form includes client-side validation. To make it functional:

1. **Backend Integration**: Connect to a server-side script (PHP, Node.js, etc.)
2. **Email Service**: Use services like EmailJS, Formspree, or SendGrid
3. **Database**: Store form submissions in a database

Current implementation shows a success message on submission (simulated).

## ✅ Checklist

- [x] Homepage with slideshow
- [x] Logo in top-right corner
- [x] Auto-rotating slideshow (5-7 seconds)
- [x] Manual navigation arrows
- [x] Slide indicators
- [x] Green color theme
- [x] Responsive design
- [x] About page
- [x] Contact page with form
- [x] Cross-browser compatibility
- [x] Smooth transitions
- [x] Professional typography

## 📄 License

This website template is created for Zoomline Engineering Company.

## 👨‍💻 Development Notes

- All code is commented for easy understanding
- Follows modern web development best practices
- Uses semantic HTML5
- CSS3 with modern features (Grid, Flexbox)
- Vanilla JavaScript (no dependencies)
- Mobile-first responsive approach

---

**Note**: Replace placeholder content and images with your actual company information and professional images for best results.

# Giraffeuae
