/**
 * The masthead: Threshold's directors, in the order the Masthead page
 * shows them. Used by that page and by data/seo.ts, which lists everyone
 * by name in the page's search description and tells search engines who
 * holds which role — so searching a director's name can find the site.
 *
 * image — a file in public/pfp/, referenced as "/pfp/filename.jpg".
 */
export interface TeamMember {
  name: string;
  role: string;
  grade: string;
  image: string;
}

export const TEAM: TeamMember[] = [
  { name: "Emma Wu", role: "Editor-in-Chief", grade: "Senior", image: "/pfp/ewu.jpeg" },
  { name: "Michelle Lin", role: "Operations Director", grade: "Junior", image: "/pfp/mlin.jpg" },
  { name: "Elaine Zhang", role: "Communications Director", grade: "Junior", image: "/pfp/ezhang.jpg" },
  { name: "Audrey Na", role: "Technology Director", grade: "Junior", image: "/pfp/ana.jpg" },
  { name: "Yanling Lin", role: "Editorial Director", grade: "Junior", image: "/pfp/ylin.jpg" },
  { name: "Maya John", role: "Visual Director", grade: "Senior", image: "/pfp/mjohn.jpg" },
  { name: "Anna Ching", role: "Shadwell Director", grade: "Junior", image: "/pfp/aching.jpg" },
  { name: "Reeanah Rahman", role: "Spotlight Director", grade: "Senior", image: "/pfp/rrahman.jpg" },
];
