import { ReactNode } from "react";
import "./MediaLink.css";

interface MediaLinkProps {
  href: string;
  icon: ReactNode;
}

export function MediaLink({ href, icon }: MediaLinkProps) {
  return (
    <a className="media-link" href={href} target="_blank" rel="noopener noreferrer">
      {icon}
    </a>
  );
}
