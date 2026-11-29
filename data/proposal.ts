// Business proposal: "Developing a Digital Career and Internship Portal".
// All money figures are planning estimates in BDT, not quotes. Targets are goals, not results.
// Blocks marked `placeholder` need Faria's own input (course details, cited statistics).

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "defs"; items: { term: string; text: string }[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][]; foot?: string[]; numeric?: number[] }
  | { type: "steps"; items: { label: string; title: string; text: string }[] }
  | { type: "groups"; items: { title: string; items: string[] }[] }
  | { type: "note"; text: string; placeholder?: boolean };

export type ProposalSection = { id: string; title: string; lead: string; blocks: Block[] };

export const proposalMeta = {
  name: "Shuru",
  meaning: "“Shuru” means “start” in Bangla — the first step of a career.",
  title: "Developing a Digital Career and Internship Portal",
  subtitle: "A business proposal for Shuru, a portal that connects university students in Bangladesh with verified internships and entry-level jobs.",
  author: "Faria Rahman",
  programme: "BSc in Computer Science & Engineering, Presidency University",
  date: "November 2026",
  // Placeholders: fill in from the assignment sheet.
  course: "[Course code & title]",
  teacher: "[Course teacher's name]",
};

export const keyFigures = [
  { value: "9", unit: "months", label: "Plan to public launch" },
  { value: "৳22 lakh", unit: "", label: "Estimated first-year budget" },
  { value: "3", unit: "users", label: "Students · employers · universities" },
  { value: "4", unit: "streams", label: "Revenue sources" },
];

