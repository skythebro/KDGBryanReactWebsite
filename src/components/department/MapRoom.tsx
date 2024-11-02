import React, {useContext, useEffect, useState} from 'react';
import {Button, Card, CardContent, Tooltip, Typography} from '@mui/material';
import {Room} from '../../model/Room.ts';
import DataContext from "../../context/DataContext.tsx";
import {Patient} from "../../model/Patient.ts";
import {useUser} from "../../context/UseUser.tsx";

interface MapRoomProps {
    room: Room;
    patient: Patient | null;
    className?: string;
}

const MapRoom: React.FC<MapRoomProps> = ({room, patient, className}) => {
    const {x, y, width, height} = room.coordinates;
    const {user} = useUser();
    const dataContext = useContext(DataContext);
    const [patientNeedsHelp, setPatientNeedsHelp] = useState(patient?.hulpNodig || false);
    let isNurseOrDoctor = false;
    if (user) {
        isNurseOrDoctor = user.role === 'nurse' || user.role === 'doctor';
    }

    useEffect(() => {
        setPatientNeedsHelp(patient?.hulpNodig || false);
    }, [patient]);

    const handleHelpStatusReset = async () => {
        if (patient && user && isNurseOrDoctor) {
            await dataContext.fetchUpdatePatientHelpStatusById(patient.id, false);
            setPatientNeedsHelp(false);
        }
    };

    return (
        <Card className={className}
              style={{
                  position: 'absolute',
                  left: `${x}px`,
                  top: `${y}px`,
                  width: `${width}px`,
                  height: `${height}px`,
                  backgroundColor: patientNeedsHelp && isNurseOrDoctor ? 'red' : room.patientId ? 'orange' : 'green',
              }}
        >
            <CardContent>
                <Typography variant="h5">{room.name} {room.type} is {room.patientId ? 'occupied' : 'free'}</Typography>
                {isNurseOrDoctor && patient && (
                    <>
                        <Typography
                            variant="body2">Patient: {patient.voornaam} {patient.naam}</Typography>
                        <Typography variant="body2">Gender: {patient.geslacht}</Typography>
                        <Typography variant="body2">Food Preference: {patient.voorkeurVoeding}</Typography>
                    </>
                )}
                {patientNeedsHelp && isNurseOrDoctor && (
                    <Tooltip title="Click to mark help request as resolved">
                        <Button
                            sx={{
                                backgroundColor: 'darkred',
                                border: '2px solid black',
                                padding: '10px',
                                marginTop: '10px'
                            }}
                            onClick={handleHelpStatusReset}
                        >
                            <Typography variant="body2" color={"textPrimary"}>Patient needs help!</Typography>
                        </Button>
                    </Tooltip>
                )}
            </CardContent>
        </Card>
    );
};

export default MapRoom;