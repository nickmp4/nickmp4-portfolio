export interface Experience {
    company: string;
    role: string;
    start: string;
    end: string;
    highlights: string[];
    tech?: string[];
}

export interface Project {
    title: string;
    description: string;
    tech: string[]
    repoURL?: string;
    liveURL?: string;
    image?: string;
}

export interface Skills {
    category: string;
    skills: string[];
}

export interface Social {
  label: string;
  href: string;
  external?: boolean;
  icon?: string;
}

export interface GuestbookEntry {
  id: number;
  visitor_number: number;
  name: string;
  emoticon: string;
  created_at: string;
}

export const EMOTICONS = [":)", ":D", ":3", ":P", "B)", ":O", "<3", "^_^", "XD", "o_O"] as const;