import type { Social } from "..";
import githubIcon from "../assets/GitHub_Invertocat_Black.png";
import linkedinIcon from "../assets/LI-In-Bug.png";
import emailIcon from "../assets/email.png";

export const socials: Social[] = [
    {label: "GitHub", href: "https://github.com/nickmp4", external: true, icon: githubIcon},
    {label: "LinkedIn", href: "https://www.linkedin.com/in/nicholas-sheninger-9a8ba133b/", external: true, icon:linkedinIcon},
    {label: "Email", href: "mailto:nick.sheninger@gmail.com", icon: emailIcon},
    {label: "Resume", href: "/Resume.pdf", external: true},
];