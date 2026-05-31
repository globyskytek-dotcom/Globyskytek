# Globyskytek Solutions — Website

Modern, responsive IT services company website built with **Next.js 16**, **Tailwind CSS v4**, and **Resend** for real email delivery.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env.local
```
Edit `.env.local` and add your Resend API key:
```
RESEND_API_KEY=re_your_key_here
```

### 3. Get a free Resend API key
1. Go to [resend.com](https://resend.com) → Sign up (free tier = 3,000 emails/month)
2. Dashboard → **API Keys** → **Create API Key**
3. Paste key into `.env.local`

> **Domain verification:** To send FROM `support@globyskyteksolution.com`, add your domain in Resend → Domains and follow DNS steps. Until then emails send from Resend's sandbox.

### 4. Run development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
