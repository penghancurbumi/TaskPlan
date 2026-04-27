import { useProject } from "../../hooks/useProject"
import ProjectCard from "./projectCard";

const ProjectAll = () => {
    const { projects, loading } = useProject();

    if (loading) return <div>Loading...</div>;

    return (
        <div className="mt-[20px] grid grid-cols-3 gap-[20px]">
            {projects.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
    );
};

export default ProjectAll;