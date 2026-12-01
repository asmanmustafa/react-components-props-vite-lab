import portrait from "../assets/asman-mustafa.jpg";

const blogData = {
  name: "The Daily Notebook",
  image: portrait,
  about:
    "I'm Asman Mustafa, a software engineer writing about React, design systems, and the small decisions that make interfaces feel alive. Welcome to my corner of the internet.",
  posts: [
    {
      id: 1,
      title: "Getting Started with React",
      date: "January 10, 2024",
      preview:
        "React is a JavaScript library for building user interfaces. In this post we look at components, JSX, and how small pieces of UI fit together.",
    },
    {
      id: 2,
      title: "Understanding Props in React",
      date: "February 5, 2024",
      preview:
        "Props let a parent component pass data down to its children. They are read-only, which keeps the flow of information predictable and easy to debug.",
    },
    {
      id: 3,
      title: "CSS Modules vs Styled Components",
      date: "March 15, 2024",
      preview:
        "Styling in React can be handled in many ways. Here we compare plain CSS, CSS Modules, and styled-components so you can pick the right tool for a project.",
    },
  ],
};

export default blogData;
