# The Daily Notebook

A personal blog built with React and Vite for the **React Components and Props Lab**. The project demonstrates composing components, passing data down with props, and rendering a list of articles from a single data source.

**Author:** Asman Mustafa

## Component Tree

```text
App
├── Header
├── About
└── ArticleList
    └── Article (one per post)
```

- **App** imports `blogData` and passes the relevant props to each child.
- **Header** renders the blog name.
- **About** renders the author portrait and bio.
- **ArticleList** maps over the posts and renders an **Article** for each one.
- **Article** renders the title, date, and preview for a single post.

## Data Flow

All blog content lives in `src/data/blog.js`:

```js
const blogData = {
  name,
  image,
  about,
  posts: [{ id, title, date, preview }],
};
```

`App` imports that object and passes its values down as props:

```jsx
<Header name={blogData.name} />
<About image={blogData.image} about={blogData.about} />
<ArticleList posts={blogData.posts} />
```

`ArticleList` then passes each post's `title`, `date`, and `preview` to `Article`, with a unique `key` for every item.

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite to view the site.

## Testing

```bash
npx vitest run
```

The starter test suite covers all five components:

- App renders the header, aside, and main sections.
- Header renders a `<header>` and the blog name.
- About renders an `<aside>`, a blog logo with alt text, the default placeholder image, and the about text.
- ArticleList renders a `<main>` with one Article per post.
- Article renders the title, date, default date, and preview.

**Current result:** 5 test files and 14 tests passing.

## Build

```bash
npm run build
```

The production build is written to `dist/`.

## Project Structure

```text
src/
├── assets/
│   └── asman-mustafa.jpg
├── components/
│   ├── About.jsx
│   ├── App.jsx
│   ├── Article.jsx
│   ├── ArticleList.jsx
│   └── Header.jsx
├── data/
│   └── blog.js
├── __tests__/
├── index.css
└── main.jsx
```

## Assignment Checklist

- [x] Personal blog created
- [x] Component tree designed and implemented
- [x] Separate file for each component
- [x] Components connected through `App`
- [x] Blog content stored in `blog.js` and imported into `App`
- [x] Data passed down using props
- [x] Automated tests passing
- [x] Production build verified
- [x] Work committed and pushed to GitHub
