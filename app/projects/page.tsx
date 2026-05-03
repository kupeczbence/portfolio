import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <main>
      <h1>Projektek</h1>

      <ul>
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`}>
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}