import {useState} from 'react'
import {ThemeProvider} from "@emotion/react";
import CssBaseline from '@mui/material/CssBaseline';
import UserContextProvider from "./context/UserContextProvider.tsx";
import {Header} from "./components/nav/Header.tsx";
import './App.css'
import axios from "axios";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {darkTheme, lightTheme} from './styles/theme';
import HomePage from "./components/pages/HomePage.tsx";
import DepartmentsPage from "./components/pages/department/DepartmentsPage.tsx";
import DepartmentDetailPage from "./components/pages/department/DepartmentDetailPage.tsx";
import ProfilePage from "./components/pages/ProfilePage.tsx";
import PatientListPage from "./components/pages/PatientListPage.tsx";
import useLocalStorage from "./hooks/useLocalStorage.ts";
import SettingsPage from "./components/pages/SettingsPage.tsx";


axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL

function App() {
    const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    };

    const handleDrawerToggle = () => {
        setDrawerOpen(!drawerOpen);
    };

    return (
        <>
            <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
                <CssBaseline/>
                <UserContextProvider>
                    <BrowserRouter>
                        <Header isOpen={drawerOpen}
                                onClose={() => setDrawerOpen(false)}
                                onOpenDrawer={handleDrawerToggle}
                                toggleDarkMode={toggleDarkMode}
                                darkMode={darkMode}/>
                        <main className="mb-5 main-content">
                            <Routes>
                                <Route path="/" element={<HomePage/>}/>
                                <Route path="/departments" element={<DepartmentsPage/>}/>
                                <Route
                                    path="/departments/:id"
                                    element={<DepartmentDetailPage/>}
                                />
                                <Route path="/profile" element={<ProfilePage/>}/>
                                <Route path="/profile/:id" element={<ProfilePage/>}/>
                                <Route path="/patients" element={<PatientListPage/>}/>
                                <Route path="/settings" element={<SettingsPage/>}/>
                            </Routes>
                        </main>
                    </BrowserRouter>
                    {/*<Footer/>*/}
                </UserContextProvider>
            </ThemeProvider>
        </>
    )

}

export default App
