export const skills = [
  { label: "Languages", tools: [
    ["Python", "python"], ["JavaScript", "javascript"], ["TypeScript", "typescript"],
    ["C++", "cplusplus"], ["Java", "java"], ["Bash", "bash"],
  ] },
  { label: "AI & machine learning", tools: [
    ["PyTorch", "pytorch"], ["scikit-learn", "scikitlearn"], ["OpenCV", "opencv"], ["Hugging Face", "huggingface"],
  ] },
  { label: "Web & data", tools: [
    ["React", "react"], ["Next.js", "nextjs"], ["FastAPI", "fastapi"],
    ["PostgreSQL", "postgresql"], ["MySQL", "mysql"], ["Supabase", "supabase"],
  ] },
  { label: "Tools & deployment", tools: [
    ["Git", "git"], ["GitHub", "github"], ["Linux", "linux"], ["Docker", "docker"], ["Vercel", "vercel"],
  ] },
] as const;

const certificates = [
  { title: "Machine Learning A–Z", date: "Nov 2, 2024", dateTime: "2024-11-02", file: "Machine_Learning_Certificate" },
  { title: "Artificial Intelligence A–Z", date: "Nov 12, 2024", dateTime: "2024-11-12", file: "AI_Certificate" },
  { title: "Deep Learning A–Z", date: "Jan 1, 2025", dateTime: "2025-01-01", file: "Deep_Learning_Certificate" },
  { title: "LLM Engineering", date: "Jan 25, 2025", dateTime: "2025-01-25", file: "LLM_Certificate" },
  { title: "Deep Learning & Computer Vision", date: "Jan 28, 2025", dateTime: "2025-01-28", file: "Computer_Vision" },
];

export const certificateDocuments = certificates.map(({ title, date, dateTime, file }) => ({
  title,
  detail: `Udemy · ${date}`,
  date,
  dateTime,
  pdf: `/certificates/${file}.pdf`,
  previewImage: `/certificates/${file}.png`,
  width: 900,
  height: 670,
}));

export const contactLinks = [
  { label: "Email", detail: "temka4705@gmail.com", href: "mailto:temka4705@gmail.com" },
  { label: "Phone", detail: "+82 10-8089-3208", href: "tel:+821080893208" },
  { label: "LinkedIn", detail: "Temuujin Gerelt-Och", href: "https://www.linkedin.com/in/temuujin-gerelt-och/", external: true },
  { label: "GitHub", detail: "Riseikou1", href: "https://github.com/Riseikou1", external: true },
];

function projectPortfolio(file: string, pageCount: number, summary: string) {
  const path = `/projects/${file}-Portfolio`;
  return {
    summary,
    pdf: `${path}.pdf`,
    previewImage: `${path}-1.webp`,
    pageCount,
    width: 1241,
    height: 1754,
  };
}

