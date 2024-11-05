import React from 'react';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    InputLabel,
    MenuItem,
    Select
} from '@mui/material';
import {Patient} from '../../../model/Patient.ts';

interface AddPatientDialogProps {
    isOpen: boolean;
    onClose: () => void;
    patients: Patient[];
    selectedPatientId: string;
    onSelectPatient: (id: string) => void;
    onConfirm: () => void;
}

const AddPatientDialog: React.FC<AddPatientDialogProps> = ({
                                                               isOpen,
                                                               onClose,
                                                               patients,
                                                               selectedPatientId,
                                                               onSelectPatient,
                                                               onConfirm
                                                           }) => {
    return (
        <Dialog open={isOpen} onClose={onClose}>
            <DialogTitle>Add Patient to Room</DialogTitle>
            <DialogContent>
                <FormControl fullWidth>
                    <InputLabel sx={{marginTop: '8px'}} id="select-patient-label" color="info">Select
                        Patient</InputLabel>
                    <Select
                        labelId="select-patient-label"
                        value={selectedPatientId}
                        onChange={(e) => onSelectPatient(e.target.value as string)}
                        variant="outlined">
                        {patients.map((patient) => (
                            <MenuItem key={patient.id} value={patient.id.toString()}>
                                {patient.voornaam} {patient.naam}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="inherit">Cancel</Button>
                <Button onClick={onConfirm} color="inherit">Confirm</Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddPatientDialog;