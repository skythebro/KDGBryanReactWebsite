import React, {useEffect, useState} from 'react';
import {Button, Card, CardContent, Tooltip, Typography, useTheme} from '@mui/material';
import {Room} from '../../model/Room.ts';
import {Patient} from "../../model/Patient.ts";
import {PatientMedication} from "../../model/PatientMedication.ts";
import {useUser} from "../../hooks/useUser.tsx";
import {useNavigate} from 'react-router-dom';
import {getSharedLogic} from '../utils/RoomLogicUtil.ts';
import AddPatientDialog from "../pages/department/AddPatientDialog.tsx";
import {handleAddPatientToRoom} from "../../handlers/PatientRoomHandlers.ts";
import {User} from "../../context/UserContext.ts";
import PatientIcon from "@mui/icons-material/Person";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import {getGenderIcons, getOccupancyIcon, getRoomTypeIcon} from '../utils/GetIcons.tsx';
import useLocalStorage from "../../hooks/useLocalStorage.ts";
import {SettingsModel} from "../../model/SettingsModel.ts";

interface MapRoomProps {
    room: Room;
    patient: Patient | null;
    patients?: Patient[];
    medications?: PatientMedication[];
    className?: string;
    handleConfirmAddPatient: (selectedPatientId: string, room: Room, setIsModalOpen: (isOpen: boolean) => void) => Promise<void>;
    handleRemovePatientFromRoom: (patient: Patient | null, room: Room) => Promise<void>;
    handleHelpStatusReset: (patient: Patient | null, user: User | null, isNurseOrDoctor: boolean) => void;

}

const MapRoomCard: React.FC<MapRoomProps> = ({
                                                 room: initialRoom,
                                                 patient: initialPatient,
                                                 patients = [],
                                                 medications = [],
                                                 className,
                                                 handleConfirmAddPatient,
                                                 handleRemovePatientFromRoom,
                                                 handleHelpStatusReset
                                             }) => {
    const {user} = useUser();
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

    const defaultSettings: SettingsModel = {
        warningColorClose: 'red',
        warningColorMid: 'orange',
        warningColorFar: 'green',
        medicationWarningThresholds: {
            close: 10,
            far: 60,
        },
        patientDataVisibility: {
            voornaamEnNaam: true,
            geboortedatum: false,
            geslacht: true,
            voorkeur_voeding: true,
            reden_van_opname: false,
        },
    };

    const [settings] = isNurseOrDoctor ? useLocalStorage<SettingsModel>('settings', defaultSettings) : [defaultSettings];

    const {handleViewProfile, borderColor} = getSharedLogic({
        user,
        patient,
        room,
        medications,
        patientNeedsHelp,
        navigate,
        settings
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
                        {room.name} {getRoomTypeIcon(room.type)} <br/>
                        <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            color: room.patientId ? 'orange' : 'green'
                        }}>
                            {getOccupancyIcon(!!room.patientId)} {room.patientId ? 'Occupied' : 'Free'}
                        </span>
                    </Typography> {isNurseOrDoctor && patient && (
                    <>
                        <Typography variant="body1"><PatientIcon/> {patient.voornaam} {patient.naam}</Typography>
                        <Typography
                            variant="body1">{getGenderIcons(patient.geslacht)} {patient.geslacht}</Typography>
                        <Typography variant="body1"><RestaurantIcon/> {patient.voorkeurVoeding}
                        </Typography> <Button variant="contained" color="primary" sx={{marginTop: '10px'}}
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
                                onClick={() => handleHelpStatusReset(patient, user, isNurseOrDoctor)}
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
                    await handleConfirmAddPatient(selectedPatientId, room, setIsModalOpen);
                }}
            />
        </div>
    );
};

export default MapRoomCard;