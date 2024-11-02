import {Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText} from "@mui/material";
import {Link} from "react-router-dom";
import useMenuItems from "../../hooks/useMenuItems.tsx";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

interface NavigationProps {
    isOpen: boolean;
    onClose: () => void;
    toggleDarkMode: () => void;
    darkMode: boolean | null;
}

export default function Navigation({isOpen, onClose, toggleDarkMode, darkMode}: NavigationProps) {
    const {menuItems} = useMenuItems();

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
                            >
                                <ListItemIcon>{menuItem.icon}</ListItemIcon>
                                <ListItemText primary={menuItem.label}/>
                            </ListItemButton>
                        </ListItem>
                    ))}
                    <ListItem disableGutters>
                        <ListItemButton onClick={() => {
                            toggleDarkMode();
                        }}>
                            <ListItemIcon>
                                {darkMode ? <LightModeIcon/> : <DarkModeIcon/>}
                            </ListItemIcon>
                        </ListItemButton>
                    </ListItem>
                </List>
            </Drawer>
        </div>
    );
}