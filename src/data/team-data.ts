import ghalaPortrait from "../assets/team-ghala.webp";
import shahadPortrait from "../assets/team-shahad.webp";

export interface TeamMember {
  id: string;
  code: string;
  name: string;
  role: string;
  linkedinUrl: string;
  accent: "lime" | "violet";
  portrait: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ghala",
    code: "LA'IB / 01",
    name: "غلا الصنع الله",
    role: "Frontend Developer & UI/UX",
    linkedinUrl: "https://www.linkedin.com/in/ghala-bander-alsuna-allah",
    accent: "lime",
    portrait: ghalaPortrait,
  },
  {
    id: "shahad",
    code: "LA'IB / 02",
    name: "شهد الشمري",
    role: "AI & Backend Developer",
    linkedinUrl: "https://linkedin.com/in/shahad-turki",
    accent: "violet",
    portrait: shahadPortrait,
  },
];