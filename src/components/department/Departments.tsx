import React, {useContext, useEffect, useRef} from 'react';
import DepartmentCard from './DepartmentCard.tsx';
import './Departments.css';
import {CircularProgress, useTheme} from "@mui/material";
import DataContext from "../../context/DataContext.tsx";

const Departments: React.FC = () => {
    const dataContext = useContext(DataContext);
    const theme = useTheme();
    const pollingRef = useRef<number | null>(null);


    useEffect(() => {
        if (dataContext) {
            const startPolling = () => {
                pollingRef.current = setInterval(() => {
                    dataContext.triggerFetch();
                }, 30000); // Poll every 30 seconds
            };
            startPolling();

            return () => {
                if (pollingRef.current !== null) {
                    clearInterval(pollingRef.current);
                }
            };
        }
    }, [dataContext]);

    if (!dataContext) {
        return <CircularProgress color="secondary" size="6rem"/>;
    }

    const {departments} = dataContext;
    if (!departments) {
        return <CircularProgress color="secondary" size="6rem"/>;
    }

    return (
        <div style={{backgroundColor: theme.palette.background.default}} className="departments-page">
            <div className="departments-container">
                {departments && departments.map(department => (
                    <DepartmentCard key={department.id} department={department}/>
                ))}
            </div>
        </div>
    );
};

export default Departments;