import React, {useState} from "react";
import HomeIcon from "@mui/icons-material/Home";
import BoardsIcon from "@mui/icons-material/Dashboard";
import PatientIcon from "@mui/icons-material/Person";
import StaffIcon from "@mui/icons-material/Group";
import DoctorIcon from "@mui/icons-material/LocalHospital";
import LogoutIcon from "@mui/icons-material/Logout";


import {useUser} from "../context/UseUser.tsx";

interface MenuItem {
    label: string;
    link: string;
    icon: React.ReactNode;
    onClick?: () => void;
}

export default function useMenuItems() {
    const {user, login, logout} = useUser();
    const [darkMode, setDarkMode] = useState(false);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        // Add functionality to toggle light/dark mode here
    };

    const menuItems: MenuItem[] = [
        {
            label: "Home",
            link: "/",
            icon: <HomeIcon/>,
        },
        {
            label: "Departments",
            link: "/departments",
            icon: <BoardsIcon/>,
        },
    ];

    if (user) {
        menuItems.push(
            {
                label: user.username,
                link: "/profile",
                icon: <PatientIcon/>,
            },
            {
                label: "Log Out",
                link: "#",
                icon: <LogoutIcon/>,
                onClick: logout,
            }
        );
    } else {
        menuItems.push(
            {
                label: "Log in as Patient",
                link: "#",
                icon: <PatientIcon/>,
                onClick: () => login({username: "Jef Jefke", role: "patient"}),
            },
            {
                label: "Log in as Nurse",
                link: "#",
                icon: <StaffIcon/>,
                onClick: () => login({username: "Kate", role: "nurse"}),
            },
            {
                label: "Log in as Doctor",
                link: "#",
                icon: <DoctorIcon/>,
                onClick: () => login({username: "Mike", role: "doctor"}),
            }
        );
    }

    return {menuItems, darkMode, toggleDarkMode};
}