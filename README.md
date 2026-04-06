# BuddyScript UI ✨

BuddyScript is a premium, modern social media platform built with Next.js 15, React, and Tailwind CSS. The interface emphasizes high-quality aesthetics, smooth micro-interactions via Framer Motion, and a flawless user experience across all devices.

🔗 **Live Production URL:** [https://buddyscript-ui.vercel.app](https://buddyscript-ui.vercel.app)

## 🌟 Key Features

- **Premium UI/UX:** Dark mode support, glassmorphism UI elements, and glowing gradient effects designed to "wow" the user.
- **Social Feed Architecture:** Features a robust social feed displaying posts dynamically with newest-first ordering.
- **Deep Threaded Conversations:** Ability to view posts, drop top-level comments, and create nested replies seamlessly underneath comments—all fully interactive.
- **Like & Reaction System:** Real-time like counts and visual feedback for Posts, Comments, and Replies instantly connected to the backend.
- **Privacy Controls:** Post creation includes a visibility toggle ("Public" vs "Private"), with instant state UI reflection.
- **Profile Management:** View and edit personal profile information such as nicknames, real names, and user avatars. 
- **Security & Authorization:** Integrated JWT-based secure authentication context bridging the Next.js frontend with the secured Express backend.

## 💻 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Library:** React 19
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript
- **Notifications:** React Hot Toast
- **Deployment:** Vercel

## 🚀 Getting Started Locally

1. **Clone & Install**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env.local` file in the root and add:
   ```env
   NEXT_PUBLIC_BASE_API=http://localhost:5000/api
   ```
   *(Swap local API with the production Vercel URL when testing against the live server!)*

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:3000` to see the application.

## 🛠️ Build & Deploy

The build relies entirely on zero-config Next.js Vercel configurations.
```bash
npm run build
npx vercel --prod
```
