import React, {useState} from "react";
import HomeIcon from "@mui/icons-material/Home";
import BoardsIcon from "@mui/icons-material/Dashboard";
import PatientIcon from "@mui/icons-material/Person";
import StaffIcon from "@mui/icons-material/Group";
import DoctorIcon from "@mui/icons-material/LocalHospital";
import LogoutIcon from "@mui/icons-material/Logout";
import ListIcon from "@mui/icons-material/List";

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
        if (user.role === "patient") {
            menuItems.push(
                {
                    label: user.userName,
                    link: "/profile",
                    icon: <PatientIcon/>,
                }
            );
        } else {
            menuItems.push(
                {
                    label: "Patient List",
                    link: "/patients",
                    icon: <ListIcon/>,
                },
                {
                    label: user.userName,
                    link: "/",
                    icon: <StaffIcon/>,
                },
            );
        }
        menuItems.push(
            {
                label: "Log Out",
                link: "/",
                icon: <LogoutIcon/>,
                onClick: logout,
            }
        )
    } else {
        menuItems.push(
            {
                label: "Log in as Patient",
                link: "#",
                icon: <PatientIcon/>,
                onClick: () => login({userName: "JefTheGreat", firstName: "Jef", lastName: "Jefke", role: "patient"}),
            },
            {
                label: "Log in as Nurse",
                link: "#",
                icon: <StaffIcon/>,
                onClick: () => login({userName: "Kate", firstName: "Kate", lastName: "Katerson", role: "nurse"}),
            },
            {
                label: "Log in as Doctor",
                link: "#",
                icon: <DoctorIcon/>,
                onClick: () => login({userName: "Mike", firstName: "Mike", lastName: "Mikerson", role: "doctor"}),
            }
        );
    }

    return {menuItems, darkMode, toggleDarkMode};
}