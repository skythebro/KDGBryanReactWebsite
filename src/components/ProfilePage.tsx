import React from 'react';
import {useParams} from 'react-router-dom';
import {Alert, CircularProgress, Typography} from '@mui/material';
import {useUser} from "../hooks/UseUser.tsx";
import MedicationCard from './MedicationCard';
import PatientCard from "./PatientCard.tsx";
import {usePatientById, usePatientByUsername} from "../hooks/usePatients.ts";
import {useRoomByPatientId} from "../hooks/useRooms.ts";
import {setupProfileHandlers} from "./utils/profilePageHandlers.ts";
import {useMedicationsByPatientId} from '../hooks/useMedications.ts';
import {Medication} from "../model/Medication";

const ProfilePage: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const userId = id ? parseInt(id) : 0;
    const {user} = useUser();
    const {handleMedicationAdministered, handleRemoveMedication, handleSavePatient} = setupProfileHandlers();

    let patient;
    let medications: Medication[] = [];
    let patientId;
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
            }
        }
    } else {
        if (!isPatientLoadingByUsername && !isPatientErrorByUsername && fetchedPatientByUsername && fetchedMedicationsByUsername) {
            patient = fetchedPatientByUsername;
            medications = fetchedMedicationsByUsername;
        }
    }

    if (!patient) {
        return <CircularProgress color="info" size="6rem"/>;
    }

    if (isPatientErrorById || isRoomError || isPatientErrorByUsername || isMedicationsError || isMedicationsErrorByUsername) {
        return <Alert sx={{marginTop: '70px'}} severity="error">An error occurred. If
            you think this is not
            right contact administrators.</Alert>;
    }

    if (isPatientLoadingByUsername || isPatientLoadingById || isRoomLoading || isMedicationsLoading || isMedicationsLoadingByUsername) {
        return (
            <>
                <Typography variant="h6">Loading patient...</Typography>
                <CircularProgress color="info" size="6rem"/>
            </>
        );
    }

    return (
        <div style={{margin: '20px 0'}}>
            <Typography variant="h4">
                {user && (user.role === 'nurse' || user.role === 'doctor') ? room?.name : 'Medical Profile'}
            </Typography>
            <PatientCard patient={patient} onSave={(updatedPatient) => handleSavePatient(updatedPatient)}/>
            <Typography variant="h5" style={{margin: '20px 0'}}>Medications</Typography>
            {medications?.length > 0 ? (
                <div style={{display: 'flex', flexWrap: 'wrap', gap: '30px'}}>
                    {medications?.map((med) => {
                        const needsAdministering = !med.laatstEffectiefToegediend || new Date(med.laatstEffectiefToegediend).toLocaleDateString() !== new Date().toLocaleDateString();
                        return (
                            <MedicationCard
                                key={med.id}
                                med={med}
                                needsAdministering={needsAdministering}
                                handleMedicationAdministered={(medicationId) => handleMedicationAdministered(medicationId)}
                                handleRemoveMedication={(medicationId) => handleRemoveMedication(medicationId)}
                            />
                        );
                    })}
                </div>
            ) : (
                <Typography variant="body1">No medication assigned</Typography>
            )}
        </div>
    );
};

export default ProfilePage;