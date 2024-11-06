import React from 'react';
import {Fab, Tooltip} from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AddCircleIcon from '@mui/icons-material/AddCircle';

interface RoomActionsProps {
    isNurseOrDoctor: boolean;
    patient: any;
    patients: any[];
    room: any;
    handleRemovePatientFromRoom: (patient: any, room: any) => Promise<void>;
    handleAddPatientToRoom: (setIsModalOpen: (isOpen: boolean) => void) => void;
    setIsModalOpen: (isOpen: boolean) => void;
}

const RoomActions: React.FC<RoomActionsProps> = ({
                                                     isNurseOrDoctor,
                                                     patient,
                                                     patients,
                                                     room,
                                                     handleRemovePatientFromRoom,
                                                     handleAddPatientToRoom,
                                                     setIsModalOpen
                                                 }) => {
    if (!isNurseOrDoctor) return null;

    return (
        <span style={{
            marginBottom: '4px',
            display: 'inline-flex',
            verticalAlign: 'middle',
            color: patient ? 'red' : 'green'
        }}>
            <Tooltip
                title={patient ? "Remove patient from room" : (patients.length === 0 ? "No patients to add" : "Add patient to room")}
                disableInteractive
            >
                <span>
                    {patient ? (
                        <Fab
                            color="primary"
                            aria-label="remove"
                            onClick={async () => {
                                await handleRemovePatientFromRoom(patient, room);
                            }}
                            sx={{
                                marginLeft: '10px',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                backgroundColor: 'red',
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.5)',
                                    backgroundColor: '#da0000',
                                },
                            }}
                        >
                            <ExitToAppIcon/>
                        </Fab>
                    ) : (
                        <Fab
                            color="primary"
                            aria-label="add"
                            onClick={async () => {
                                if (patients.length > 0) {
                                    await handleAddPatientToRoom(setIsModalOpen);
                                }
                            }}
                            sx={{
                                marginLeft: '10px',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                backgroundColor: patients.length === 0 ? 'grey' : '#00a500',
                                '&:hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.5)',
                                    backgroundColor: 'green',
                                },
                            }}
                            disabled={patients.length === 0}
                        >
                            <AddCircleIcon/>
                        </Fab>
                    )}
                </span>
            </Tooltip>
        </span>
    );
};

export default RoomActions;