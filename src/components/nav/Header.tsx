import MenuIcon from "@mui/icons-material/Menu";
import {useNavigate} from "react-router-dom";
import {AppBar, Box, IconButton, ListItemButton, Toolbar, Typography, useMediaQuery, useTheme} from "@mui/material";
import Navigation from "./Navigation.tsx";
import DesktopNavigation from "./DesktopNavigation.tsx";


type HeaderProps = {
    onOpenDrawer: () => void;
    isOpen: boolean;
    onClose: () => void;
    toggleDarkMode: () => void;
    darkMode: boolean;
};

export function Header({onOpenDrawer, isOpen, onClose, toggleDarkMode, darkMode}: HeaderProps) {
    const navigate = useNavigate();
    const theme = useTheme();
    const isMobileOrTablet = useMediaQuery('(max-width: 983px)');

    return (
        <>
            {isMobileOrTablet ? (
                <AppBar>
                    <Toolbar sx={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "space-between",
                        backgroundColor: theme.palette.primary.main
                    }}>
                        <IconButton onClick={onOpenDrawer}>
                            <MenuIcon/>
                        </IconButton>
                        <ListItemButton onClick={() => navigate(`/`)}>
                            <Typography variant="h6" className="">
                                Little River General Hospital
                            </Typography>
                        </ListItemButton>
                        <Navigation isOpen={isOpen} onClose={onClose} toggleDarkMode={toggleDarkMode}
                                    darkMode={darkMode}/>
                    </Toolbar>
                </AppBar>
            ) : (
                <Toolbar sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    backgroundColor: theme.palette.primary.main
                }}>
                    <Box sx={{display: 'inline-flex'}}>
                        <ListItemButton onClick={() => navigate(`/`)}>
                            <Typography variant="h6">
                                Little River General Hospital
                            </Typography>
                        </ListItemButton>
                    </Box>
                    <DesktopNavigation toggleDarkMode={toggleDarkMode} darkMode={darkMode}/>
                </Toolbar>
            )}
        </>
    );
}