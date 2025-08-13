# Zen Portfolio - Minimal Storytelling Portfolio

A beautiful, minimal portfolio website built with Next.js, Tailwind CSS, and shadcn/ui components. Features smooth animations with Framer Motion and a zen-inspired design aesthetic.

## 🚀 Features

- **Minimal Design**: Clean, zen-inspired interface with Apple-level aesthetics
- **Smooth Animations**: Framer Motion powered micro-interactions
- **Responsive**: Fully responsive design that works on all devices
- **Modern Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Component Library**: Uses shadcn/ui for consistent, accessible components
- **Performance**: Optimized for fast loading and smooth interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd zen-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Personal Information
Update the following in `app/page.tsx`:
- Name and title in the header
- Contact information (email, phone)
- Social media links in the footer
- Project details and descriptions

### Styling
- Colors and themes can be modified in `tailwind.config.js`
- Global styles are in `app/globals.css`
- Component styles are in their respective files under `components/ui/`

### Content
- Projects array in `app/page.tsx`
- Values/philosophy section
- Contact form (currently a stub - needs backend integration)

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms
The project is compatible with any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📁 Project Structure

```
zen-portfolio/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main portfolio page
├── components/
│   └── ui/                  # shadcn/ui components
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts             # Utility functions
├── public/                  # Static assets
└── package.json
```

## 🎯 Next Steps

- [ ] Add real project images and links
- [ ] Integrate contact form with email service
- [ ] Add blog section
- [ ] Implement dark/light mode toggle
- [ ] Add SEO optimization
- [ ] Set up analytics

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ by [Your Name]
