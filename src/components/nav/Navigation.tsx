import {Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText} from "@mui/material";
import {Link} from "react-router-dom";
import useMenuItems from "../../hooks/useMenuItems.tsx";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import SettingsIcon from "@mui/icons-material/Settings";
import {useUser} from "../../hooks/UseUser.tsx";

interface NavigationProps {
    isOpen: boolean;
    onClose: () => void;
    toggleDarkMode: () => void;
    darkMode: boolean | null;
}

export default function Navigation({isOpen, onClose, toggleDarkMode, darkMode}: NavigationProps) {
    const {menuItems} = useMenuItems();
    const {user} = useUser();

    return (
        <div>
            <Drawer open={isOpen} onClose={onClose}>
                <List sx={{width: 250}}>
                    {menuItems.map((menuItem) => (
                        <ListItem disableGutters key={menuItem.label}>
                            <ListItemButton
                                component={menuItem.link === "#" ? "button" : Link}
                                to={menuItem.link !== "#" ? menuItem.link : undefined}
                                onClick={() => {
                                    if (menuItem.onClick) menuItem.onClick();
                                    onClose();
                                }}
                                sx={{padding: '8px 18px'}}
                            >
                                <ListItemIcon>{menuItem.icon}</ListItemIcon>
                                <ListItemText primary={menuItem.label}/>
                            </ListItemButton>
                        </ListItem>
                    ))}
                    <ListItem disableGutters>
                        <ListItemButton onClick={toggleDarkMode} sx={{padding: '8px 16px'}}>
                            <ListItemIcon>
                                {darkMode ? <LightModeIcon/> : <DarkModeIcon/>}
                            </ListItemIcon>
                            <ListItemText primary={darkMode ? 'Light mode' : 'Dark mode'}/>
                        </ListItemButton>
                    </ListItem>
                    {(user?.role === "nurse" || user?.role === "doctor") && (
                        <ListItem disableGutters>
                            <ListItemButton component={Link} to="/settings" sx={{padding: '8px 16px'}}>
                                <ListItemIcon>
                                    <SettingsIcon/>
                                </ListItemIcon>
                                <ListItemText primary={'Settings'}/>
                            </ListItemButton>
                        </ListItem>
                    )}
                </List>
            </Drawer>
        </div>
    );
}