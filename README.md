<p align="center">
  <a href="https://abisabdallah.com" target="_blank">
    <img alt="Abis Logo" src="./public/brand/logo.png" width="60" />
  </a>
</p>

<h1 align="center">Abdallah Abis</h1>

<p align="center">
  <em>Personal Portfolio Website</em>
</p>

<br />

<p align="center">
  <img alt="Demo Screenshot" src="./public/brand/demo.png" />
</p>

<br />

> This portfolio was thoughtfully designed and developed by [**Abdallah Abis**](https://twitter.com/Dev_abis) using [**Next.js**](https://nextjs.org/), and is hosted on [**Cloudflare Workers**](https://workers.cloudflare.com/).  
> ✨ Feel free to explore, fork, or contribute!

---

## 🔁 Forking & Attribution

You're welcome to fork this portfolio for your own use—but please be kind and **mention me** somewhere in your version. A little credit goes a long way 💜

---

## 🚀 Getting Started

To get this project up and running locally:

### 1. 📁 Explore the Folder Structure

Start with `start-here.md` to understand the project layout and configuration.

### 2. 🧬 Clone the Repository

```bash
git clone https://github.com/AbdallahAbis/AbdallahAbis-v2.git
cd AbdallahAbis-v2
```

### 3. 📦 Install Dependencies

```bash
yarn
```

### 4. 🧪 Run the Development Server

```bash
yarn dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser to preview the site.

---

## 🏗 Build for Production

To create an optimized production build:

```bash
yarn build
```

This writes a static export to `out/`. Preview it locally the way Cloudflare serves it:

```bash
yarn start
```

---

## 📚 Learn More

To dive deeper into the technologies used:

- [Next.js Docs](https://nextjs.org/docs)
- [Next.js Tutorial](https://nextjs.org/learn)
- [Next.js GitHub Repo](https://github.com/vercel/next.js)

---

## ☁️ Deployment

The site is deployed on Cloudflare Workers (static assets) via Workers Builds, configured in `wrangler.jsonc`:

- Production: every push to `main` runs `yarn build` then `npx wrangler deploy`.
- Pull requests: branch builds run `npx wrangler preview` and get their own `workers.dev` preview URL.

Node 26 and Yarn 1 are pinned in `.node-version` and `package.json`.

---
