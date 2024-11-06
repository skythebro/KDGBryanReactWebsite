import React, {useState} from 'react';
import {Card, CardContent, Skeleton, Typography} from '@mui/material';
import {useUser} from "../../hooks/useUser.tsx";
import {Patient} from '../../model/Patient.ts';
import {usePatientForm} from '../../handlers/PatientFormHandlers.ts';
import PatientCard from '../cards/PatientCard.tsx';
import {usePatients} from "../../hooks/usePatients.ts";
import {useNavigate} from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import './PatientListPage.css';
import {setupPatientHandlers} from "../../handlers/PatientListHandlers.ts";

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
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '90vh'}}>
                <div className="list-page-container" style={{marginTop: '20px'}}>
                    <div>
                        <Skeleton style={{paddingBottom: '20px'}} width="15%" height={52}/>
                        <Skeleton variant="circular" className="add-patient-button" width={48} height={48}/>
                    </div>
                    <div>
                        {[...Array(5)].map((_, index) => (
                            <Skeleton key={index} variant="rectangular" className="patient-card"
                                      style={{paddingBottom: '20px'}}
                                      width={1200} height={152}/>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (isLoadError) {
        return <Typography variant="h6" color="error">Failed to load patients, do you have permission?</Typography>;
    }

    return (
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '110vh'}}>
            <div className="list-page-container">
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
                                size="medium"
                                color="primary"
                                aria-label="add"
                                onClick={() => {
                                    setIsAdding(true);
                                    handleEditClick();
                                }}
                                className="add-patient-button"
                            >
                                <AddIcon/>
                            </Fab>
                        </Tooltip>
                        {patients?.map((patient) => (
                            <Card key={patient.id} className="patient-card">
                                <CardContent>
                                    <Typography variant="body1"><b>Name:</b> {patient.voornaam} {patient.naam}
                                    </Typography>
                                    <Typography variant="body1"><b>Gender:</b> {patient.geslacht}</Typography>
                                    <Typography variant="body1"><b>Preferred Food:</b> {patient.voorkeurVoeding}
                                    </Typography>
                                    <Typography variant="body1"><b>Reason for Admission:</b> {patient.redenVanOpname}
                                    </Typography>
                                    {user && (user.role === 'nurse' || user.role === 'doctor') && (
                                        <>
                                            <Tooltip title="Edit Patient">
                                                <Fab
                                                    size="medium"
                                                    color="primary"
                                                    aria-label="edit"
                                                    className="edit-button"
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
                                                    size="medium"
                                                    color="error"
                                                    aria-label="remove"
                                                    className="remove-button"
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
        </div>
    );
};

export default PatientListPage;