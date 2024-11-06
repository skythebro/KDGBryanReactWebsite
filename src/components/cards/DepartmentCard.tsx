import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Department} from '../../model/Department.ts';
import {Skeleton, useTheme} from "@mui/material";

interface DepartmentCardProps {
    department: Department;
}

const DepartmentCard: React.FC<DepartmentCardProps> = ({department}) => {
    const navigate = useNavigate();
    const theme = useTheme();
    const [isImageLoaded, setIsImageLoaded] = useState(false);

    const handleClick = () => {
        navigate(`/departments/${department.id}`);
    };

    return (
        <div className="department-card" onClick={handleClick} style={{
            cursor: 'pointer',
            backgroundColor: theme.palette.background.paper,
            border: '1px solid ' + theme.palette.primary.light
        }}>
            {!isImageLoaded && <Skeleton variant="rectangular" height={253} className="department-card-image"/>}
            <img
                src={`${import.meta.env.VITE_PUBLIC_URL}/${department.image}`}
                alt={department.name}
                className="department-card-image"
                style={{display: isImageLoaded ? 'block' : 'none'}}
                onLoad={() => setIsImageLoaded(true)}
            />
            <h2>{department.name}</h2>
            <p>{department.desc}</p>
        </div>
    );
};

export default DepartmentCard;