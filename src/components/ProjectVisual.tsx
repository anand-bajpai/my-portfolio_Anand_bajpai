import Image from "next/image";
import type { Project } from "@/data/portfolioData";

export default function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.slug === "amul") {
    return <span className="shop-pair">
      <Image src="/work/amul.webp" alt={project.alt} width={390} height={760} unoptimized priority={priority} />
      <Image src="/work/amul-shop.webp" alt="The shop registration form for a new retailer" width={390} height={760} unoptimized priority={priority} />
    </span>;
  }
  const art = project.image === "order";
  return <Image src={"/work/" + project.image + ".webp"} width={art ? 800 : 1360} height={art ? 800 : 850}
    alt={project.alt} unoptimized priority={priority} />;
}
