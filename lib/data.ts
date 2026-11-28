export const links = {
  email: 'nethmiherath100@gmail.com',
  github: 'https://github.com/nethmith',
  linkedin: 'https://www.linkedin.com/in/nethmith',
  medium: 'https://medium.com/@nethmith',
  youtube: 'https://youtube.com/@itsnethmiherath',
  instagram: 'https://www.instagram.com/nethmi_.th',
  facebook: 'https://www.facebook.com/profile.php?id=100092302106756',
}
export const journey = [
  ['2019 · 2022', 'O/Levels', '6 A’s, 2 B’s, 1 C, then Tamil (C) on the second attempt.'],
  ['2022/2023', 'A/Levels, physical science', 'Science Society Vice President, Psychology Society President, Media Unit Secretary, Senior Prefect and house coordinator.'],
  ['2023', 'SLIIT begins', 'HND in IT, then BSc (Hons) IT in software engineering. First code: HTML and CSS.'],
  ['Dec 2024', 'Intern, OLAK Technologies', 'Enterprise React and TypeScript, Git workflows, code reviews, CI/CD.'],
  ['Jan 2026', 'Associate Software Engineer, OLAK', 'CRUD flows and UI stability fixes in production apps.'],
  ['Aug 2026', 'Web Developer, Coloxo Labs', 'Also a SESE volunteer member at SLIIT.'],
]
export const projects = [
  { name: 'CRUMBS', kind: 'AI · full-stack', text: 'An AI app that cuts food waste. Scan or speak your ingredients and get recipe ideas, so “what’s for dinner?” has an answer.', tech: ['Next.js', 'Node', 'Express', 'MongoDB', 'Gemini', 'Whisper'], repo: 'https://github.com/nethmith/crumbs-app' },
  { name: 'MCAR Web Application', kind: 'enterprise · front-end', text: 'Enterprise front-end built from reusable, typed components.', tech: ['React', 'TypeScript', 'Tailwind', 'MUI'] },
  { name: 'E-Guru Ticketing', kind: 'full-stack', text: 'A ticketing system with QR integration for entry and validation.', tech: ['Next.js', 'Express', 'MongoDB', 'QR'] },
  { name: 'Personal Finance Tracker', kind: 'android', text: 'A native Android app, designed in Figma before the first line of Kotlin.', tech: ['Kotlin', 'Android Studio', 'Figma'], repo: 'https://github.com/nethmith/PersonalFinanceTrackerApp' },
  { name: 'Hotel Management System', kind: 'team project', text: 'A team-built system on the MVC pattern.', tech: ['Java', 'MySQL', 'JSP/Servlet'] },
]
export const certs = ['MongoDB Data Modeling Path', 'JavaScript Essentials 01', 'Python for Beginners · UoM', 'Web Design for Beginners · UoM', 'C and C++ · SoloLearn']
export const FACTS = `Nethmi Herath: software engineering undergraduate (BSc Hons IT, SE specialization) at SLIIT since 2023, finished HND in IT first. Intern at OLAK Technologies Dec 2024, Associate Software Engineer there Jan 2026, Web Developer at Coloxo Labs since Aug 2026, SESE volunteer at SLIIT. Stack: React, Next.js, TypeScript, Tailwind, Node, Express, MongoDB, MySQL, Java, Kotlin, React Native, Python. Projects: ${projects.map(p => p.name + ' (' + p.text + ' ' + p.tech.join(', ') + ')').join('; ')}. Research (in progress): Argus, an autonomous cost-aware SRE agent; she leads adaptive orchestration and token management: knapsack telemetry compression (JSON to TSV, targeting 40-90% fewer tokens) and an integer-programming budget-aware model router (scipy.optimize) with Pydantic contracts; stack Python, CrewAI/LangGraph, Kubernetes, SREGym, Z3 verification. School: O/Levels 2019 and 2022, A/Levels physical science 2022/2023, Science Society VP, Psychology Society President, Media Unit Secretary, Senior Prefect. Contact: ${links.email}. Social profiles: GitHub, LinkedIn, Medium, YouTube, Instagram (@nethmi_.th) and Facebook.`
export const kb: [string[], string][] = [
  [['crumbs', 'food', 'recipe'], 'CRUMBS is an AI app that reduces food waste: scan or speak ingredients, get recipes.'],
  [['argus', 'research', 'sre', 'agent'], 'Argus is my in-progress research: an autonomous, cost-aware SRE agent. I lead orchestration and token management.'],
  [['skill', 'stack', 'tech', 'react'], 'Daily: React, Next.js, TypeScript, Node, Express, MongoDB, MySQL. Also Java, Kotlin and Python.'],
  [['work', 'job', 'intern', 'olak', 'coloxo'], 'Intern at OLAK (Dec 2024), Associate Software Engineer there (Jan 2026), Web Developer at Coloxo Labs (Aug 2026).'],
  [['contact', 'email', 'hire'], `Email ${links.email} or find me on LinkedIn.`],
]
