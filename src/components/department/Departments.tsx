import React, {useCallback, useContext, useEffect, useRef, useState} from 'react';
import DepartmentCard from './DepartmentCard.tsx';
import './Departments.css';
import {CircularProgress, useTheme} from "@mui/material";
import DataContext from "../../context/DataContext.tsx";
import {Department} from "../../model/Department.ts";

const Departments: React.FC = () => {
    const dataContext = useContext(DataContext);
    const theme = useTheme();
    const pollingRef = useRef<number | null>(null);
    const [departments, setDepartments] = useState<Department[] | null>(null);
    const fetchDepartments = async () => {
        if (dataContext) {
            const data = await dataContext.fetchDepartments();
            setDepartments(data);
        }
    };

    const memoizedFetchDepartments = useCallback(fetchDepartments, [dataContext]);
    useEffect(() => {
        if (dataContext) {
            const startPolling = () => {
                if (pollingRef.current === null) { // Only start polling if it hasn't started yet
                    pollingRef.current = window.setInterval(() => {
                        memoizedFetchDepartments();
                    }, 30000); // Poll every 30 seconds
                }
            };

            memoizedFetchDepartments();
            startPolling();

            return () => {
                if (pollingRef.current !== null) {
                    clearInterval(pollingRef.current);
                    pollingRef.current = null;
                }
            };
        }
    }, [dataContext, memoizedFetchDepartments]);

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