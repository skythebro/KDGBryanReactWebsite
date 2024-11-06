import React, {useState} from 'react';
import {useParams} from 'react-router-dom';
import {Alert, Divider, Fab, Skeleton, Tooltip, Typography, useTheme} from '@mui/material';
import {useUser} from "../../hooks/useUser.tsx";
import MedicationCard from '../cards/MedicationCard.tsx';
import PatientCard from "../cards/PatientCard.tsx";
import {usePatientById, usePatientByUsername} from "../../hooks/usePatients.ts";
import {useRoomByPatientId} from "../../hooks/useRooms.ts";
import {setupProfileHandlers} from "../../handlers/profilePageHandlers.ts";
import {useMedicationsByPatientId} from '../../hooks/usePatientMedications.ts';
import MedicationIcon from '@mui/icons-material/Medication';
import {PatientMedication} from '../../model/PatientMedication.ts';
import {useMedications} from "../../hooks/useMedications.ts";
import './profilePage.css';
import NotesCard from '../cards/NotesCard.tsx';
import {getRoomTypeIcon} from "../utils/GetIcons.tsx";
import AddMedicationCard from '../cards/AddMedicationCard.tsx';
import validateMedication from '../utils/validation/MedicationValidation.ts';

const ProfilePage: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const userId = id ? parseInt(id) : 0;
    const theme = useTheme();
    const {user} = useUser();
    const {
        handleMedicationAdministered,
        handleRemoveMedication,
        handleSavePatient,
        handleAddMedication,
        handleUpdateMedication
    } = setupProfileHandlers(userId);
    const [isAdding, setIsAdding] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    let patient;
    let medications: PatientMedication[] = [];
    let patientId;

    const {listMedications = []} = useMedications();

    const {
        patient: fetchedPatientById,
        isLoading: isPatientLoadingById,
        isError: isPatientErrorById
    } = usePatientById(userId);

    const {
        room: room,
        isLoading: isRoomLoading,
        isError: isRoomError
    } = useRoomByPatientId(userId);

    const {
        patient: fetchedPatientByUsername,
        isLoading: isPatientLoadingByUsername,
        isError: isPatientErrorByUsername
    } = usePatientByUsername(user?.userName);

    const {
        medications: fetchedMedications,
        isLoading: isMedicationsLoading,
        isError: isMedicationsError
    } = useMedicationsByPatientId(userId);

    if (!fetchedPatientByUsername) {
        patientId = userId;
    } else {
        patientId = fetchedPatientByUsername.id;
    }

    const initialMedication: PatientMedication = {
        id: 0,
        patientId: patientId,
        type: '',
        hoeveelheid: 0,
        dagelijksTijdstipVanToediening: '10:00',
        reden: '',
        laatstEffectiefToegediend: ''
    };

    const [newMedication, setNewMedication] = useState<PatientMedication>(initialMedication);

    const {
        medications: fetchedMedicationsByUsername,
        isLoading: isMedicationsLoadingByUsername,
        isError: isMedicationsErrorByUsername
    } = useMedicationsByPatientId(patientId);

    if (user?.role === 'nurse' || user?.role === 'doctor') {
        if (userId) {
            if (!isPatientLoadingById && !isPatientErrorById && fetchedPatientById && fetchedMedications) {
                patient = fetchedPatientById;
                medications = fetchedMedications;
                if (room) {
                    document.title = room.name + ' with ' + patient?.voornaam + ' ' + patient?.naam;
                }
            }
        }
    } else {
        if (!isPatientLoadingByUsername && !isPatientErrorByUsername && fetchedPatientByUsername && fetchedMedicationsByUsername) {
            patient = fetchedPatientByUsername;
            medications = fetchedMedicationsByUsername;
            document.title = 'Your profile';
        }
    }

    const handleAddClick = () => {
        setIsAdding(true);
    };

    const handleSaveNewMedication = () => {
        if (validateMedication(newMedication, setErrors)) {
            handleAddMedication(newMedication);
            setIsAdding(false);
            setNewMedication(initialMedication);
        }
    };

    const handleCancelAdd = () => {
        setIsAdding(false);
        setNewMedication(initialMedication);
    };

    const handleNewMedicationChange = (field: keyof PatientMedication, value: any) => {
        setNewMedication(prevState => ({
            ...prevState,
            [field]: value
        }));
    };

    if (isPatientErrorById || isRoomError || isPatientErrorByUsername || isMedicationsError || isMedicationsErrorByUsername) {
        return <Alert className="alert" severity="error">An error occurred. If you think this is not right contact
            administrators.</Alert>;
    }

    return (
        <div style={{display: 'flex', justifyContent: 'center'}}>
            <div className="page-container" style={{padding: '20px 40px'}}>
                <Typography style={{paddingLeft: '48px', display: 'flex', alignItems: 'center', fontSize: '2.5rem'}}
                            className="page-title" variant="h2">
                    {isPatientLoadingByUsername || isPatientLoadingById || isRoomLoading || isMedicationsLoading || isMedicationsLoadingByUsername ? (
                        <Skeleton width="30%"/>
                    ) : (
                        user && (user.role === 'nurse' || user.role === 'doctor') ? (
                            <>
                                {room?.name}
                                <Tooltip title={room?.type ?? 'Unknown'}>
                                <span
                                    style={{color: 'orange', display: 'flex', alignItems: 'center', fontSize: '2rem'}}>
                                    {getRoomTypeIcon(room?.type ?? '')}
                                </span>
                                </Tooltip>
                            </>
                        ) : 'Medical Profile'
                    )}
                </Typography>
                <div className="content-container" style={{padding: '10px 40px'}}>
                    <div className="left-section" style={{marginBottom: '40px'}}>
                        {!patient || isPatientLoadingByUsername || isPatientLoadingById || isRoomLoading || isMedicationsLoading || isMedicationsLoadingByUsername ? (
                            <>
                                <Skeleton variant="rectangular" width="20.7vw" height={400} className="patient-card"/>
                                <Skeleton variant="rectangular" width="20.7vw" height={380} className="notes-card"/>
                            </>
                        ) : (
                            <>
                                <PatientCard patient={patient}
                                             onSave={(updatedPatient) => handleSavePatient(updatedPatient)}/>
                                <NotesCard patientId={patient.id}/>
                            </>
                        )}
                    </div>
                    <div className="medications-section" style={{marginBottom: '20px'}}>
                        {isPatientLoadingByUsername || isPatientLoadingById || isRoomLoading || isMedicationsLoading || isMedicationsLoadingByUsername ? (
                            <Skeleton variant="rectangular" width="27vw" height={670} className="medications-list"/>
                        ) : (
                            <>
                                {isAdding && (
                                    <AddMedicationCard
                                        newMedication={newMedication}
                                        listMedications={listMedications}
                                        errors={errors}
                                        handleNewMedicationChange={handleNewMedicationChange}
                                        handleSaveNewMedication={handleSaveNewMedication}
                                        handleCancelAdd={handleCancelAdd}
                                    />
                                )}
                                {medications?.length > 0 ? (
                                    <div style={{backgroundColor: theme.palette.primary.main}}
                                         className="medications-list">
                                        <div
                                            className="medications-header">
                                            <Typography variant="h3" className="section-title"
                                                        style={{fontSize: '2rem'}}>Medications</Typography>
                                            {user && (user.role === 'doctor') && (
                                                <Tooltip title="Add Medication">
                                                    <Fab size="small" color="primary" aria-label="add"
                                                         onClick={handleAddClick}
                                                         className="add-medication-button">
                                                        <MedicationIcon/>
                                                    </Fab>
                                                </Tooltip>
                                            )}
                                        </div>
                                        <Divider style={{marginBottom: '20px'}}/>
                                        {medications?.map((med) => {
                                            const needsAdministering = !med.laatstEffectiefToegediend || new Date(med.laatstEffectiefToegediend).toLocaleDateString() !== new Date().toLocaleDateString();
                                            return (
                                                <div className="medication-card" key={med.id}>
                                                    <MedicationCard
                                                        med={med}
                                                        needsAdministering={needsAdministering}
                                                        handleMedicationAdministered={(medicationId) => handleMedicationAdministered(medicationId)}
                                                        handleRemoveMedication={(medicationId) => handleRemoveMedication(medicationId)}
                                                        handleUpdateMedication={(updatedMedication) => handleUpdateMedication(updatedMedication)}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <Typography variant="h4" style={{fontSize: '1.75rem'}}>No medication
                                        assigned</Typography>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;