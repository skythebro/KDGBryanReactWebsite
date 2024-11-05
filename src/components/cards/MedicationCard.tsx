import React, {useState} from 'react';
import {
    Button,
    Card,
    CardContent,
    Fab,
    FormControl,
    MenuItem,
    Select,
    Skeleton,
    TextField,
    Tooltip,
    Typography
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import {PatientMedication} from '../../model/PatientMedication.ts';
import {useUser} from "../../hooks/UseUser.tsx";
import {useMedications} from "../../hooks/useMedications.ts";

interface MedicationCardProps {
    med: PatientMedication;
    needsAdministering: boolean;
    handleMedicationAdministered: (medicationId: number) => void;
    handleRemoveMedication: (medicationId: number) => void;
    handleUpdateMedication: (medication: PatientMedication) => void;
}

const MedicationCard: React.FC<MedicationCardProps> = ({
                                                           med,
                                                           needsAdministering,
                                                           handleMedicationAdministered,
                                                           handleRemoveMedication,
                                                           handleUpdateMedication
                                                       }) => {
    const {user} = useUser();
    const [type, setType] = useState(med.type);
    const [hoeveelheid, setHoeveelheid] = useState(med.hoeveelheid);
    const [dagelijksTijdstipVanToediening, setDagelijksTijdstipVanToediening] = useState(med.dagelijksTijdstipVanToediening);
    const [reden, setReden] = useState(med.reden);
    const [isEditMode, setIsEditMode] = useState(false);
    const {listMedications, isLoading, isError} = useMedications();


    const handleSave = () => {
        handleUpdateMedication({
            ...med,
            type,
            hoeveelheid,
            dagelijksTijdstipVanToediening,
            reden
        });
        setIsEditMode(false);
    };

    if (isLoading) {
        return (
            <Card sx={{maxWidth: '500px', position: 'relative'}}>
                <Skeleton variant="rectangular" width="100%" height={200}/>
            </Card>
        );
    }

    if (isError) {
        return <div>Error</div>;
    }

    if (user) {
        return (
            <Card key={med.id} sx={{maxWidth: '500px', position: 'relative'}}>
                <CardContent sx={{padding: '16px 97px 0 16px'}}>
                    {isEditMode && user.role === 'doctor' ? (
                        <>
                            <FormControl fullWidth margin="normal">
                                <>PatientMedication</>
                                <Select
                                    required
                                    value={type}
                                    onChange={(e) => setType(e.target.value as string)}
                                    variant={"outlined"}>
                                    {listMedications?.map((medication) => (
                                        <MenuItem key={medication.id} value={medication.type}>
                                            {medication.type}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                            <TextField
                                required={true}
                                label="Hoeveelheid (mg)"
                                value={hoeveelheid}
                                onChange={(e) => setHoeveelheid(Number(e.target.value))} fullWidth
                                margin="normal"
                            />
                            <TextField
                                required={true}
                                label="Daily Time of Administration"
                                type="time"
                                value={dagelijksTijdstipVanToediening}
                                onChange={(e) => setDagelijksTijdstipVanToediening(e.target.value)}
                                fullWidth
                                margin="normal"
                            />
                            <TextField
                                label="Reason for admission"
                                value={reden}
                                onChange={(e) => setReden(e.target.value)}
                                fullWidth
                                margin="normal"
                            />
                            <TextField
                                label="Last Effectively Administered"
                                type="datetime-local"
                                value={med.laatstEffectiefToegediend ? new Date(med.laatstEffectiefToegediend).toISOString().slice(0, -1) : ''}
                                onChange={(e) => med.laatstEffectiefToegediend = new Date(e.target.value).toISOString()}
                                fullWidth
                                margin="normal"
                            />
                            <Tooltip title="Save">
                                <Fab
                                    color="primary"
                                    onClick={handleSave}
                                    sx={{marginTop: '16px'}}
                                >
                                    <SaveIcon/>
                                </Fab>
                            </Tooltip>
                        </>
                    ) : (
                        <>
                            <Typography
                                variant="body1"><b>PatientMedication</b>: {med.type}, {med.hoeveelheid}mg</Typography>
                            <Typography variant="body1"><b>Daily Time of
                                Administration</b>: {med.dagelijksTijdstipVanToediening}</Typography>
                            <Typography variant="body1"><b>Reason for admission</b>: {med.reden}</Typography>
                            {med.laatstEffectiefToegediend && (
                                <Typography variant="body1"><b>Last Effectively
                                    Administered</b>: {new Date(med.laatstEffectiefToegediend).toLocaleString()}
                                </Typography>
                            )}
                        </>
                    )}
                    {(user.role === 'nurse' || user.role === 'doctor') && !isEditMode && (
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => handleMedicationAdministered(med.id)}
                            disabled={!needsAdministering}
                        >
                            {needsAdministering ? 'Administer patients Medication' : 'Patients medication Already Administered'}
                        </Button>
                    )}
                    {user.role === 'doctor' && !isEditMode && (
                        <>
                            <Tooltip title="Remove patients medication">
                                <Fab
                                    color="error"
                                    sx={{position: 'absolute', top: '10px', right: '10px'}}
                                    onClick={() => handleRemoveMedication(med.id)}
                                >
                                    <DeleteIcon/>
                                </Fab>
                            </Tooltip>
                            <Tooltip title="Update patients medication">
                                <Fab
                                    color="primary"
                                    sx={{position: 'absolute', top: '10px', right: '80px'}}
                                    onClick={() => setIsEditMode(!isEditMode)}
                                >
                                    <EditIcon/>
                                </Fab>
                            </Tooltip>
                        </>
                    )}
                </CardContent>
            </Card>
        );
    }
    return null;
};

export default MedicationCard;