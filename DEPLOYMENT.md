# Deployment Guide

## Local Development

### Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Test Before Deploying

```bash
# Build locally
npm run build

# Start production server
npm start
```

## Vercel Deployment (Recommended)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"

### Step 3: Custom Domain

1. In Vercel dashboard, go to Settings
2. Add your custom domain
3. Update DNS records (instructions in Vercel)

## Environment Variables (Production)

In Vercel dashboard:

1. Go to Settings → Environment Variables
2. Add your production variables:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
RESEND_API_KEY=your_api_key (optional)
```

## Alternative Deployments

### Netlify

```bash
npm run build
# Drag & drop 'out' folder to Netlify
```

### AWS Amplify

```bash
npm install -g @aws-amplify/cli
amplify init
amplify publish
```

### DigitalOcean App Platform

1. Push to GitHub
2. Connect GitHub to DigitalOcean
3. Deploy with auto-updates

### Self-Hosted

```bash
# Build the app
npm run build

# Start production server
npm start
```

## Performance Optimization

### Images

- Use WebP format
- Optimize with Next.js Image component
- Keep under 100KB per image

### Code

- Tree-shaking enabled by default
- Code splitting automatic
- CSS minified in production

### Caching

- Static pages cached at edge
- Set cache headers in `next.config.js`

## Monitoring

### Google Analytics

Add to `app/layout.tsx`:

```typescript
<Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=GA_ID`} />
```

### Error Tracking

- Sentry
- LogRocket
- Rollbar

## SSL Certificate

Vercel provides free SSL by default. For self-hosted:

```bash
# Let's Encrypt (free)
certbot certonly --standalone -d yourdomain.com
```

## Database (Optional)

For storing form submissions:

- Supabase (PostgreSQL)
- Firebase
- MongoDB
- Planetscale (MySQL)

## Email Service Setup

### Resend (Recommended)

```bash
npm install resend
```

Update `/app/api/schedule-call/route.ts`:

```typescript
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Send email in route handler
await resend.emails.send({
  from: "hello@yourdomain.com",
  to: email,
  subject: "Your Strategy Call is Confirmed",
  html: `...`,
});
```

### SendGrid

```bash
npm install @sendgrid/mail
```

```typescript
import sgMail from "@sendgrid/mail";
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

await sgMail.send({
  to: email,
  from: "hello@yourdomain.com",
  subject: "Your Strategy Call is Confirmed",
  html: `...`,
});
```

## CRM Integration (Optional)

Send form data to:

- HubSpot
- Pipedrive
- Zapier
- Make.com

Example with Zapier webhook:

```typescript
await fetch(process.env.ZAPIER_WEBHOOK_URL, {
  method: "POST",
  body: JSON.stringify({
    fullName,
    email,
    company,
    phone,
  }),
});
```

## Security

### Headers

Add to `next.config.js`:

```javascript
async headers() {
  return [
    {
      source: "/:path*",
      headers: [
        {
          key: "X-Content-Type-Options",
          value: "nosniff",
        },
        {
          key: "X-Frame-Options",
          value: "DENY",
        },
        {
          key: "X-XSS-Protection",
          value: "1; mode=block",
        },
      ],
    },
  ];
}
```

### Environment Variables

Never commit:
- API keys
- Database credentials
- Secrets

Always use `.env.local` locally and Vercel Settings in production.

## Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Build again
npm run build
```

### Site is Slow

- Check Lighthouse report
- Optimize images
- Reduce JavaScript
- Enable caching

### Forms Not Submitting

- Check API route in browser DevTools Network tab
- Verify environment variables
- Check email service credentials

## SSL/TLS

Vercel provides free SSL. For production domains:

1. SSL enabled by default
2. Auto-renewal by Vercel
3. No additional setup needed

## Backups

For self-hosted deployments:

```bash
# Backup entire directory
tar -czf backup-$(date +%Y%m%d).tar.gz .

# Push to cloud storage
# AWS S3, Google Cloud, Backblaze, etc.
```

## Scaling

As traffic grows:

1. Vercel auto-scales (no action needed)
2. Database connection pooling (if using database)
3. CDN for static assets (automatic)
4. Consider caching layer (Redis) for high traffic

---

Need more help? Check the [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
