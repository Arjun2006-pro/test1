# Will You Marry Me

A cinematic, mobile-friendly proposal page built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and canvas-confetti.

## Run locally

1. Install Node.js 18.17 or later.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` and optionally add your Formspree endpoint.
4. Start the development server: `npm run dev`
5. Open `http://localhost:3000`.

Before building, run `npm run typecheck` and `npm run build`.

## Make it yours

1. **Fork** this repository on GitHub.
2. **Upload photos** to `public/photos/` using the filenames `1.jpg`, `2.jpg`, `3.jpg`, and `4.jpg`. Add optional background music as `public/music.mp3`.
3. **Edit the words** in `lib/content.ts`. Change `herName`, the four `storyMilestones`, all 15 `reasons`, `proposalText`, `yesMessage`, and `footerName`.
4. **Set up the Yes notification (optional):** create a form at [Formspree](https://formspree.io), copy its endpoint, and add it in Vercel as `NEXT_PUBLIC_FORMSPREE_URL`. The site still works without it.
5. **Deploy to Vercel:** sign in to [Vercel](https://vercel.com), choose **Add New → Project**, import your forked GitHub repository, keep the detected Next.js settings, add the environment variable if using Formspree, and click **Deploy**.
6. **Share the link** Vercel gives you.

## Notes

- All editable page copy is centralized in `lib/content.ts`.
- Music starts paused and can only be started by pressing the music toggle.
- The No button is deliberately playful; it moves when hovered or focused and changes its wording when clicked.
- The page respects `prefers-reduced-motion`.
- Photos use `next/image` and the Next.js image optimizer.
- Formspree notifications are sent from the browser. Do not put private API keys in `NEXT_PUBLIC_` variables.
