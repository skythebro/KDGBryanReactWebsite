import React, {useState} from 'react';
import {Button, Card, CardContent, Tooltip, Typography, useTheme} from '@mui/material';
import {Room} from '../../model/Room';
import {Patient} from "../../model/Patient";
import {Medication} from "../../model/Medication";
import {useUser} from "../../hooks/UseUser.tsx";
import {useNavigate} from 'react-router-dom';
import {getSharedLogic} from '../utils/RoomLogicUtil.ts';
import AddPatientDialog from './AddPatientDialog.tsx';
import {handleAddPatientToRoom} from '../utils/PatientRoomHandlers.ts';
import {User} from '../../context/UserContext.ts';

interface RoomCardProps {
    room: Room;
    patient: Patient | null;
    patients?: Patient[];
    medications?: Medication[];
    handleConfirmAddPatient: (selectedPatientId: string, room: Room, setIsModalOpen: (isOpen: boolean) => void) => Promise<void>;
    handleRemovePatientFromRoom: (patient: Patient | null, room: Room) => Promise<void>;
    handleHelpStatusReset: (patient: Patient | null, user: User | null, isNurseOrDoctor: boolean) => void;


}

const RoomCard: React.FC<RoomCardProps> = ({
                                               room,
                                               patient,
                                               patients = [],
                                               medications = [],
                                               handleConfirmAddPatient,
                                               handleRemovePatientFromRoom,
                                               handleHelpStatusReset
                                           }) => {
    const {user} = useUser();
    const theme = useTheme();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPatientId, setSelectedPatientId] = useState<string>('');


    let isNurseOrDoctor = false;
    if (user) {
        isNurseOrDoctor = user.role === 'nurse' || user.role === 'doctor';
    }

    const {handleViewProfile, borderColor} = getSharedLogic({
        user,
        patient: patient || null,
        room: room || null,
        medications,
        patientNeedsHelp: patient?.hulpNodig || false,
        navigate
    });

    return (
        <div style={{
            backgroundColor: theme.palette.background.default,
            border: '15px solid ' + borderColor,
            padding: '5px',
            borderRadius: '10px'
        }}>
            <Card sx={{
                backgroundColor: theme.palette.background.default,
                position: 'relative',
                height: '100%'
            }}>
                <CardContent>
                    {(patient?.hulpNodig || false) && isNurseOrDoctor && (
                        <Tooltip title="Click to mark help request as resolved">
                            <Button
                                sx={{
                                    border: '2px solid black',
                                    padding: '10px',
                                    position: 'absolute',
                                    top: '20px',
                                    right: '15px',
                                    backgroundColor: '#CB0000',
                                    '&:hover': {
                                        backgroundColor: '#9B0000',
                                        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.5)',
                                    }
                                }}
                                onClick={() => handleHelpStatusReset(patient, user, isNurseOrDoctor)}
                            >
                                <Typography variant="body2" color={"textPrimary"}>Patient needs help!</Typography>
                            </Button>
                        </Tooltip>
                    )}
                    <Typography variant="h5">
                        {room.name} {room.type} <br/>
                        <span
                            style={{color: room.patientId ? 'orange' : 'green'}}>{room.patientId ? 'Occupied' : 'Free'}</span>
                    </Typography>
                    {isNurseOrDoctor && patient && (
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
                                        await handleRemovePatientFromRoom(patient, room);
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
                </CardContent>
            </Card>
            <AddPatientDialog
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                patients={patients}
                selectedPatientId={selectedPatientId}
                onSelectPatient={(id) => setSelectedPatientId(id)}
                onConfirm={async () => {
                    await handleConfirmAddPatient(selectedPatientId, room, setIsModalOpen);
                }}
            />
        </div>
    );
};

export default RoomCard;