export const projects = [
  {
    slug: "research-gap",
    featured: true,
    title: "Research-GAP",
    field: "Literature analysis",
    description: "I built a tool that checks a proposed research gap against published papers. It finds and ranks relevant passages, then shows which ones support the claim, which challenge it, and where the evidence is thin.",
    demo: "https://research-gap.site",
    portfolio: projectPortfolio("Research-GAP", 12, "Follow a question about nighttime lighting and pollination through literature search, evidence extraction, and verification against source passages."),
    tech: ["Python", "FastAPI", "OpenAlex", "Next.js"],
    media: {
      src: "/projects/research-gap-evidence.webp",
      alt: "Research GAP finds limited evidence on low-resource languages and clinical validation for retrieval-augmented medical question answering.",
      width: 1050, height: 617,
    },
    question: "How can a researcher check whether a gap in the literature is real?",
    approach: "A search can miss a paper even when it answers the right question. I used OpenAlex to find papers, then ranked passages by field and section using embeddings. The system fits the most relevant passages into a 7,500-token context window and checks quotations against the source text.",
    result: "In this example, the question is whether retrieval can reduce hallucinations in multilingual medical answers. The evidence covers parts of the problem, but says less about low-resource languages and clinical validation. I show that distinction alongside the sources so readers can judge the claim themselves.",
  },
  {
    slug: "jarvisnt",
    featured: true,
    title: "Jarvisn’t LLM",
    field: "Language model training",
    description: "I adapted nanochat to train a 24-layer Transformer on four NVIDIA H100 GPUs. I trained its tokenizer, fine-tuned the model for conversation, and built a web chat where people can try it with their own prompts.",
    demo: "https://jarvisnt.vercel.app",
    portfolio: projectPortfolio("Jarvisnt", 12, "See how I trained a model with 1.38 billion parameters, fine-tuned it for conversation, evaluated its responses, and deployed it in a web chat."),
    source: "https://github.com/Riseikou1/Jarvisn-t",
    tech: ["PyTorch", "BPE", "RunPod", "Next.js"],
    media: {
      src: "/projects/jarvisnt.webp",
      alt: "Jarvisn’t chat interface with a message composer and a notice about the experimental model.",
      width: 960, height: 620,
    },
    question: "What does it take to go from a tokenizer to a working chat model?",
    approach: "I trained a byte-pair encoding tokenizer with a vocabulary of 32,768 tokens. I used PyTorch to pretrain a decoder-only Transformer with a 2,048-token context window, then fine-tuned it on supervised examples.",
    result: "I built a RunPod worker to load the model checkpoint from Hugging Face once per process. The worker checks each message and manages how much conversation history fits into the model’s context window. The Next.js chat interface lets people test the result with their own prompts.",
  },
  {
    slug: "tmkai",
    featured: true,
    title: "tmkAI",
    field: "Personal AI systems",
    description: "I’m building a self-hosted AI workspace that saves conversations and can switch between cloud models and Ollama. The interface shows which tools each response used and what those tools returned.",
    demo: "https://tmkai-rose.vercel.app/",
    demoLabel: "Web preview",
    source: "https://github.com/Riseikou1/tmkAI",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Ollama"],
    media: {
      src: "/projects/tmkai.webp",
      alt: "The local tmkAI workspace showing a calculation, the tool’s inputs, and its result.",
      width: 1440, height: 900,
    },
    question: "Can a personal AI workspace show how it arrived at an answer?",
    approach: "I built a shared interface for switching inference providers and used PostgreSQL to store conversations and execution records. The assistant currently works with a small set of read-only tools for arithmetic, time, and notes.",
    result: "The local workspace lets you expand a response to inspect its tool inputs, results, and model requests. A built-in mock provider lets you try the workflow without an API key. The hosted preview is still in development.",
  },
  {
    slug: "portfolio-template",
    featured: true,
    title: "Portfolio Design Template",
    field: "Frontend engineering",
    description: "I turned my original portfolio into an open-source template with light and dark themes, responsive layouts, and dedicated project pages. The project descriptions and contact links live in one file so others can customize the site with their own work.",
    demo: "https://designportfolio-six-zeta.vercel.app/",
    source: "https://github.com/Riseikou1/design_portfolio",
    tech: ["React", "TypeScript", "vinext"],
    media: {
      src: "/projects/portfolio-template.webp",
      alt: "The template homepage with a large introduction, ink-wash landscape, and links to selected work and a résumé.",
      width: 1200, height: 792,
    },
    question: "How can a personal portfolio become a starting point for someone else’s site?",
    approach: "I published the original design as an MIT-licensed React and TypeScript project. Project descriptions, skills, and contact links live in one data file, and shared components handle the header, project previews, and document viewers.",
    result: "The live demo shows how an introduction, project case studies, a résumé, and certificates fit together. The repository documents how to replace the content and media. The template includes light and dark modes and respects reduced-motion preferences.",
  },
  {
    slug: "hand-tracking",
    title: "Hand-tracking Canvas",
    field: "Computer vision",
    description: "Draw with hand gestures and export your work as a PNG. I built the canvas to process camera frames locally in the browser.",
    demo: "https://hand-tracking-canvas.vercel.app/",
    source: "https://github.com/Riseikou1/Hand_Tracking_Canvas",
    tech: ["Hand tracking", "Canvas", "PNG"],
    media: {
      src: "/projects/hand-tracking.webp",
      alt: "AirDraw canvas with a red brush stroke and a palette of colors.",
      width: 1200, height: 750,
    },
    question: "Can a webcam turn a hand movement into a brush stroke?",
    approach: "I used the camera as a drawing input. The browser processes video frames locally and maps the tracked hand position to a point on the canvas. As the hand moves, those points form a stroke.",
    result: "The drawing stays separate from the video. You can change the brush color, see the line as you draw, and save the finished canvas as a PNG without including the camera view.",
  },
];

export const featuredProjects = projects.filter(project => project.featured);

export const dealDetection = {
  title: "Deal Detection",
  field: "Applied machine learning",
  description: "I built a system that parses store listings, estimates fair prices with machine learning, and flags items priced below the estimate.",
  demo: "https://dealfinder-nu.vercel.app/",
  source: "https://github.com/Riseikou1/deal_finder",
  media: {
    src: "/projects/deal-finder.webp",
    alt: "Deal Finder homepage with a shopping search and suggested product categories.",
    width: 1200, height: 750,
  },
};
