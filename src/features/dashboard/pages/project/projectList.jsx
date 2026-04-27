import { useProject } from "../../hooks/useProject";
import ProjectCard from "./projectCard";

const ProjectActive = ({status}) => {
    const { projects, loading } = useProject();
    const filtered = status
        ? projects.filter((p) => p.status === status)
        : projects

    if (loading) return null;

    if (filtered.length === 0) {
        return (
            <div className="mt-[20px] flex flex-col items-center justify-center py-[60px] text-[var(--text-secondary)] text-[13px]">
                No {status ?? ""} Projects found.
            </div>
        );
    }

    return (
        <div className="mt-[20px]">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[12px]">
                {filtered.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    );
};

export default ProjectActive;