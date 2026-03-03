# Corporate Digital Positioning Website

A premium, production-ready Next.js website for positioning established Nigerian enterprises for competitive advantage through strategic digital architecture.

## Features

- **9-Section Homepage** with strategic positioning framework
- **Strategy Call Booking** with form validation
- **Responsive Design** - Dark, corporate aesthetic
- **Performance Optimized** - Built with Next.js 15
- **TypeScript Support** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Form Validation** - React Hook Form + Zod
- **Mobile Friendly** - Works on all devices

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
corporate-authority-website/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── strategy-call/      # Strategy call booking page
│   └── api/                # API routes
├── components/
│   ├── common/             # Reusable components
│   ├── layout/             # Navigation, Footer
│   └── sections/           # Homepage sections
├── styles/                 # Global styles
├── public/                 # Static assets
└── tailwind.config.ts      # Tailwind configuration
```

## Customization

### Update Content

Edit the content directly in the component files:

- `components/sections/Hero.tsx` - Hero section
- `components/sections/ProblemSection.tsx` - Problems/pain points
- `components/sections/FrameworkSection.tsx` - StrategyVault™ framework
- `components/sections/PackagesSection.tsx` - Service packages
- `components/sections/FAQSection.tsx` - FAQ section

### Update Colors

Edit `tailwind.config.ts` to change the color palette:

```typescript
colors: {
  "corporate-dark": "#0F1419",
  "corporate-navy": "#1A2332",
  "corporate-accent": "#2563EB",
}
```

### Update Navigation

Edit `components/layout/Navigation.tsx` to change menu items, logo, or branding.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Set environment variables in settings
5. Deploy

```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms

This Next.js app can be deployed to:

- Netlify
- AWS Amplify
- DigitalOcean
- Self-hosted servers

## Email Integration

To add email notifications for form submissions:

1. **Option A: Resend**
   ```bash
   npm install resend
   ```
   Add your API key to `.env.local`:
   ```
   RESEND_API_KEY=your_api_key
   ```

2. **Option B: SendGrid**
   ```bash
   npm install @sendgrid/mail
   ```

3. **Option C: Your Own Email Service**
   Update `/app/api/schedule-call/route.ts`

## Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Technologies

- **Next.js 15** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Lucide Icons** - SVG icons

## Performance

Lighthouse scores target:

- ✓ Performance: 90+
- ✓ Accessibility: 95+
- ✓ Best Practices: 95+
- ✓ SEO: 95+

## Contributing

This is a client project. For customizations:

1. Update content in component files
2. Test locally with `npm run dev`
3. Build with `npm run build`
4. Deploy to production

## Support

For technical questions, refer to:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

## License

Proprietary - All rights reserved.

---

Built with Next.js for premium corporate positioning.
