import { Shield, Search, Code2, Network, Cpu, Brain, FileText, Users, GitBranch, Terminal, Box, Radar, Bug, HardDrive, FileCode2, TerminalSquare, NotebookPen, PenTool } from "lucide-react";
export const nav = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" }, { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
export const me = {
  name: "ANTHONY KIPKOECH", title: "Computer Security & Forensics Student",
  email: "anthonykoec332@gmail.com", github: "https://github.com/koeech", linkedin: "https://www.linkedin.com/in/anthony-kipkoech-42970b39b/", phone: "+254 791387787",
};
export const highlights = [
  ["01", "Security mindset", "I look at every system the way an attacker would, then build the way a defender must."],
  ["02", "Forensics focus", "Evidence is only as strong as its handling. I document every step."],
  ["03", "Problem solver", "Calm, methodical, and curious when things break."],
  ["04", "Practical builder", "I turn what I study into tools people can actually use."],
];
export const metrics = [["1", "Project built"], ["25+", "Skills learned"], ["40+", "Security topics explored"], ["30+", "Tools used"]];
export const skills = [
  { i: Shield, t: "Cybersecurity fundamentals", d: "Threat models, CIA triad, access control, and basic web security concepts.", c: ["Secure coding basics", "Web security", "Risk thinking"] },
  { i: Search, t: "Digital forensics", d: "Acquiring, preserving and analysing evidence with a clear chain of custody.", c: ["Evidence handling", "Disk analysis", "Log analysis"] },
  { i: Code2, t: "Programming", d: "Readable code that automates boring work and tests ideas quickly.", c: ["Python", "JavaScript", "HTML/CSS"] },
  { i: Network, t: "Networking", d: "How traffic moves, what normal looks like, and where it goes wrong.", c: ["TCP/IP", "DNS & HTTP", "Packet capture"] },
  { i: Cpu, t: "Systems and OS", d: "Comfortable on Linux and Windows, and in virtual labs I can safely break.", c: ["Linux", "Windows admin", "Virtualization"] },
  { i: Brain, t: "Problem solving", d: "Incident response fundamentals: triage, contain, investigate, learn.", c: ["Triage", "Root cause", "Hypothesis testing"] },
  { i: FileText, t: "Research and documentation", d: "Clear technical writing that someone else can reproduce.", c: ["Technical writing", "Git & GitHub", "Lab notes"] },
  { i: Users, t: "Communication and teamwork", d: "Explaining risk plainly to people who are not technical.", c: ["Presenting", "Peer review", "Awareness training"] },
];
export const tools = [
  { i: Code2, n: "VS Code", u: "Daily editor" }, { i: GitBranch, n: "GitHub", u: "Version control" },
  { i: Terminal, n: "Kali Linux", u: "Lab testing" }, { i: Box, n: "VirtualBox", u: "Isolated labs" },
  { i: Radar, n: "Wireshark", u: "Traffic analysis" }, { i: Bug, n: "Burp Suite", u: "Web testing" },
  { i: HardDrive, n: "Autopsy", u: "Disk forensics" }, { i: FileCode2, n: "Python", u: "Automation" },
  { i: TerminalSquare, n: "PowerShell", u: "Windows admin" }, { i: NotebookPen, n: "Obsidian", u: "Study notes" },
  { i: PenTool, n: "Figma", u: "Interface design" }, { i: Shield, n: "Nmap", u: "Network discovery" },
];
export const projects = [
  { i: Code2, t: "Learning JavaScript", y: "Learning project", d: "A JavaScript project documenting my progress as I learn programming fundamentals, build small features, and practise problem solving.", s: ["JavaScript", "HTML", "CSS"], o: "My first public project, created to demonstrate practical JavaScript skills." },
];
export const journey = [
  ["Learning foundational programming", "Started with Python and web basics, and learned to read other people's code."],
  ["Exploring cybersecurity concepts", "Studied how attacks work so I could understand how to stop them."],
  ["Practising Linux and networking", "Built home labs, captured traffic and learned what normal looks like."],
  ["Studying digital forensics", "Learned acquisition, hashing, timelines and disciplined evidence handling."],
  ["Building real projects", "Shipped tools that solve real student and small-team problems."],
  ["Preparing for professional work", "Working toward internships, certifications and a career in security."],
];
export const process = [
  ["Observe", "I watch how a system behaves before touching it, so I know what normal looks like."],
  ["Research", "I read documentation, advisories and write-ups to learn what is already known."],
  ["Analyse", "I form hypotheses and test them against logs, traffic and evidence."],
  ["Build", "I write the smallest secure solution that solves the problem."],
  ["Test", "I try to break my own work before anyone else does."],
  ["Improve", "I document what I learned and make the next version better."],
];
