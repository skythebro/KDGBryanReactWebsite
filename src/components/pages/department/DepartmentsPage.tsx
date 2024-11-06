import React from 'react';
import DepartmentCard from '../../cards/DepartmentCard.tsx';
import './DepartmentsPage.css';
import {Skeleton, useTheme} from "@mui/material";
import {useDepartments} from "../../../hooks/useDepartments.ts";

const DepartmentsPage: React.FC = () => {
    const theme = useTheme();
    const {
        departments: departments,
        isLoading: isDepartmentsLoading,
        isError: isDepartmentsError
    } = useDepartments();

    document.title = 'Departments';

    if (isDepartmentsLoading) {
        return (
            <div className="departments-page">
                <div className="departments-container">
                    {[...Array(2)].map((_, index) => (
                        <Skeleton height={427.7} key={index} variant="rectangular"
                                  className="department-card"/>
                    ))}
                </div>
            </div>
        );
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