import Link from "next/link";
import { ExternalLink, Play } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectLiveLinkProps {
  project: ProjectItem;
  label?: string;
  className?: string;
  iconSizeClass?: string;
}

export function ProjectLiveLink({
  project,
  label = "Live Preview",
  className = "",
  iconSizeClass = "h-3.5 w-3.5",
}: ProjectLiveLinkProps) {
  const isAppRoute =
    project.isInternalDemo && !project.liveUrl.endsWith(".html");

  const icon = project.isInternalDemo ? (
    <Play className={iconSizeClass} />
  ) : (
    <ExternalLink className={iconSizeClass} />
  );

  if (isAppRoute) {
    return (
      <Link href={project.liveUrl} className={className}>
        {icon}
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {icon}
      <span>{label}</span>
    </a>
  );
}
