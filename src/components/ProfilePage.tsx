import React, {useCallback, useContext, useEffect, useRef, useState} from 'react';
import {useParams} from 'react-router-dom';
import {Alert, CircularProgress, Typography} from '@mui/material';
import {useUser} from "../context/UseUser.tsx";
import DataContext from '../context/DataContext';
import {Patient} from '../model/Patient';
import {Medication} from '../model/Medication';
import {Room} from '../model/Room';
import MedicationCard from './MedicationCard';
import PatientCard from "./PatientCard.tsx";

const ProfilePage: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const {user} = useUser();
    const dataContext = useContext(DataContext);
    const [patient, setPatient] = useState<Patient | null>(null);
    const [room, setRoom] = useState<Room | null>(null);
    const [error, setError] = useState(false);
    const [medications, setMedications] = useState<Medication[]>([]);
    const pollingRef = useRef<number | null>(null);

    const fetchPatientAndMedications = async () => {
        if (dataContext && user) {
            let patient;
            if (user.role === 'nurse' || user.role === 'doctor') {
                if (id) {
                    patient = await dataContext.fetchPatientById(parseInt(id));
                    const room = await dataContext.fetchRoomByPatientId(parseInt(id));
                    setRoom(room)
                } else {
                    console.log('No id found');
                    setError(true);
                }
            } else {
                patient = await dataContext.fetchPatientByNameAndUsername(user.firstName, user.lastName, user.userName);
            }

            if (patient) {
                setPatient(patient);
                const patientMedications = await dataContext.fetchMedicationsByPatientId(patient.id);
                setMedications(patientMedications);
            }
        }
    };

    const memoizedFetchPatientAndMedications = useCallback(fetchPatientAndMedications, [dataContext, user]);

    useEffect(() => {
        if (dataContext) {
            const startPolling = () => {
                if (pollingRef.current === null) { // Only start polling if it hasn't started yet
                    pollingRef.current = window.setInterval(() => {
                        memoizedFetchPatientAndMedications();
                    }, 30000); // Poll every 30 seconds
                }
            };

            memoizedFetchPatientAndMedications();
            startPolling();

            return () => {
                if (pollingRef.current !== null) {
                    clearInterval(pollingRef.current);
                    pollingRef.current = null;
                }
            };
        }
    }, [dataContext, memoizedFetchPatientAndMedications]);

    const handleMedicationAdministered = async (medicationId: number) => {
        await dataContext.fetchUpdateMedicationAdministered(medicationId);
        memoizedFetchPatientAndMedications();
    };

    const handleRemoveMedication = async (medicationId: number) => {
        const isConfirmed = window.confirm("Are you sure you want to remove this medication?");
        if (isConfirmed) {
            await dataContext.fetchRemoveMedication(medicationId);
            memoizedFetchPatientAndMedications();
        }
    };

    const handleSavePatient = async (updatedPatient: Patient) => {
        await dataContext.fetchUpdatePatient(updatedPatient);
        setPatient(updatedPatient);
    };

    if (error) {
        return <Alert sx={{marginTop: '70px'}} severity="error">An error occurred no user found or no patient found. If
            you think this is not
            right contact administrators.</Alert>;
    }

    if (!patient) {
        return <CircularProgress color="info" size="6rem"/>;
    }

    return (
        <div style={{margin: '20px 0'}}>
            <Typography variant="h4">
                {user && (user.role === 'nurse' || user.role === 'doctor') ? room?.name : 'Medical Profile'}
            </Typography>
            <PatientCard patient={patient} onSave={handleSavePatient}/>
            <Typography variant="h5" style={{margin: '20px 0'}}>Medications</Typography>
            {medications.length > 0 ? (
                <div style={{display: 'flex', flexWrap: 'wrap', gap: '30px'}}>
                    {medications.map((med) => {
                        const needsAdministering = !med.laatstEffectiefToegediend || new Date(med.laatstEffectiefToegediend).toLocaleDateString() !== new Date().toLocaleDateString();
                        return (
                            <MedicationCard
                                key={med.id}
                                med={med}
                                needsAdministering={needsAdministering}
                                handleMedicationAdministered={handleMedicationAdministered}
                                handleRemoveMedication={handleRemoveMedication}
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