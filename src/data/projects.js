// ============================================================
// PROJECTS. Edit each project here.
//  - github: replace <repo> with the real repository name.
//  - demo:   paste the live website link (leave "" until deployed).
//  - image:  put a file in public/projects/ and write its name, e.g. "forum.png".
//            If the file is missing, a placeholder cover is shown.
//  - tech / features: check these and edit anything that isn't accurate.
// ============================================================
export const projects = [
  {
    name: "AI-Powered Evangadi Forum",
    featured: true,
    // status: "In development",
    description:
      "A Q&A forum for course cohorts with AI-assisted search. Questions are found by meaning, and a RAG feature answers from course documents.",
    features: [
      "Semantic search with Gemini embeddings",
      "Course-document RAG",
      "Express + MySQL backend",
      "Responsive landing page",
    ],
    tech: ["react", "node", "express", "mysql", "gemini", "rag", "api"],
    features: [
      "Semantic search with Gemini embeddings",
      "Course-document RAG (planned)",
      "Express + MySQL backend",
      "Responsive landing page",
    ],

    github: "https://github.com/dev-salih/AI-Powered-Evangadi-Forum",

    demo: "https://ai-powered-evangadi-forum-sualih.vercel.app/",

    image: "forum.png",
  },
  {
    name: "ChatGPT Clone",
    description:
      "A chat-style interface modeled on ChatGPT, with a sidebar and message input.",
    tech: ["react", "node", "express", "mysql", "gemini", "api"],
    features: ["Chat layout with sidebar", "Message input"],
    github: "https://github.com/dev-salih/ChatGPT-Clone",
    demo: "https://chatgpt-clone-salih.vercel.app/",
    image: "Chatgpt-clone.png",
  },
  {
    name: "Netflix Clone",
    description:
      "A Netflix-style streaming interface with rows of titles and a familiar browsing layout.",
    tech: ["react"],
    features: ["Component-based UI", "Responsive layout"],
    github: "https://github.com/dev-salih/Netflix-Clone",
    demo: "https://netflix-clone-salih.vercel.app/",
    image: "netflix.png",
  },
];
