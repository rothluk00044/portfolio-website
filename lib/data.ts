export const links = { github: 'https://github.com/rothluk00044', linkedin: 'https://www.linkedin.com/in/luke-roth-5b2385267/', email: 'mailto:rothluke77@gmail.com', resume: '/resume/luke-roth.pdf' };
export const forgeImages = [
  ['01-operations-overview.png', 'ForgeOps operations overview'], ['02-asset-directory.png', 'ForgeOps asset directory'], ['03-equipment-gallery.png', 'ForgeOps equipment gallery'], ['04-process-circulation-pump.png', 'Process circulation pump detail'], ['05-induction-motor-assembly.png', 'Induction motor assembly detail'], ['06-instrument-air-compressor.png', 'Instrument air compressor detail'], ['07-transfer-conveyor-drive.png', 'Transfer conveyor drive detail'],
].map(([file, alt]) => ({ src: `/images/forge/${file}`, alt }));
export const riskImages = [
  ['interpretation.png', 'Engineering interpretation and failure pathways'], ['metrics.png', 'Model performance metrics and confusion matrix'], ['trend.png', 'Simulated failure risk trend'],
].map(([file, alt]) => ({ src: `/images/risk/${file}`, alt }));
export const experience = [
  { company: 'Capgemini', role: 'Associate Applications Consultant - Custom Cloud Applications', date: 'Aug 2026 — Present', place: 'Houston, TX', text: 'Developing enterprise web applications on a software engineering engagement using .NET, Angular, MongoDB, and SQL/NoSQL technologies.' },
  { company: 'John Deere', role: 'Software Engineering Intern', date: 'May 2025 — Aug 2025', place: 'Moline, IL', text: 'Built CI/CD deployment automation with Python, GitHub Actions, and Azure. Investigated release issues and improved deployment traceability across enterprise workflows.' },
  { company: 'University of Iowa', role: 'Systems Administrator Intern', date: 'Sep 2022 — May 2023', place: 'Iowa City, IA', text: 'Supported Linux systems, servers, networking, and infrastructure troubleshooting.' },
];
