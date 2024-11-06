import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useParams} from 'react-router-dom';
import {Alert, Divider, Fab, Skeleton, Tooltip, Typography, useTheme} from '@mui/material';
import {useUser} from "../../hooks/useUser";
import MedicationCard from '../cards/MedicationCard';
import PatientCard from "../cards/PatientCard";
import {usePatientById, usePatientByUsername} from "../../hooks/usePatients";
import {useRoomByPatientId} from "../../hooks/useRooms";
import {setupProfileHandlers} from "../../handlers/profilePageHandlers";
import {useMedicationsByPatientId} from '../../hooks/usePatientMedications';
import MedicationIcon from '@mui/icons-material/Medication';
import {PatientMedication} from '../../model/PatientMedication';
import {useMedications} from "../../hooks/useMedications";
import './profilePage.css';
import NotesCard from '../cards/NotesCard';
import {getRoomTypeIcon} from "../utils/GetIcons";
import AddMedicationCard from '../cards/AddMedicationCard';
import validateMedication from '../utils/validation/MedicationValidation';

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
    const [patientId, setPatientId] = useState<number>(0);
    const newMedicationRef = useRef<PatientMedication>({
        id: 0,
        patientId: 0,
        type: '',
        hoeveelheid: 0,
        dagelijksTijdstipVanToediening: '10:00',
        reden: '',
        laatstEffectiefToegediend: ''
    });
    const [, setNewMedicationState] = useState<PatientMedication>(newMedicationRef.current);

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

    useEffect(() => {
        if (!isPatientLoadingByUsername && !isPatientLoadingById && !isRoomLoading && !isMedicationsLoading) {
            if (user?.role === 'nurse' || user?.role === 'doctor') {
                setPatientId(userId);
            } else if (fetchedPatientByUsername) {
                setPatientId(fetchedPatientByUsername.id);
            } else {
                setPatientId(0);
            }
        }
    }, [isPatientLoadingByUsername, isPatientLoadingById, isRoomLoading, isMedicationsLoading, userId, user, fetchedPatientByUsername]);

    useEffect(() => {
        newMedicationRef.current.patientId = patientId;
        setNewMedicationState({...newMedicationRef.current});
    }, [patientId]);

    const handleAddClick = useCallback(() => {
        setIsAdding(true);
    }, []);

    const handleSaveNewMedication = useCallback(() => {
        if (validateMedication(newMedicationRef.current, setErrors)) {
            handleAddMedication(newMedicationRef.current);
            setIsAdding(false);
            newMedicationRef.current = {
                id: 0,
                patientId: patientId,
                type: '',
                hoeveelheid: 0,
                dagelijksTijdstipVanToediening: '10:00',
                reden: '',
                laatstEffectiefToegediend: ''
            };
            setNewMedicationState({...newMedicationRef.current});
        }
    }, [handleAddMedication, patientId]);

    const handleCancelAdd = useCallback(() => {
        setIsAdding(false);
        newMedicationRef.current = {
            id: 0,
            patientId: patientId,
            type: '',
            hoeveelheid: 0,
            dagelijksTijdstipVanToediening: '10:00',
            reden: '',
            laatstEffectiefToegediend: ''
        };
        setNewMedicationState({...newMedicationRef.current});
    }, [patientId]);

    const handleNewMedicationChange = useCallback((field: keyof PatientMedication, value: any) => {
        newMedicationRef.current = {
            ...newMedicationRef.current,
            [field]: value
        };
        setNewMedicationState({...newMedicationRef.current});
    }, []);

    if (isPatientErrorById || isRoomError || isPatientErrorByUsername || isMedicationsError) {
        return <Alert className="alert" severity="error">An error occurred. If you think this is not right contact
            administrators.</Alert>;
    }

    return (
        <div style={{display: 'flex', justifyContent: 'center'}}>
            <div className="page-container" style={{padding: '20px 40px'}}>
                <div className={"page-title"}>
                    <Typography style={{paddingLeft: '48px', display: 'flex', alignItems: 'center', fontSize: '2.5rem'}}
                                className="page-title" variant="h2">
                        {isPatientLoadingByUsername || isPatientLoadingById || isRoomLoading || isMedicationsLoading ? (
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
                </div>
                <div className="content-container" style={{padding: '10px 40px'}}>
                    <div className="left-section" style={{marginBottom: '40px'}}>
                        {!fetchedPatientById || isPatientLoadingByUsername || isPatientLoadingById || isRoomLoading || isMedicationsLoading ? (
                            <>
                                <Skeleton variant="rectangular" width="20.7vw" height={400} className="patient-card"/>
                                <Skeleton variant="rectangular" width="20.7vw" height={380} className="notes-card"/>
                            </>
                        ) : (
                            <>
                                <PatientCard patient={fetchedPatientById}
                                             onSave={(updatedPatient) => handleSavePatient(updatedPatient)}/>
                                <NotesCard patientId={fetchedPatientById.id}/>
                            </>
                        )}
                    </div>
                    <div className="medications-section" style={{marginBottom: '20px'}}>
                        {isPatientLoadingByUsername || isPatientLoadingById || isRoomLoading || isMedicationsLoading ? (
                            <Skeleton variant="rectangular" width="27vw" height={670} className="medications-list"/>
                        ) : (
                            <>
                                {isAdding && (
                                    <AddMedicationCard
                                        newMedication={newMedicationRef.current}
                                        listMedications={listMedications}
                                        errors={errors}
                                        handleNewMedicationChange={handleNewMedicationChange}
                                        handleSaveNewMedication={handleSaveNewMedication}
                                        handleCancelAdd={handleCancelAdd}
                                    />
                                )}
                                {(fetchedMedications?.length ?? 0) > 0 ? (
                                    <div style={{backgroundColor: theme.palette.primary.main}}
                                         className="medications-list">
                                        <div className="medications-header">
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
                                        {fetchedMedications?.map((med) => {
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