export type NavLink = { label: string; href: string };

// Hrefs start with "/" so they also work from the proposal page.
export const navLinks: NavLink[] = [
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Skills", href: "/#skills" },
  { label: "Work", href: "/#work" },
  { label: "Proposal", href: "/proposal" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];