export const proposal: ProposalSection[] = [
  {
    id: "executive-summary",
    title: "Executive summary",
    lead: "Shuru is a web portal where university students find verified internships, employers find motivated interns, and universities track their students' placements — in one place.",
    blocks: [
      {
        type: "p",
        text: "Today, most internship and entry-level opportunities in Bangladesh are shared through Facebook groups, notice boards and personal contacts. Students miss good openings, employers receive unsuitable applications, and universities have little record of where their students intern. Shuru brings these three groups onto one platform with verified listings, skill-based matching and simple application tracking.",
      },
      {
        type: "defs",
        items: [
          { term: "What", text: "A mobile-friendly career and internship portal (web app, installable on phones)." },
          { term: "For whom", text: "University students and fresh graduates, employers of all sizes, and university career offices." },
          { term: "How it earns", text: "Free for students; employers pay for premium listings and subscriptions; universities pay an annual licence for the placement dashboard." },
          { term: "Investment", text: "About ৳22 lakh (BDT 2.2 million) for the first year, including a 10% contingency." },
          { term: "Timeline", text: "Nine months from planning to public launch, with a pilot at partner universities in months 6–7." },
        ],
      },
    ],
  },
  {
    id: "problem-statement",
    title: "Introduction and problem statement",
    lead: "Every year thousands of students graduate in Bangladesh, but the path from classroom to first job is still informal and hard to navigate.",
    blocks: [
      {
        type: "p",
        text: "Internships are often the bridge between a degree and a career: they give students real work experience and give employers a low-risk way to find future staff. Many degree programmes even require one. Yet there is no common, trusted place where students, employers and universities meet. The result is a gap on every side:",
      },
      {
        type: "defs",
        items: [
          { term: "Scattered information", text: "Openings are spread across social media posts, notice boards and word of mouth. Students outside big networks rarely hear about them in time." },
          { term: "Unverified listings", text: "Some posts are unclear, unpaid without saying so, or not genuine. Students have no way to check an employer before applying." },
          { term: "Skill mismatch", text: "Students do not know which skills employers want, and employers receive many applications that do not fit the role." },
          { term: "No guidance", text: "Many students have never written a CV or faced an interview, and career offices have limited staff to help each student." },
          { term: "No tracking", text: "Universities find it hard to record internships, verify completion, or report placement outcomes." },
        ],
      },
      {
        type: "note",
        placeholder: true,
        text: "Add 1–2 cited statistics here to support the problem, e.g. graduate unemployment from the BBS Labour Force Survey, or a survey of students in your own department. Include the source.",
      },
    ],
  },
  {
    id: "proposed-solution",
    title: "Proposed solution",
    lead: "Shuru is one platform with three connected views: one for students, one for employers and one for universities.",
    blocks: [
      {
        type: "p",
        text: "Students build a single verified profile and CV, get matched with roles that fit their skills, and track every application in one place. Employers post openings after a verification check, filter applicants by skill and university, and evaluate interns at the end. Universities see where their students apply and intern, and confirm internship credit online.",
      },
      {
        type: "steps",
        items: [
          { label: "01", title: "Build a profile", text: "Student signs up with a university email, fills in skills and projects, and generates a clean CV." },
          { label: "02", title: "Get matched", text: "Shuru suggests verified roles that match the student's skills, location and availability." },
          { label: "03", title: "Apply and track", text: "One-click applications; status updates by email and SMS; interview times booked in the app." },
          { label: "04", title: "Complete and verify", text: "Employer submits an evaluation; the university confirms credit; the student gets a verified certificate on their profile." },
        ],
      },
    ],
  },
  {
    id: "objectives",
    title: "Project objectives",
    lead: "The objectives are specific and measurable, so the pilot can show whether Shuru works before it grows.",
    blocks: [
      {
        type: "list",
        ordered: true,
        items: [
          "Launch a working minimum viable product (MVP) within six months.",
          "Partner with at least 3 universities and 50 verified employers during the pilot.",
          "Reach 2,000 active student profiles by the end of the first year.",
          "Help at least 300 students secure an internship or entry-level job through the platform in the first year.",
          "Keep the average employer response time to an application under 7 days.",
          "Cover monthly operating costs from revenue by the end of the second year.",
        ],
      },
      { type: "note", text: "These are targets for the plan, not results already achieved." },
    ],
  },
  {
    id: "key-features",
    title: "Key features and functionalities",
    lead: "Features are grouped by who uses them. The MVP includes the core of each group; the rest follow after the pilot.",
    blocks: [
      {
        type: "groups",
        items: [
          {
            title: "For students",
            items: [
              "Verified profile with university email",
              "CV builder with downloadable PDF",
              "Skill-based job and internship matching",
              "Application tracker with status alerts",
              "Interview tips, CV guides and short skill courses",
              "Mentor sessions with alumni and professionals",
            ],
          },
          {
            title: "For employers",
            items: [
              "Company verification before posting",
              "Post internships and entry-level jobs",
              "Filter applicants by skill, department and university",
              "Shortlist, message and schedule interviews",
              "End-of-internship evaluation form",
            ],
          },
          {
            title: "For universities",
            items: [
              "Placement dashboard for the career office",
              "Online confirmation of internship credit",
              "Reports on where students apply and intern",
              "Announce campus career fairs and workshops",
            ],
          },
          {
            title: "Across the platform",
            items: [
              "Works on any phone; installable as an app",
              "Bangla and English interface",
              "Email and SMS notifications",
              "Report and review system for listings",
              "Data privacy: students control who sees their profile",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "target-users",
    title: "Target users",
    lead: "Shuru serves three groups. Students are the core; employers and universities make the platform sustainable.",
    blocks: [
      {
        type: "table",
        caption: "Target user groups",
        head: ["Group", "Who they are", "What they need from Shuru"],
        rows: [
          ["Primary", "University students (2nd year onward) and fresh graduates", "Trusted openings, a good CV, guidance, and a record of experience"],
          ["Secondary", "Employers: startups, SMEs, NGOs and larger companies", "Motivated interns, fast screening, and a pipeline of future hires"],
          ["Tertiary", "University career offices and departments", "Placement tracking, credit verification and outcome reports"],
          ["Partners", "Training providers and alumni mentors", "Reach students who need specific skills or guidance"],
        ],
      },
      {
        type: "p",
        text: "The pilot starts with private and public universities in Dhaka, where student numbers and employer density are highest, then expands to Chattogram, Rajshahi, Rangpur and other divisional cities.",
      },
    ],
  },
  {
    id: "implementation-plan",
    title: "Implementation plan",
    lead: "The project runs in six phases over nine months to launch, followed by continuous growth.",
    blocks: [
      {
        type: "table",
        caption: "Implementation timeline",
        head: ["Phase", "Months", "Main activities", "Deliverable"],
        rows: [
          ["1. Research & planning", "1", "Interview students, employers and career offices; finalise feature list; register the business", "Requirement document"],
          ["2. Design", "2", "User flows, wireframes and visual design for all three views; usability test with students", "Approved designs"],
          ["3. MVP development", "3–5", "Build profiles, listings, matching, applications and dashboards; security and testing", "Working MVP"],
          ["4. Pilot", "6–7", "Run with 3 partner universities and 50 employers; collect feedback and fix issues", "Pilot report"],
          ["5. Public launch", "8–9", "Marketing campaign, campus ambassadors, first career fair", "Public platform"],
          ["6. Growth", "10+", "New cities, mobile app, courses and mentor network", "Quarterly growth reviews"],
        ],
      },
      {
        type: "defs",
        items: [
          { term: "Technology", text: "Next.js web app (works on phones and installs like an app), Node.js API, PostgreSQL database, cloud hosting, a local SMS gateway and bKash/card payments for employers." },
          { term: "Quality", text: "Automated tests, security review before launch, and regular backups." },
        ],
      },
    ],
  },
  {
    id: "budget",
    title: "Required resources and estimated budget",
    lead: "A small team can build and launch Shuru. The budget below covers the first twelve months.",
    blocks: [
      {
        type: "table",
        caption: "Team",
        head: ["Role", "Count", "Responsibility"],
        rows: [
          ["Project lead / founder", "1", "Planning, partnerships, operations"],
          ["Full-stack developers", "2", "Build and maintain the platform"],
          ["UI/UX designer (part-time)", "1", "User research and interface design"],
          ["Partnerships & marketing", "1", "Universities, employers, campus ambassadors"],
        ],
      },
      {
        type: "table",
        caption: "Estimated first-year budget (BDT)",
        head: ["Item", "Basis", "Amount (৳)"],
        numeric: [2],
        rows: [
          ["Development team", "2 developers × 9 months", "9,00,000"],
          ["UI/UX design", "Part-time, 4 months", "1,20,000"],
          ["Project lead", "Stipend, 9 months", "2,70,000"],
          ["Cloud hosting, domain & SSL", "12 months", "1,20,000"],
          ["SMS & email services", "12 months", "60,000"],
          ["Marketing & campus ambassadors", "Launch + 6 months", "3,00,000"],
          ["Legal, trade licence & registration", "One-time", "50,000"],
          ["Equipment & co-working space", "12 months", "1,80,000"],
          ["Subtotal", "", "20,00,000"],
          ["Contingency", "10% of subtotal", "2,00,000"],
        ],
        foot: ["Total", "", "22,00,000"],
      },
      {
        type: "p",
        text: "Possible funding sources: a university innovation or incubation fund, national startup competitions, and angel investment. Costs fall after launch, when most spending moves from development to marketing and support.",
      },
      { type: "note", text: "All figures are planning estimates based on typical Dhaka rates, not supplier quotes." },
    ],
  },
  {
    id: "business-model",
    title: "Business model and sustainability",
    lead: "Students never pay to find work. Revenue comes from the organisations that benefit from hiring and tracking talent.",
    blocks: [
      {
        type: "table",
        caption: "Revenue streams (indicative prices)",
        head: ["Stream", "Who pays", "How it works"],
        rows: [
          ["Employer listings", "Employers", "Two free listings a month; featured listing ৳500 each"],
          ["Employer subscription", "Employers", "Pro plan ~৳3,000/month: unlimited listings, applicant filters, branding"],
          ["University licence", "Universities", "~৳1,50,000/year for the placement dashboard and reports"],
          ["Training & events", "Partners / students", "Commission on partner courses; sponsored career fairs"],
        ],
      },
      {
        type: "defs",
        items: [
          { term: "Why it lasts", text: "Each new student makes the platform more useful to employers, and each employer makes it more useful to students. University partnerships bring students in every year at low cost." },
          { term: "Low running cost", text: "Cloud hosting scales with use; campus ambassadors are cheaper than paid advertising." },
          { term: "Risk: low early traffic", text: "Mitigation: start with partner universities, where the career office invites every student." },
          { term: "Risk: fake listings", text: "Mitigation: verify every employer, let students report listings, and remove repeat offenders." },
          { term: "Risk: competition", text: "Mitigation: focus on internships and university tracking, which general job sites do not serve well." },
        ],
      },
    ],
  },
  {
    id: "expected-outcomes",
    title: "Expected outcomes",
    lead: "If the plan succeeds, each group gains something it lacks today.",
    blocks: [
      {
        type: "defs",
        items: [
          { term: "Students", text: "Easier access to genuine internships, better CVs, and a verified record of experience before graduating." },
          { term: "Employers", text: "Faster hiring of suitable interns and a pipeline of trained future staff." },
          { term: "Universities", text: "Clear data on placements and less paperwork for internship credit." },
          { term: "Country", text: "A smoother move from education to employment, and more students from outside major cities reaching opportunities." },
        ],
      },
      {
        type: "table",
        caption: "How success will be measured (first year)",
        head: ["Measure", "Target"],
        rows: [
          ["Active student profiles", "2,000"],
          ["Verified employers", "150"],
          ["Partner universities", "5"],
          ["Students placed in internships or jobs", "300"],
          ["Average employer response time", "Under 7 days"],
        ],
      },
    ],
  },
  {
    id: "conclusion",
    title: "Conclusion",
    lead: "Shuru turns a scattered, informal process into a clear path from classroom to career.",
    blocks: [
      {
        type: "p",
        text: "By bringing students, employers and universities onto one trusted platform, Shuru addresses the information gap, the skill mismatch and the lack of tracking that hold back young job seekers in Bangladesh. The plan is realistic: a small team, a nine-month timeline, a first-year budget of about ৳22 lakh, and a business model in which students never pay. With a successful pilot at partner universities, Shuru can grow into a national platform that helps thousands of students take their first step — their shuru — into a career.",
      },
    ],
  },
];
