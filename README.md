# Fastbook Notes Blog

A beautiful, responsive static blog for showcasing fastai/fastbook Jupyter notebooks.

![Fastbook Notes](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4+-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4+-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- 📚 **20 Chapters** - Complete fastbook content organized and accessible
- 🔍 **Search** - Filter chapters by title or description
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive** - Mobile-friendly design with collapsible sidebar
- ⚡ **Fast** - Static export optimized for Vercel deployment
- 🎨 **Beautiful UI** - Modern design with gradient accents and smooth animations

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Jupyter installed (for converting notebooks)
- fastbook notebooks downloaded

### Installation

1. **Clone or download this project:**
   ```bash
   cd fastbook-blog
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add your notebooks:**
   
   Place your `.ipynb` files in a `notes/` folder (at project root or any convenient location).

4. **Convert notebooks to HTML:**
   ```bash
   jupyter nbconvert --to html notes/*.ipynb --output-dir public/notes/
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Project Structure

```
fastbook-blog/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage with chapter grid
│   ├── globals.css         # Global styles
│   └── notes/
│       └── [slug]/
│           └── page.tsx    # Chapter viewer page
├── components/
│   ├── ChapterCard.tsx     # Chapter card component
│   ├── Header.tsx          # Top navigation header
│   ├── SearchBar.tsx       # Search input component
│   ├── Sidebar.tsx         # Side navigation
│   └── ThemeToggle.tsx     # Dark mode toggle
├── lib/
│   └── chapters.ts         # Chapter data and helpers
├── public/
│   └── notes/              # HTML notebooks go here
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── package.json
```

## Deployment

### Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/fastbook-blog.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Click "Deploy"

   That's it! Your site will be live in minutes.

### Build for Static Hosting

```bash
npm run build
```

The static files will be in the `out/` directory, ready for any static hosting service.

## Customization

### Adding/Modifying Chapters

Edit `lib/chapters.ts` to update the chapter list:

```typescript
export const chapters: Chapter[] = [
  {
    slug: '01_intro',           // Must match HTML filename (without .html)
    title: 'Chapter 1: Intro',
    description: 'Introduction to deep learning',
    number: 1,
  },
  // ... more chapters
];
```

### Styling

- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component-specific styles are inline using Tailwind classes

### Adding New Pages

Create new files in the `app/` directory following Next.js App Router conventions.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel (static export)

## License

This project is open source. The fastbook content is licensed under GPL v3 by fast.ai.

## Acknowledgments

- [fastai/fastbook](https://github.com/fastai/fastbook) - The amazing deep learning course content
- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vercel](https://vercel.com/) - Deployment platform

---

Built with ❤️ for the deep learning community
