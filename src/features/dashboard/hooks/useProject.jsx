import { useEffect, useState } from "react";

export const useProject = () => {
    const [projects, setProject] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setProject([
                    {
                        id: 1,
                        status: "active",
                        name: "Muhammad Al Fakhreza Dwi Putra",
                        initials: "MA",
                        title:"Project Alpha",
                        description: "Deskripsi project alpha",
                        tags: ["React", "UI"],
                        created: "2026-03-20",
                        duedate:"2026-04-13"
                    },
                    {
                        id: 2,
                        status: "inactive",
                        name: "Muhammad Al Fakhreza Dwi Putra",
                        initials: "MA",
                        title:"Project Beta",
                        description: "Deskripsi project beta",
                        tags: ["Node", "API"],
                        created: "2024-03-20",
                        duedate:"2026-06-15"
                    },
                    {
                        id: 3,
                        status: "archived",
                        name: "Muhammad Al Fakhreza Dwi Putra",
                        initials: "MA",
                        title:"Project Gamma",
                        description: "Deskripsi project gamma",
                        tags: ["Figma", "UX"],
                        created: "2026-02-14",
                        duedate:"2026-05-05"
                    },
                    {
                        id: 4,
                        status: "archived",
                        name: "Muhammad Al Fakhreza Dwi Putra",
                        initials: "MA",
                        title:"Project Max",
                        description: "Deskripsi project max",
                        tags: ["website", "frontend"],
                        created: "2026-02-10",
                        duedate:"2026-05-01"
                    },
                ]);
            setLoading(false);
        }, 500);
    },[])

    return{projects, loading}
}