import React, {useState} from 'react';
import {Card, CardContent, CircularProgress, Typography} from '@mui/material';
import {useUser} from "../../hooks/UseUser.tsx";
import {Patient} from '../../model/Patient.ts';
import {usePatientForm} from '../utils/PatientFormHandlers.ts';
import PatientCard from '../cards/PatientCard.tsx';
import {usePatients} from "../../hooks/usePatients.ts";
import {setupPatientHandlers} from "../utils/PatientListHandlers.ts";
import {useNavigate} from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';


const PatientListPage: React.FC = () => {
    const {user} = useUser();
    const navigate = useNavigate();
    const [isAdding, setIsAdding] = useState(false);
    const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
    const {handleRemovePatient, handleAddPatient, handleUpdatePatient} = setupPatientHandlers();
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
        hulpNodig: false,
        opmerkingen: ""
    };

    const {
        editedPatient,
        handleEditClick,
        setEditedPatient
    } = usePatientForm(initialPatient);

    const {
        patients: patients,
        isLoading: isLoadingPatients,
        isError: isLoadError
    } = usePatients();

    if (isLoadingPatients) {
        return (
            <>
                <Typography variant="h6">Loading patients...</Typography>
                <CircularProgress color="info" size="6rem"/>
            </>
        );
    }

    if (isLoadError) {
        return <Typography variant="h6" color="error">Failed to load patients, do you have permission?</Typography>;
    }

    return (
        <div style={{margin: '20px'}}>
            {isAdding || editingPatient ? (
                <>
                    <Typography variant="h4" gutterBottom>{isAdding ? 'Add a patient' : 'Edit patient'}</Typography>
                    <PatientCard patient={editedPatient}
                                 onSave={(newPatient) => {
                                     if (isAdding) {
                                         handleAddPatient(newPatient);
                                         setIsAdding(false);
                                     } else if (editingPatient) {
                                         handleUpdatePatient(newPatient);
                                         setEditingPatient(null);
                                     }
                                     setEditedPatient(initialPatient);
                                 }}
                                 onCancel={() => {
                                     setIsAdding(false);
                                     setEditingPatient(null);
                                     setEditedPatient(initialPatient);
                                 }}
                                 isEditing={true}/>
                </>
            ) : (
                <>
                    <Typography variant="h4" gutterBottom>Patient List</Typography>
                    <Tooltip title="Add New Patient">
                        <Fab
                            color="primary"
                            aria-label="add"
                            onClick={() => {
                                setIsAdding(true);
                                handleEditClick();
                            }}
                            sx={{marginBottom: '20px'}}
                        >
                            <AddIcon/>
                        </Fab>
                    </Tooltip>
                    {patients?.map((patient) => (
                        <Card key={patient.id} sx={{marginBottom: '20px', position: 'relative'}}>
                            <CardContent>
                                <Typography variant="body1"><b>Name:</b> {patient.voornaam} {patient.naam}</Typography>
                                <Typography variant="body1"><b>Gender:</b> {patient.geslacht}</Typography>
                                <Typography variant="body1"><b>Preferred Food:</b> {patient.voorkeurVoeding}
                                </Typography>
                                <Typography variant="body1"><b>Reason for Admission:</b> {patient.redenVanOpname}
                                </Typography>
                                {user && (user.role === 'nurse' || user.role === 'doctor') && (
                                    <>
                                        <Tooltip title="Edit Patient">
                                            <Fab
                                                color="primary"
                                                aria-label="edit"
                                                sx={{position: 'absolute', top: '10px', right: '80px'}}
                                                onClick={() => {
                                                    setEditingPatient(patient);
                                                    handleEditClick(patient);
                                                }}
                                            >
                                                <EditIcon/>
                                            </Fab>
                                        </Tooltip>
                                        <Tooltip title="Remove Patient">
                                            <Fab
                                                color="error"
                                                aria-label="remove"
                                                sx={{position: 'absolute', top: '10px', right: '10px'}}
                                                onClick={async () => {
                                                    await handleRemovePatient(patient.id);
                                                    navigate('/patients');
                                                }}
                                            >
                                                <DeleteIcon/>
                                            </Fab>
                                        </Tooltip>
                                    </>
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