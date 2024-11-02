import React, {useCallback, useContext, useEffect, useRef, useState} from 'react';
import {Card, CardContent, CircularProgress, Typography} from '@mui/material';
import UserContext from '../context/UserContext';
import DataContext from '../context/DataContext';
import {Patient} from '../model/Patient';
import {Medication} from '../model/Medication';

const ProfilePage: React.FC = () => {
    const userContext = useContext(UserContext);
    const dataContext = useContext(DataContext);
    const [patient, setPatient] = useState<Patient | null>(null);
    const [medications, setMedications] = useState<Medication[]>([]);
    const pollingRef = useRef<number | null>(null);

    const fetchPatientAndMedications = async () => {
        if (dataContext && userContext && userContext.user) {
            const patient = await dataContext.fetchPatientByNameAndUsername(userContext.user.firstName, userContext.user.lastName, userContext.user.userName);
            if (patient) {
                setPatient(patient[0]);
                const patientMedications = await dataContext.fetchMedicationsByPatientId(patient[0].id);
                setMedications(patientMedications);
            }
        }
    };
    const memoizedFetchPatientAndMedications = useCallback(fetchPatientAndMedications, [dataContext, userContext]);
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
    }, [dataContext, memoizedFetchPatientAndMedications, userContext]);

    if (!patient) {
        return <CircularProgress color="secondary" size="6rem"/>;
    }

    return (
        <div>
            <Typography variant="h4">Profile</Typography>
            <Card>
                <CardContent>
                    <Typography variant="body1">Name: {patient.voornaam} {patient.naam}</Typography>
                    <Typography variant="body1">Username: {patient.gebruikersnaam}</Typography>
                    <Typography variant="body1">Email: {patient.email}</Typography>
                    <Typography variant="body1">Number: {patient.telefoonnummer}</Typography>
                    <Typography variant="body1">Adress: {patient.adres}</Typography>
                    <Typography variant="body1">
                        National registration number: {patient.rijksregisternummer}</Typography>
                    <Typography
                        variant="body1">Date of
                        brith: {new Date(patient.geboortedatum).toLocaleDateString()}</Typography>
                    <Typography variant="body1">Gender: {patient.geslacht}</Typography>
                    <Typography variant="body1">Preferred Food: {patient.voorkeurVoeding}</Typography>
                    <Typography variant="body1">Reason for Admission: {patient.redenVanOpname}</Typography>
                </CardContent>
            </Card>
            <Typography variant="h5" style={{marginTop: '20px'}}>Medications</Typography>
            {medications.length > 0 ? (
                medications.map((med) => (
                    <Card key={med.id} style={{marginTop: '10px'}}>
                        <CardContent>
                            <Typography variant="body1">Medication type: {med.type}, {med.hoeveelheid}mg</Typography>
                            <Typography variant="body1">Daily Time of
                                Administration: {med.dagelijksTijdstipVanToediening}</Typography>
                            <Typography variant="body1">Reason for admission : {med.reden}</Typography>
                            {med.laatstEffectiefToegediend && (
                                <Typography variant="body1">Last Effectively
                                    Administered: {new Date(med.laatstEffectiefToegediend).toLocaleString()}</Typography>
                            )}
                        </CardContent>
                    </Card>
                ))
            ) : (
                <Typography variant="body1">No medication assigned</Typography>
            )}
        </div>
    );
};

export default ProfilePage;