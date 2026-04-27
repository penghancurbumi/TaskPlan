import React, { createContext, useContext, useState } from "react";
import logo from "@/assets/logo.png";
import { RxDashboard } from "react-icons/rx";
import { MdOutlineAnalytics } from "react-icons/md";
import { PiProjectorScreenChart } from "react-icons/pi";
import { SlCalender } from "react-icons/sl";
import { BiTask } from "react-icons/bi";
import { IoSettingsOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { UserContext } from "../../features/dashboard/context/userContext"
import { Icon } from "@iconify/react";

// 1. createContext harus di luar component
const sidebarContext = createContext();

const navItems = [
  { to: ".", end: true, icon: <RxDashboard />, label: "Dashboard" },
  { to: "project", icon: <PiProjectorScreenChart />, label: "Project" },
  { to: "analytics", icon: <MdOutlineAnalytics />, label: "Analytics" },
  { to: "mytask", icon: <BiTask />, label: "Task" },
  { to: "calendar", icon: <SlCalender />, label: "Calender" },
];

// 2. NavItem harus function biasa, bukan arrow function dengan const di dalamnya
const NavItem = ({ to, end, icon, label }) => {
  const { expanded } = useContext(sidebarContext); // 3. useContext di dalam function body
  
  return (
    <li
      style={{
        height: "40px",
        marginTop: "10px",
        listStyle: "none",
        display: "flex",
        alignItems: "center",
      }}
    >
      <NavLink
        to={to}
        end={end}
        style={({ isActive }) => ({
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          borderRadius: "5px",
          textDecoration: "none",
          transition: "all 0.3s ease",
          boxShadow: isActive ? "0px 2px 4px 0px rgba(0,0,0,0.2)" : "none",
          border: isActive ? "1px solid #333333" : "1px solid transparent",
          backgroundColor: isActive ? "#1f1f1f" : "transparent",
        })}
        className={({ isActive }) => (!isActive ? "nav-item-link" : "")}
      >
        {({ isActive }) => (
          <>
            <span
              style={{
                minWidth: "50px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isActive ? "#fff" : "#969696",
                overflow: "hidden",
                transition: "all 0.3s ease",
              }}
            >
              {icon}
            </span>
            {/* 4. Hapus template literal yang salah, cukup kondisikan display label */}
            {expanded && (
              <span
                className="text"
                style={{ color: isActive ? "#fff" : "#969696" }}
              >
                {label}
              </span>
            )}
          </>
        )}
      </NavLink>
    </li>
  );
};

const Sidebar = ({expanded, setExpanded}) => {
  const { user } = useContext(UserContext);

  return (
    // 5. Wrap semua dengan Provider agar NavItem bisa akses context
    <sidebarContext.Provider value={{ expanded }}>
      <style>{`
        .nav-item-link:hover {
          background-color: #181818;
        }
        .nav-item-link:hover span {
          color: #ffffff !important;
        }
      `}</style>

      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          // 6. Width menyesuaikan expanded
          width: expanded ? "250px" : "80px",
          height: "100%",
          padding: "10px 14px",
          background: "var(--bg-side)",
          zIndex: 1000,
          borderRight: "1px solid var(--border-color)",
          boxSizing: "border-box",
          transition: "width 0.3s ease",
        }}
      >
        {/* Header */}
        <header>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: "20px",
              marginBottom: "20px",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img 
                src={logo} 
                alt="logo" 
                onClick={() => !expanded && setExpanded(true)}
                style={{ width: "40px", flexShrink: 0, cursor: !expanded ? "pointer" : "default"}} />
                {expanded && (
                  <div style={{ fontSize: "20px", fontWeight: "bold", color: "var(--text-primary)" }}>
                    TaskPlan
                  </div>
                )}
            </div>
            
            {expanded && ( 
              <div
                type="button"
                onClick={() => setExpanded(false)}
                style={{ background: "none", border: "none", cursor: "pointer" }}
              >
                <Icon icon="mynaui:sidebar" width={20} height={20} color="#969696" />
              </div>
            )}
          </div>
        </header>

        {/* Menu Bar */}
        <div
          style={{
            height: "calc(100% - 90px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top Menu */}
          <ul style={{ padding: 0, margin: 0 }}>
            {navItems.map((item) => (
              <NavItem key={item.to} {...item} />
            ))}
          </ul>

          {/* Bottom Menu */}
          <div style={{ padding: 0 }}>
            <ul style={{ padding: 0, margin: 0 }}>
              <NavItem to="setting" icon={<IoSettingsOutline />} label="Setting" />
            </ul>

            <div
              style={{
                width: "100%",
                marginTop: "10px",
                padding: "10px",
                border: expanded ? "1px solid var(--border-color)" : "none",
                borderRadius: "10px",
                display: "flex",
                cursor: "pointer",
              }}
            >
              <li style={{ listStyle: "none", display: "flex", alignItems: "center", width: "100%" }}>
                <NavLink
                  to="profile"
                  style={{ display: "flex", alignItems: "center", width: "100%", textDecoration: "none" }}
                >
                  <img
                    src={user.image}
                    alt="account"
                    style={{
                      height: "40px",
                      width: "40px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      margin: "0 12px 0 0",
                      flexShrink: 0,
                    }}
                  />
                  {expanded && (
                    <div style={{ margin: "auto 0", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                      <span style={{ 
                        color: "var(--text-primary)", 
                        fontSize: "9px", fontWeight: 600, 
                        overflow: "hidden", 
                        textOverflow: "ellipsis", 
                        whiteSpace: "nowrap" 
                        }}>
                        {user.fullName}
                      </span>
                      <span style={{ 
                        color: "var(--text-primary)", 
                        fontSize: "10px", 
                        fontWeight: 400, 
                        overflow: "hidden", 
                        textOverflow: "ellipsis", 
                        whiteSpace: "nowrap" }}>
                        {user.email}
                      </span>
                    </div>
                  )}
                </NavLink>
              </li>
            </div>
          </div>
        </div>
      </div>
    </sidebarContext.Provider>
  );
};

export default Sidebar;