import React, {useState} from 'react';
import {useParams} from 'react-router-dom';
import {
    Alert,
    CircularProgress,
    Fab,
    FormControl,
    MenuItem,
    Select,
    TextField,
    Tooltip,
    Typography
} from '@mui/material';
import {useUser} from "../../hooks/UseUser.tsx";
import MedicationCard from '../cards/MedicationCard.tsx';
import PatientCard from "../cards/PatientCard.tsx";
import {usePatientById, usePatientByUsername} from "../../hooks/usePatients.ts";
import {useRoomByPatientId} from "../../hooks/useRooms.ts";
import {setupProfileHandlers} from "../utils/profilePageHandlers.ts";
import {useMedicationsByPatientId} from '../../hooks/usePatientMedications.ts';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import {PatientMedication} from '../../model/PatientMedication.ts';
import {useMedications} from "../../hooks/useMedications.ts";


const ProfilePage: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const userId = id ? parseInt(id) : 0;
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

    const {listMedications} = useMedications();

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
            }
        }
    } else {
        if (!isPatientLoadingByUsername && !isPatientErrorByUsername && fetchedPatientByUsername && fetchedMedicationsByUsername) {
            patient = fetchedPatientByUsername;
            medications = fetchedMedicationsByUsername;
        }
    }

    const handleAddClick = () => {
        setIsAdding(true);
    };

    const validateMedication = (medication: PatientMedication): boolean => {
        const newErrors: { [key: string]: string } = {};

        if (!medication.type.trim()) {
            newErrors.type = 'Type is required';
        }
        if (isNaN(medication.hoeveelheid) || medication.hoeveelheid <= 0) {
            newErrors.hoeveelheid = 'Hoeveelheid must be a positive number';
        }
        if (!medication.dagelijksTijdstipVanToediening.trim()) {
            newErrors.dagelijksTijdstipVanToediening = 'Daily Time of Administration is required';
        }
        if (medication.reden && !medication.reden.trim()) {
            newErrors.reden = 'Reason is required';
        }
        if (medication.laatstEffectiefToegediend && isNaN(Date.parse(medication.laatstEffectiefToegediend))) {
            newErrors.laatstEffectiefToegediend = 'Invalid date for Last Effectively Administered';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSaveNewMedication = () => {
        if (validateMedication(newMedication)) {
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
            <div style={{display: 'flex', alignItems: 'center'}}>
                <Typography variant="h5" style={{margin: '20px 0'}}>Medications</Typography>
                <Tooltip title="Add Medication">
                    <Fab
                        color="primary"
                        aria-label="add"
                        onClick={handleAddClick}
                        sx={{marginLeft: '10px'}}
                    >
                        <AddIcon/>
                    </Fab>
                </Tooltip>
            </div>
            {isAdding && (
                <div style={{margin: '20px 0'}}>
                    <FormControl fullWidth margin="normal">
                        <>PatientMedication</>
                        <Select
                            required
                            value={newMedication.type}
                            onChange={(e) => handleNewMedicationChange('type', e.target.value as string)}
                            variant={"outlined"}>
                            {listMedications?.map((medication) => (
                                <MenuItem key={medication.id} value={medication.type}>
                                    {medication.type}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <TextField
                        error={!!errors.hoeveelheid}
                        required={true}
                        type={'number'}
                        aria-valuemin={0}
                        aria-valuemax={1000}
                        label="Hoeveelheid (mg)"
                        value={newMedication.hoeveelheid}
                        onChange={(e) => handleNewMedicationChange('hoeveelheid', Number(e.target.value))}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        error={!!errors.dagelijksTijdstipVanToediening}
                        required={true}
                        label="Daily Time of Administration"
                        type="time"
                        value={newMedication.dagelijksTijdstipVanToediening}
                        onChange={(e) => handleNewMedicationChange('dagelijksTijdstipVanToediening', e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        error={!!errors.reden}
                        label="Reason for admission"
                        value={newMedication.reden}
                        onChange={(e) => handleNewMedicationChange('reden', e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        error={!!errors.laatstEffectiefToegediend}
                        label="Last Effectively Administered"
                        type="datetime-local"
                        value={newMedication.laatstEffectiefToegediend ? new Date(newMedication.laatstEffectiefToegediend).toISOString().slice(0, -1) : ''}
                        onChange={(e) => handleNewMedicationChange('laatstEffectiefToegediend', new Date(e.target.value).toISOString())}
                        fullWidth
                        margin="normal"
                        slotProps={{
                            inputLabel: {shrink: true}
                        }}
                    />
                    <Tooltip title="Save">
                        <Fab
                            color="primary"
                            aria-label="save"
                            onClick={handleSaveNewMedication}
                            sx={{marginTop: '20px'}}
                        >
                            <SaveIcon/>
                        </Fab>
                    </Tooltip>
                    <Tooltip title="Cancel">
                        <Fab
                            color="primary"
                            aria-label="cancel"
                            onClick={handleCancelAdd}
                            sx={{marginTop: '20px', marginLeft: '10px'}}
                        >
                            <CancelIcon/>
                        </Fab>
                    </Tooltip>
                </div>
            )}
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
                                handleUpdateMedication={(updatedMedication) => handleUpdateMedication(updatedMedication)}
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