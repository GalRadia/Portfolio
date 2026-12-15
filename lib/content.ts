export const hero = {
  name: "Gal Radia",
  role: "Software Engineer",
  pitch:
    "I build the backend, and the product on top of it. APIs, data models and services in C#/.NET, Java, Node.js and Python, then the React web app and the Android client that use them.",
};

export const aboutParagraphs: string[] = [
  "I'm a software engineer who works across the stack, with the backend as home. C#/.NET, Java, Node.js and Python for services and APIs, React and TypeScript on the web, Java for native Android. B.Sc. Software Engineering, Afeka College of Engineering, GPA 90.",
  "I build backends to hold up under change: Clean Architecture, SOLID, REST APIs designed around the contract. ASP.NET Core, NestJS, Express, or FastAPI, whichever fits the job. I model relational schemas, secure services with JWT and OAuth 2.0, and ship them in Docker.",
  "I design LLM and agent pipelines that turn unstructured input into structured data. I ship web and native Android from one codebase, and I work below the app layer too, with eBPF and an ML-driven Linux scheduler. I build freelance, I keep shipping, and I write about what I learn.",
];

export const aboutFacts: { label: string; value: string }[] = [
  { label: "Role", value: "Software engineer, full-stack with a backend focus" },
  { label: "Education", value: "B.Sc. Software Engineering, Afeka, GPA 90" },
  { label: "Currently", value: "Open to full-time roles · Israel / remote" },
  { label: "Core stack", value: "C# / .NET, Java, Node.js, Python, TypeScript" },
  { label: "Engineering", value: "Clean Architecture, SOLID, REST" },
  { label: "AI & agents", value: "Gemini, Cloud Vision, Claude Code" },
];

export const contact = {
  email: "gal.radia14@gmail.com",
  github: "https://github.com/galradia",
  linkedin: "https://www.linkedin.com/in/gal-radia/",
  resumeUrl: "",
  /** A booking page (Calendly, Cal.com). Empty: "Schedule a call" opens an email asking for a time. */
  scheduleUrl: "",
};

/** Where "Schedule a call" goes: the booking page, or an email asking for a time. */
export function scheduleHref(topic: string) {
  return (
    contact.scheduleUrl ||
    `mailto:${contact.email}?subject=${encodeURIComponent(`Call about ${topic}`)}&body=${encodeURIComponent("Hi Gal, I'd like to schedule a call. Times that work for me:")}`
  );
}
