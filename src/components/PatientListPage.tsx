import React, {useEffect, useState} from 'react';
import {Button, Card, CardContent, Typography} from '@mui/material';
import {useUser} from "../context/UseUser.tsx";
import DataContext from '../context/DataContext.tsx';
import {Patient} from '../model/Patient.ts';
import {usePatientForm} from './utils/PatientFormUtils';
import PatientCard from './PatientCard';

const PatientListPage: React.FC = () => {
    const {user} = useUser();
    const dataContext = React.useContext(DataContext);
    const [patients, setPatients] = useState<Patient[]>([]);
    const [error, setError] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    const initialPatient: Patient = {
        id: 0,
        voornaam: '',
        naam: '',
        gebruikersnaam: '',
        email: '',
        telefoonnummer: '',
        adres: '',
        rijksregisternummer: '',
        geboortedatum: '',
        geslacht: 'male',
        voorkeurVoeding: 'standaard',
        redenVanOpname: '',
        hulpNodig: false
    };

    const {
        editedPatient,
        handleEditClick,
    } = usePatientForm(initialPatient);

    useEffect(() => {
        const fetchPatients = async () => {
            if (dataContext && user) {
                if (user?.role === 'nurse' || user?.role === 'doctor') {
                    try {
                        const patients = await dataContext.fetchPatients();
                        setPatients(patients);
                    } catch (error) {
                        console.error(error);
                        setError(true);
                    }
                } else {
                    setError(true);
                }
            }
        };

        fetchPatients();
    }, [dataContext, user]);

    const handleRemovePatient = async (patientId: number) => {
        const isConfirmed = window.confirm("Are you sure you want to remove this patient?");
        if (isConfirmed) {
            await dataContext.fetchRemovePatient(patientId);
            setPatients(patients.filter(patient => patient.id !== patientId));
        }
    };

    const handleAddPatient = async (newPatient: Patient) => {
        await dataContext.fetchAddPatient(newPatient);
        setPatients([...patients, newPatient]);
        setIsAdding(false);
    };

    if (error) {
        return <Typography variant="h6" color="error">Failed to load patients, do you have permission?</Typography>;
    }

    return (
        <div style={{margin: '20px'}}>
            {isAdding ? (
                <>
                    <Typography variant="h4" gutterBottom>Add a patient</Typography>
                    <PatientCard patient={editedPatient} onSave={handleAddPatient} isEditing={true}/>
                </>
            ) : (
                <>
                    <Typography variant="h4" gutterBottom>Patient List</Typography>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => {
                            setIsAdding(true);
                            handleEditClick();
                        }}
                        sx={{marginBottom: '20px'}}
                    >
                        Add New Patient
                    </Button>
                    {patients.map((patient) => (
                        <Card key={patient.id} sx={{marginBottom: '20px', position: 'relative'}}>
                            <CardContent>
                                <Typography variant="body1"><b>Name:</b> {patient.voornaam} {patient.naam}</Typography>
                                <Typography variant="body1"><b>Gender:</b> {patient.geslacht}</Typography>
                                <Typography variant="body1"><b>Preferred Food:</b> {patient.voorkeurVoeding}
                                </Typography>
                                <Typography variant="body1"><b>Reason for Admission:</b> {patient.redenVanOpname}
                                </Typography>
                                {user && (user.role === 'nurse' || user.role === 'doctor') && (
                                    <Button
                                        variant="contained"
                                        color="error"
                                        sx={{position: 'absolute', top: '10px', right: '10px'}}
                                        onClick={() => handleRemovePatient(patient.id)}
                                    >
                                        Remove Patient
                                    </Button>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </>
            )}
        </div>
    );
};

export default PatientListPage;