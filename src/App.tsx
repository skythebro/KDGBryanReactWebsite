import {useState} from 'react'
import {ThemeProvider} from "@emotion/react";
import CssBaseline from '@mui/material/CssBaseline';
import UserContextProvider from "./context/UserContextProvider.tsx";
import {Header} from "./components/nav/Header.tsx";
import './App.css'
import axios from "axios";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {darkTheme, lightTheme} from './styles/theme';
import HomePage from "./components/HomePage.tsx";
import Departments from "./components/department/Departments.tsx";
import DepartmentDetail from "./components/department/DepartmentDetail.tsx";
import DataContextProvider from "./context/DataContextProvider.tsx";
import ProfilePage from "./components/ProfilePage.tsx";
import PatientListPage from "./components/PatientListPage.tsx";
import useLocalStorage from "./hooks/useLocalStorage.ts";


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
    if (darkMode) {
        return (
            <>
                <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
                    <CssBaseline/>
                    <UserContextProvider>
                        <DataContextProvider>
                            <BrowserRouter>
                                <Header isOpen={drawerOpen}
                                        onClose={() => setDrawerOpen(false)}
                                        onOpenDrawer={handleDrawerToggle}
                                        toggleDarkMode={toggleDarkMode}
                                        darkMode={darkMode}/>
                                <main className="mb-5 main-content">
                                    <Routes>
                                        <Route path="/" element={<HomePage/>}/>
                                        <Route path="/departments" element={<Departments/>}/>
                                        <Route
                                            path="/departments/:id"
                                            element={<DepartmentDetail/>}
                                        />
                                        <Route path="/profile" element={<ProfilePage/>}/>
                                        <Route path="/profile/:id" element={<ProfilePage/>}/>
                                        <Route path="/patients" element={<PatientListPage/>}/>

                                        {/*<Route path="/settings" element={<Settings/>}/>*/}
                                    </Routes>
                                </main>
                            </BrowserRouter>
                        </DataContextProvider>
                        {/*<Footer/>*/}
                    </UserContextProvider>
                </ThemeProvider>
            </>
        )
    }
}

export default App
