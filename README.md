# Nuxt 3 Intercepting Routes (Instagram-style Modal)

A robust demonstration of how to implement **Intercepting Routes** (similar to Next.js `(.)` syntax) in Nuxt 3. 

This pattern allows you to open a detail view (like a photo) in a modal while keeping the context of the feed in the background, but ensuring that **refreshing the page** or **sharing the link** leads to a standalone page.

## 🔗 Reference
This project implements the architecture described in the [Next.js Intercepting Routes Documentation](https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes), adapted for the Nuxt 3 ecosystem.

## ✨ Features

- **Soft Navigation:** Clicking an item changes the URL but opens a modal without a full page reload.
- **Deep Linking:** Accessing `/photo/123` directly renders a full, SEO-optimized standalone page.
- **Browser History:** The Back button closes the modal correctly; Forward button re-opens it.
- **SEO Optimized:** Uses semantic `<a>` tags for crawlers while intercepting clicks for users.

## 🛠️ Tech Stack

- **Nuxt 3**
- **Vue 3** (Composition API)
- **Tailwind CSS** (for styling)

## 🚀 How it works

1. **The Crawler Path:** We use standard `<a>` tags pointing to dynamic routes. Search engines see valid links and index the content.
2. **The User Path:** JavaScript intercepts the click event. Instead of navigating, it pushes a state to the History API and opens a component overlay.
3. **The Standalone Path:** If the URL is accessed directly (SSR), Nuxt renders `pages/photo/[id].vue` instead of the feed.

## 📦 Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
