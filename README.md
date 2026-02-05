# Adam Griffith Personal Website

A clean, editorial-style personal website built with Astro.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Adding Content

### Legal Blog Posts

Create new `.astro` files in `src/pages/legal/`:

```astro
---
import Post from '../../layouts/Post.astro';
---

<Post
  title="Your Post Title"
  date={new Date("2025-01-15")}
  description="Brief description for index pages"
  tags={["tag1", "tag2"]}
>
  <p>Your content here...</p>
</Post>
```

Then add the post to the index in `src/pages/legal/index.astro`.

### Photo Posts

Create new `.astro` files in `src/pages/photos/`:

```astro
---
import PhotoPost from '../../layouts/PhotoPost.astro';

const images = [
  { src: "/images/photos/image1.jpg", caption: "Optional caption" },
  { src: "/images/photos/image2.jpg" }
];
---

<PhotoPost
  title="Post Title"
  date={new Date("2025-01-20")}
  images={images}
/>
```

Add images to `public/images/photos/` and update `src/pages/photos/index.astro`.

## Deployment

Works with Cloudflare Pages, Netlify, or Vercel:

```bash
npm run build
```

Deploy the `dist/` folder.
