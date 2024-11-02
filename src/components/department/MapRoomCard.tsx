import React, {useContext, useEffect, useState} from 'react';
import {Button, Card, CardContent, Tooltip, Typography, useTheme} from '@mui/material';
import {Room} from '../../model/Room';
import DataContext from "../../context/DataContext";
import {Patient} from "../../model/Patient";
import {Medication} from "../../model/Medication";
import {useUser} from "../../context/UseUser";
import {useNavigate} from 'react-router-dom';
import {handleHelpStatusReset} from "./utils/handleHelpStatusReset";
import {getUrgencyColor} from "./utils/getUrgencyColor";

interface MapRoomProps {
    room: Room;
    patient: Patient | null;
    medications?: Medication[];
    className?: string;
}

const MapRoomCard: React.FC<MapRoomProps> = ({room, patient, medications = [], className}) => {
    const {x, y, width, height} = room.coordinates;
    const {user} = useUser();
    const dataContext = useContext(DataContext);
    const theme = useTheme();
    const navigate = useNavigate();
    const [patientNeedsHelp, setPatientNeedsHelp] = useState(patient?.hulpNodig || false);
    let isNurseOrDoctor = false;
    if (user) {
        isNurseOrDoctor = user.role === 'nurse' || user.role === 'doctor';
    }

    useEffect(() => {
        setPatientNeedsHelp(patient?.hulpNodig || false);
    }, [patient]);

    const handleViewProfile = () => {
        navigate(`/profile/${patient?.id}`);
    };

    const medicationTimes = medications.map(med => med.dagelijksTijdstipVanToediening);
    let urgencyColor = 'green';
    if (user && isNurseOrDoctor) {
        urgencyColor = medications.length > 0 ? getUrgencyColor(medicationTimes) : 'green';
    }

    const borderColor = !user || !isNurseOrDoctor
        ? room.patientId ? 'orange' : 'green'
        : patientNeedsHelp && isNurseOrDoctor ? 'red' : room.patientId ? urgencyColor : 'green';

    return (
        <div style={{
            backgroundColor: theme.palette.background.default,
            border: '8px solid ' + borderColor,
            borderRadius: '15px',
            position: 'absolute',
            left: `${x}px`,
            top: `${y}px`,
            width: `${width}px`,
            height: `${height}px`,
        }}>
            <Card sx={{
                position: 'relative',
                height: '100%',
                backgroundColor: theme.palette.background.default,
                border: '2px solid ' + theme.palette.primary.dark
            }} className={className}
            >
                <CardContent>
                    <Typography
                        variant="h5">{room.name} {room.type} is {room.patientId ? 'occupied' : 'free'}</Typography>
                    {isNurseOrDoctor && patient && (
                        <>
                            <Typography variant="body2">Patient: {patient.voornaam} {patient.naam}</Typography>
                            <Typography variant="body2">Gender: {patient.geslacht}</Typography>
                            <Typography variant="body2">Food Preference: {patient.voorkeurVoeding}</Typography>
                            <Button variant="contained" color="primary" sx={{marginTop: '10px'}}
                                    onClick={handleViewProfile}>
                                View room
                            </Button>
                        </>
                    )}
                    {patientNeedsHelp && isNurseOrDoctor && (
                        <Tooltip title="Click to mark help request as resolved">
                            <Button
                                sx={{
                                    border: '2px solid black',
                                    padding: '10px',
                                    marginTop: '10px',
                                    backgroundColor: '#CB0000',
                                    '&:hover': {
                                        backgroundColor: '#9B0000',
                                        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.5)',
                                    }
                                }}
                                onClick={() => handleHelpStatusReset(patient, user, isNurseOrDoctor, dataContext, setPatientNeedsHelp)}
                            >
                                <Typography variant="body2" color={"textPrimary"}>Patient needs help!</Typography>
                            </Button>
                        </Tooltip>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default MapRoomCard;