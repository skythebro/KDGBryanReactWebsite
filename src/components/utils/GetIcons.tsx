import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import TransgenderIcon from "@mui/icons-material/Transgender";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';


export const getGenderIcons = (gender: string) => {
    switch (gender) {
        case 'male':
            return <MaleIcon sx={{fontSize: 30}}/>;
        case 'female':
            return <FemaleIcon sx={{fontSize: 30}}/>;
        case 'other':
            return <TransgenderIcon sx={{fontSize: 30}}/>;
        default:
            return <TransgenderIcon sx={{fontSize: 30}}/>;
    }
};


export const getOccupancyIcon = (isOccupied: boolean) => {
    return isOccupied ? <CancelIcon sx={{fontSize: 30}}/> :
        <CheckCircleIcon sx={{fontSize: 30}}/>;
};

export const getRoomTypeIcon = (type: string) => {
    return type === 'luxe' ? <StarIcon sx={{fontSize: 30}}/> :
        <StarBorderIcon sx={{fontSize: 30}}/>;
};