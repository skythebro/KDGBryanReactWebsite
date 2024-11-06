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
import {getGenderIcons, getRoomTypeIcon} from '../utils/GetIcons.tsx';
import useLocalStorage from "../../hooks/useLocalStorage.ts";
import {SettingsModel} from "../../model/SettingsModel.ts";
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import EventIcon from '@mui/icons-material/Event';
import RoomActions from '../utils/RoomActions.tsx';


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
            backgroundColor: theme.palette.background.paper,
            border: '5px solid ' + borderColor,
            padding: '30px 30px 25px 30px',
            borderRadius: '10px',
            position: 'absolute',
            left: `${initialRoom.coordinates.x}px`,
            top: `${initialRoom.coordinates.y}px`,
            width: `${initialRoom.coordinates.width}px`,
            height: `${initialRoom.coordinates.height}px`,
        }}>
            <Card sx={{
                backgroundColor: theme.palette.background.paper,
                position: 'relative',
                height: '100%',
                boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)'
            }} className={className}>
                <CardContent>
                    <Typography variant="h5">
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                            <span style={{display: 'flex', alignItems: 'center'}}>
                                <Tooltip title={room.type}>
                                    <span style={{
                                        marginBottom: '4px',
                                        display: 'inline-flex',
                                        verticalAlign: 'middle',
                                        color: 'orange'
                                    }}>
                                        {getRoomTypeIcon(room.type)}
                                    </span>
                                </Tooltip>
                                {room.name}
                                <Tooltip
                                    title={room.patientId ? "Room is occupied" : "Room is unoccupied"}>
                                    <div style={{
                                        width: '10px',
                                        height: '10px',
                                        borderRadius: '50%',
                                        backgroundColor: room.patientId ? 'red' : 'green',
                                        marginLeft: '8px',
                                        marginRight: '8px'
                                    }}></div>
                                </Tooltip>
                            </span>
                            <span>
                            <RoomActions
                                isNurseOrDoctor={isNurseOrDoctor}
                                patient={patient}
                                patients={patients}
                                room={room}
                                handleRemovePatientFromRoom={handleRemovePatientFromRoom}
                                handleAddPatientToRoom={handleAddPatientToRoom}
                                setIsModalOpen={setIsModalOpen}
                            />
                        </span>
                        </div>
                    </Typography>
                    {isNurseOrDoctor && patient && (
                        <>
                            {settings.patientDataVisibility.voornaamEnNaam && (
                                <Typography variant="body1">
                                    <span style={{display: 'inline-flex', alignItems: 'center'}}>
                                        <PatientIcon style={{fontSize: 30}}/> {patient.voornaam} {patient.naam}
                                    </span>
                                </Typography>
                            )}
                            {settings.patientDataVisibility.geboortedatum && (
                                <Typography variant="body1">
                                    <span style={{display: 'inline-flex', alignItems: 'center'}}>
                                        <EventIcon
                                            style={{fontSize: 30}}/> {new Date(patient.geboortedatum).toLocaleDateString()}
                                    </span>
                                </Typography>
                            )}
                            {settings.patientDataVisibility.geslacht && (
                                <Typography variant="body1">
                                    <span style={{display: 'inline-flex', alignItems: 'center'}}>
                                        {getGenderIcons(patient.geslacht)} {patient.geslacht.charAt(0).toUpperCase() + patient.geslacht.slice(1)}
                                    </span>
                                </Typography>
                            )}
                            {settings.patientDataVisibility.voorkeur_voeding && (
                                <Typography variant="body1">
                                    <span style={{display: 'inline-flex', alignItems: 'center'}}>
                                        <RestaurantIcon
                                            style={{fontSize: 30}}/> {patient.voorkeurVoeding.charAt(0).toUpperCase() + patient.voorkeurVoeding.slice(1)}
                                    </span>
                                </Typography>
                            )}
                            {settings.patientDataVisibility.reden_van_opname && (
                                <Typography variant="body1">
                                    <span style={{display: 'inline-flex', alignItems: 'center'}}>
                                        <LocalHospitalIcon style={{fontSize: 30}}/> {patient.redenVanOpname}
                                    </span>
                                </Typography>
                            )}
                            <Button
                                variant="contained"
                                color="primary"
                                sx={{
                                    marginTop: '10px',
                                    transition: 'transform 0.3s, box-shadow 0.3s',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.7)',
                                    },
                                }}
                                onClick={handleViewProfile}
                            >
                                View room
                            </Button>
                        </>
                    )}
                </CardContent>
            </Card>
            {(patient?.hulpNodig || false) && isNurseOrDoctor && (
                <div style={{display: 'flex', justifyContent: 'center', marginTop: '10px'}}>
                    <Tooltip title="Click to mark help request as resolved">
                        <Button
                            className="pulsate map-room-help-button"
                            sx={{
                                border: '2px solid black',
                                padding: '10px',
                            }}
                            variant="contained" color="error"
                            onClick={() => handleHelpStatusReset(patient, user, isNurseOrDoctor)}
                        >
                            <Typography variant="body2">Patient needs help!</Typography>
                        </Button>
                    </Tooltip>
                </div>
            )}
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