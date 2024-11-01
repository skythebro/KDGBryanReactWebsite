import {List, ListItem, ListItemButton, ListItemIcon, ListItemText} from "@mui/material";
import {Link} from "react-router-dom";
import useMenuItems from "../../hooks/useMenuItems.tsx";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

interface DesktopNavigationProps {
    toggleDarkMode: () => void;
    darkMode: boolean;
}

export default function DesktopNavigation({toggleDarkMode, darkMode}: DesktopNavigationProps) {
    const {menuItems} = useMenuItems();

    return (
        <nav className="desktop-nav">
            <List sx={{display: 'flex', flexDirection: 'row', padding: 0}}>
                {menuItems.map((menuItem) => (
                    <ListItem disableGutters key={menuItem.label} sx={{width: 'auto'}}>
                        <ListItemButton
                            component={menuItem.link === "#" ? "button" : Link}
                            to={menuItem.link !== "#" ? menuItem.link : undefined}
                            onClick={menuItem.onClick}
                            sx={{display: 'flex', alignItems: 'center'}}
                        >
                            <ListItemIcon>{menuItem.icon}</ListItemIcon>
                            <ListItemText primary={menuItem.label}/>
                        </ListItemButton>
                    </ListItem>
                ))}
                <ListItem disableGutters sx={{width: 'auto'}}>
                    <ListItemButton onClick={toggleDarkMode} sx={{display: 'flex', alignItems: 'center'}}>
                        <ListItemIcon>
                            {darkMode ? <LightModeIcon/> : <DarkModeIcon/>}
                        </ListItemIcon></ListItemButton>
                </ListItem>
            </List>
        </nav>
    );
}