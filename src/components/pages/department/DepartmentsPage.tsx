import React from 'react';
import DepartmentCard from '../../cards/DepartmentCard.tsx';
import './DepartmentsPage.css';
import {CircularProgress, useTheme} from "@mui/material";
import {useDepartments} from "../../../hooks/useDepartments.ts";

const DepartmentsPage: React.FC = () => {
    const theme = useTheme();
    const {
        departments: departments,
        isLoading: isDepartmentsLoading,
        isError: isDepartmentsError
    } = useDepartments();

    if (isDepartmentsLoading) {
        return <CircularProgress color="info" size="6rem"/>;
    }

    if (isDepartmentsError) {
        return <div>Failed to load departments</div>;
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

export default DepartmentsPage;