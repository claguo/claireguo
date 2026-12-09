import React from "react";
import ProjectCard from "../custom/ProjectCard.js";
import { useProjectContext } from "../../context/ProjectContext.js";

function WorkSection() {
  const projects = useProjectContext().filter((p) => !p.archiveOnly);

  return (
    <>
      <div className="flex flex-wrap w-full px-xs lg:px-[20px] gap-xl lg:gap-x-3xs lg:gap-y-3xl">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}

export default WorkSection;
