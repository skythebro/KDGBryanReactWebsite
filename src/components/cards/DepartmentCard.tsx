import React from 'react';
import {useNavigate} from 'react-router-dom';
import {Department} from '../../model/Department.ts';
import {useTheme} from "@mui/material";

interface DepartmentCardProps {
    department: Department;
}

const DepartmentCard: React.FC<DepartmentCardProps> = ({department}) => {
    const navigate = useNavigate();
    const theme = useTheme();

    const handleClick = () => {
        navigate(`/departments/${department.id}`);
    };

    return (
        <div className="department-card" onClick={handleClick} style={{
            cursor: 'pointer',
            backgroundColor: theme.palette.background.paper,
            border: '1px solid ' + theme.palette.primary.light
        }}>
            <img src={`${import.meta.env.VITE_PUBLIC_URL}/${department.image}`} alt={department.name}
                 className="department-card-image"/>
            <h2>{department.name}</h2>
            <p>{department.desc}</p>
        </div>
    );
};

export default DepartmentCard;