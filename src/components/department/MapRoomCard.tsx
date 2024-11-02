import React, {useContext, useEffect, useState} from 'react';
import {Button, Card, CardContent, Tooltip, Typography, useTheme} from '@mui/material';
import {Room} from '../../model/Room';
import DataContext from "../../context/DataContext";
import {Patient} from "../../model/Patient";
import {Medication} from "../../model/Medication";
import {useUser} from "../../context/UseUser";
import {useNavigate} from 'react-router-dom';
import {handleHelpStatusReset} from "../utils/HandleHelpStatusReset.ts";
import {getSharedLogic} from '../utils/RoomUtils.ts';
import AddPatientDialog from "./AddPatientDialog.tsx";
import {handleAddPatientToRoom, handleConfirmAddPatient, handleRemovePatientFromRoom} from '../utils/RoomHelper.ts';

interface MapRoomProps {
    room: Room;
    patient: Patient | null;
    patients?: Patient[];
    medications?: Medication[];
    className?: string;
    refreshData: () => void;
}

const MapRoomCard: React.FC<MapRoomProps> = ({
                                                 room: initialRoom,
                                                 patient: initialPatient,
                                                 patients = [],
                                                 medications = [],
                                                 className,
                                                 refreshData
                                             }) => {
    const {user} = useUser();
    const dataContext = useContext(DataContext);
    const theme = useTheme();
    const navigate = useNavigate();
    const [room, setRoom] = useState(initialRoom);
    const [patient, setPatient] = useState<Patient | null>(initialPatient);
    const [patientNeedsHelp, setPatientNeedsHelp] = useState(patient?.hulpNodig || false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPatientId, setSelectedPatientId] = useState<string>('');
    let isNurseOrDoctor = false;
    if (user) {
        isNurseOrDoctor = user.role === 'nurse' || user.role === 'doctor';
    }

    useEffect(() => {
        setRoom(room);
        setPatient(initialPatient);
        setPatientNeedsHelp(initialPatient?.hulpNodig || false);
    }, [room, initialPatient]);

    const {handleViewProfile, borderColor} = getSharedLogic({
        user,
        patient,
        room,
        medications,
        patientNeedsHelp,
        navigate
    });

    return (
        <div style={{
            backgroundColor: theme.palette.background.default,
            border: '8px solid ' + borderColor,
            borderRadius: '15px',
            position: 'absolute',
            left: `${initialRoom.coordinates.x}px`,
            top: `${initialRoom.coordinates.y}px`,
            width: `${initialRoom.coordinates.width}px`,
            height: `${initialRoom.coordinates.height}px`,
        }}>
            <Card sx={{
                position: 'relative',
                height: '100%',
                backgroundColor: theme.palette.background.default,
                border: '2px solid ' + theme.palette.primary.dark
            }} className={className}
            >
                <CardContent>
                    <Typography variant="h5">
                        {room.name} {room.type} <br/>
                        <span
                            style={{color: room.patientId ? 'orange' : 'green'}}>{room.patientId ? 'Occupied' : 'Free'}</span>
                    </Typography> {isNurseOrDoctor && patient && (
                    <>
                        <Typography variant="body2">Patient: {patient.voornaam} {patient.naam}</Typography>
                        <Typography variant="body2">Gender: {patient.geslacht}</Typography>
                        <Typography variant="body2">Food Preference: {patient.voorkeurVoeding}</Typography>
                        <Button variant="contained" color="primary" sx={{marginTop: '10px'}}
                                onClick={handleViewProfile}>
                            View room
                        </Button>
                        <Button variant="contained" color="error" sx={{marginTop: '10px', marginLeft: '10px'}}
                                onClick={async () => {
                                    await handleRemovePatientFromRoom(patient, room, dataContext);
                                    refreshData();
                                }}>
                            Remove from room
                        </Button>
                    </>
                )}
                    {isNurseOrDoctor && !patient && (
                        <Button variant="contained" color="primary" sx={{marginTop: '10px'}}
                                onClick={() => handleAddPatientToRoom(setIsModalOpen)}>
                            Add Patient
                        </Button>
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
            <AddPatientDialog
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                patients={patients}
                selectedPatientId={selectedPatientId}
                onSelectPatient={(id) => setSelectedPatientId(id)}
                onConfirm={async () => {
                    await handleConfirmAddPatient(selectedPatientId, room, dataContext, setIsModalOpen);
                    refreshData();
                }}
            />
        </div>
    );
};

export default MapRoomCard;