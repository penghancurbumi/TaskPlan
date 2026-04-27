import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../layouts/sidebar.jsx"
import Navbar from "../layouts/navbar.jsx";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DashboardLayout = () => {
    const location = useLocation();

    const [expanded, setExpanded] = useState(() => {
        const saved = localStorage.getItem("sidebarExpanded");
        return saved !== null ? JSON.parse(saved) : true;
    });

    useEffect(() => {
        localStorage.setItem("sidebarExpanded", JSON.stringify(expanded));
    }, [expanded]);

    return (
        <div className="flex h-screen overflow-hidden w-full">
            <Sidebar expanded={expanded} setExpanded={setExpanded}/> 
            
            <div 
                className="flex flex-1 flex-col min-w-0"
                style={{
                    paddingLeft: expanded ? "250px" : "80px",
                    transition: "padding-left 0.3s ease"
                }}
            >
                <Navbar />
                <AnimatePresence mode="wait">
                    <motion.main
                        key={location.pathname}
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.30, ease: "easeInOut" }}
                        className="flex-1 overflow-y-auto w-full"
                    >
                        <Outlet />
                    </motion.main>
                </AnimatePresence>
            </div>
        </div>
    )
}

export default DashboardLayout