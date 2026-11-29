// Single source for everything about Faria. Facts come from her résumé (Nov 2026).
// Anything marked `placeholder: true` is NOT from the résumé — Faria should replace it.

export const profile = {
  name: "Faria Rahman",
  firstName: "Faria",
  role: "CSE undergraduate",
  university: "Presidency University",
  location: "Dhaka, Bangladesh",
  summary:
    "Third-year Computer Science & Engineering student at Presidency University, Dhaka. Problem solver with recognised results in programming contests, open to internship opportunities.",
  about: [
    "I'm a third-year Computer Science & Engineering student at Presidency University in Dhaka. I like problems that need analytical thinking — the kind you break into small pieces, test, and solve one step at a time. That habit comes from programming contests, where I have taken part and helped organise events.",
    "Outside the code editor I represent my batch in the Presidency Photography Club, take part in the cultural club, and spend time drawing and dancing. My leadership experience began with the Girls Guide. I am reliable with deadlines, quick to learn new tools, and looking to bring a strong work ethic to a professional team.",
  ],
  email: "rahman2002faria@gmail.com",
  phone: "+8801722322218",
  phoneDisplay: "+880 1722-322218",
  linkedin: "https://www.linkedin.com/in/faria-rahman-b12b72419",
  linkedinDisplay: "linkedin.com/in/faria-rahman-b12b72419",
  // Placeholder: add her GitHub profile when available (leave "" to hide the link).
  github: "",
  // Transparent cutout (422×594). Replace with a larger PNG of the same style when available.
  photo: "/faria-portrait.png",
};

export const facts = [
  { label: "Based in", value: "Dhaka, Bangladesh" },
  { label: "Studying", value: "BSc in CSE · 3rd year" },
  { label: "Languages", value: "Bangla (native) · English (fluent)" },
  { label: "Outside class", value: "Photography, drawing, dance" },
  { label: "Leadership", value: "Girls Guide · club batch representative" },
];

// Real numbers from the résumé, counted up on scroll.
export const numbers = [
  { value: 5, decimals: 2, label: "HSC GPA", note: "out of 5.00" },
  { value: 4.72, decimals: 2, label: "SSC GPA", note: "out of 5.00" },
  { value: 3, decimals: 0, label: "University clubs", note: "programming, photography, cultural" },
  { value: 2, decimals: 0, label: "Programming contests", note: "BAUST 2023 · PUPC 2025" },
];

export type Education = {
  level: string;
  title: string;
  school: string;
  period: string;
  result: string;
  status: string;
};

export const education: Education[] = [
  {
    level: "SSC",
    title: "Secondary School Certificate",
    school: "Police Lines School & College, Rangpur",
    period: "Jun 2016 – Jun 2018",
    result: "GPA 4.72 / 5.00",
    status: "Completed",
  },
  {
    level: "HSC",
    title: "Higher Secondary Certificate",
    school: "Police Lines School & College, Rangpur",
    period: "Jan 2018 – Jun 2020",
    result: "GPA 5.00 / 5.00",
    status: "Completed",
  },
  {
    level: "BSc",
    title: "Bachelor of Science in Computer Science & Engineering",
    school: "Presidency University, Bangladesh",
    period: "Jan 2024 – Present",
    result: "CGPA 2.55 / 4.00",
    status: "3rd year · in progress",
  },
];

// `code` is the key the group gets in the skills code editor (components/sections/SkillsCode.tsx).
export type SkillGroup = { title: string; code: string; items: string[]; placeholder?: boolean };

// The résumé lists no technical skills, so these groups are placeholders for Faria to confirm.
export const technicalSkills: SkillGroup[] = [
  { title: "Programming languages", code: "languages", items: ["C", "C++", "Java", "Python"], placeholder: true },
  { title: "Computer science", code: "fundamentals", items: ["Data structures", "Algorithms", "OOP", "Database systems"], placeholder: true },
  { title: "Web", code: "web", items: ["HTML", "CSS", "JavaScript"], placeholder: true },
  { title: "Tools", code: "tools", items: ["Git & GitHub", "VS Code", "MS Office"], placeholder: true },
];

export const softSkills = [
  "Problem solving",
  "Communication & interpersonal skills",
  "Adaptability",
  "Quick learning",
  "Time management",
];

export const languages = [
  { name: "Bangla", level: "Native / bilingual" },
  { name: "English", level: "Fluent" },
];

export const experience = [
  {
    role: "General member",
    org: "Presidency University Programming Club (PUPC)",
    period: "Jan 2025 – Present",
    note: "Took part in multiple contests and helped organise them.",
  },
  {
    role: "General member",
    org: "Presidency University Cultural Club (PUCC)",
    period: "Apr 2025 – Present",
    note: "Took part in multiple competitions and helped organise events.",
  },
  {
    role: "Batch representative",
    org: "Presidency Photography Club (PPC)",
    period: "Dec 2025 – Present",
    note: "Represents her batch in the club.",
  },
];

export const achievements = [
  { title: "Intra-university programming contest", by: "CSE Society, BAUST", year: "2023" },
  { title: "Intra-university programming contest", by: "Presidency University Programming Club", year: "2025" },
];

export type Project = {
  title: string;
  kind: string;
  text: string;
  tags: string[];
  href?: string;
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    title: "Shuru — Digital Career & Internship Portal",
    kind: "Business proposal",
    text: "A platform that connects university students in Bangladesh with verified internships, employers and their university's career office. Full proposal with budget, plan and business model.",
    tags: ["Business proposal", "Product planning", "EdTech"],
    href: "/proposal",
  },
  {
    title: "Course project title",
    kind: "Academic project",
    text: "Add a course or personal project here: what it does, what you built, and what you learned.",
    tags: ["Tech used", "Your role"],
    placeholder: true,
  },
  {
    title: "Contest or personal project",
    kind: "Personal project",
    text: "Add a second project, e.g. a contest solution set, a small web app or a photography portfolio.",
    tags: ["Tech used", "Link"],
    placeholder: true,
  },
];

// Email buttons open a Gmail compose window in a new tab (to Faria, optional subject) instead of the
// visitor's default mail app.
export function gmailHref(subject = "") {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: profile.email });
  if (subject) params.set("su", subject);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

// Résumé page (/resume). Summary written from the résumé's own profile text.
export const resumeSummary =
  "Third-year CSE undergraduate at Presidency University with results in intra-university programming contests. Analytical, deadline-oriented and quick to learn new tools, with leadership experience through the Girls Guide and university club roles. Looking for an internship where I can apply technical skills in a professional team.";

export const interests = ["Photography", "Drawing", "Dance", "Girls Guide"];
