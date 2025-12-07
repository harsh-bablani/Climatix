# CLIMATIX Website

Modern responsive website for CLIMATIX - Innovating for a Sustainable Future.

## Tech Stack

- React 18
- TypeScript
- TailwindCSS
- Vite

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Features

- ✅ Fully responsive design
- ✅ Smooth scrolling navigation
- ✅ Clean animations
- ✅ WhatsApp integration
- ✅ Contact form
- ✅ Product showcase
- ✅ Modern UI with brand colors (blue, green, white, grey)

## Configuration

### WhatsApp Integration

Update the phone number in the following files:
- `src/components/Hero.tsx` (line ~15)
- `src/components/Products.tsx` (line ~6)
- `src/components/Contact.tsx` (line ~27 and ~50)

Replace `'1234567890'` with your actual WhatsApp business number (include country code, e.g., '919876543210' for India).

### Images

Place your images in the following locations:

- **Hero Background**: `public/images/hero-background.jpg`
  - Recommended: Clean kitchen/home appliance scenery (1920x1080 or larger)
  
- **Product Images**:
  - `public/images/products/chest-freezer.jpg` - Chest Freezer product image
  - `public/images/products/avr.jpg` - AVR product image
  
- **CEO Profile**: `public/images/ceo/neeraj-vatwani.jpg`
  - Recommended: Square image (400x400 or larger)

- **Logo** (optional): `public/images/logo.png` or `logo.svg`
  - Can be used to replace the text logo in Header and Hero sections

**Note**: The components include fallback placeholders if images are not found, so the site will still work without images initially.

## Project Structure

```
src/
  components/
    Header.tsx
    Hero.tsx
    About.tsx
    Products.tsx
    Contact.tsx
    Footer.tsx
  App.tsx
  main.tsx
  index.css
```

