import { Icon } from "@iconify/react";

const statusConfig = {
    active:   { label: "Active",   bg: "#1a2e1a", color: "#4caf50" },
    inactive: { label: "Inactive", bg: "#2e2a1a", color: "#cfaa50" },
    archived: { label: "Archived", bg: "#1a1a2e", color: "#5078cf" },
};

const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("id-ID", {
        day: "2-digit", month: "short", year: "numeric",
    });
};

const ProjectCard = ({ project }) => {
    const tags = Array.isArray(project.tags)
        ? project.tags
        : JSON.parse(project.tags || "[]");

    const status = statusConfig[project.status] ?? statusConfig.active;

    return (
        <div className="bg-[#1a1a1a] border border-[#282828] rounded-[12px] overflow-hidden hover:border-white/20 transition-all duration-200">
        
            <div className="p-[12px_14px]">

                {/* Header: Avatar + Status + Menu */}
                <div className="flex items-center justify-between mb-[10px] gap-[5px]">
                    <div className="flex items-center gap-[10px]">
                        <div
                            className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[10px] font-medium shrink-0"
                            style={{ backgroundColor: status.bg, color: status.color }}
                        >
                            {project.initials}
                        </div>
                        <div className="flex flex-col gap-[2px]">
                            <span className="text-[11px] text-[var(--text-secondary)] max-w-[120px] truncate">
                                {project.name}
                            </span>
                            <div className="flex items-center gap-[5px] text-[10px] text-[#525252]">
                                {formatDate(project.duedate)}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-[6px]">
                        <span
                            className="text-[10px] px-4 py-[2px] rounded-[4px] font-medium"
                            style={{ backgroundColor: status.bg, color: status.color }}
                        >
                            {status.label}
                        </span>
                        <div className="text-[var(--text-secondary)] hover:text-white hover:bg-white/5 px-1 py-[1px] rounded text-[16px] leading-none transition-colors">
                            <Icon icon="ri:more-line" height={20} width={20}></Icon>
                        </div>
                    </div>
                </div>

                {/* Thumbnail */}
                <div className="w-full h-[148px] bg-[#111] flex items-center justify-center mb-[12px]">
                    <div className="w-[100px] h-[100px] rounded-[6px] flex items-center justify-center">
                        <span className="text-[11px] text-white/20">{project.title}</span>
                    </div>
                </div>

                {/* Title */}
                <div className="flex flex-col mb-[15px]">
                    <div className="text-[20px] font-medium text-[var(--text-primary)] mb-[5px]">
                            {project.title}
                    </div>
                    {/* Description */}
                    <span className="text-[10px] text-[var(--text-secondary)] leading-[1.5] line-clamp-2">
                            {project.description}
                    </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-[5px] mb-[15px]">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-[10px] px-[15px] py-[1px] rounded-full bg-[#1a1a1a] border border-[#282828] text-[var(--text-secondary)]"
                            >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Footer */}
                <div className="flex flex-col gap-[5px] mb-[5px] ">
                    <div className="flex items-center gap-[5px] text-[11px] text-[var(--text-secondary)]">
                        <Icon icon="mdi:calendar-outline" width="12" />
                        {formatDate(project.created)}
                    </div>
                    <div className="flex items-center gap-[5px] text-[11px] text-[var(--text-secondary)]">
                        <Icon icon="mdi:message-outline" width="12" />
                        {project.message ?? 0}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProjectCard;