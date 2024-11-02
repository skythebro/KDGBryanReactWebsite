import React, {useContext, useEffect, useState} from 'react';
import {Button, Card, CardContent, Tooltip, Typography, useTheme} from '@mui/material';
import {Room} from '../../model/Room';
import {Patient} from "../../model/Patient";
import {Medication} from "../../model/Medication";
import {useUser} from "../../context/UseUser";
import DataContext from "../../context/DataContext";
import {useNavigate} from 'react-router-dom';
import {handleHelpStatusReset} from "./utils/handleHelpStatusReset";
import {getUrgencyColor} from "./utils/getUrgencyColor";

interface RoomCardProps {
    room: Room;
    patient: Patient | null;
    medications?: Medication[]; // Make medications optional
}

const RoomCard: React.FC<RoomCardProps> = ({room, patient, medications = []}) => { // Default to empty array
    const {user} = useUser();
    const dataContext = useContext(DataContext);
    const theme = useTheme();
    const navigate = useNavigate();
    const [patientNeedsHelp, setPatientNeedsHelp] = useState(patient?.hulpNodig || false);

    useEffect(() => {
        setPatientNeedsHelp(patient?.hulpNodig || false);
    }, [patient]);

    let isNurseOrDoctor = false;
    if (user) {
        isNurseOrDoctor = user.role === 'nurse' || user.role === 'doctor';
    }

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
            border: '15px solid ' + borderColor,
            padding: '5px',
            borderRadius: '10px'
        }}>
            <Card sx={{
                backgroundColor: theme => theme.palette.background.default,
                position: 'relative',
                height: '100%'
            }}>
                <CardContent>
                    {patientNeedsHelp && isNurseOrDoctor && (
                        <Tooltip title="Click to mark help request as resolved">
                            <Button
                                sx={{
                                    border: '2px solid black',
                                    padding: '10px',
                                    position: 'absolute',
                                    bottom: '20px',
                                    right: '15px',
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
                </CardContent>
            </Card>
        </div>
    );
};

export default RoomCard;