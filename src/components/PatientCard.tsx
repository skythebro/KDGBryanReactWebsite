import React, {useEffect} from 'react';
import {Button, Card, CardContent, MenuItem, TextField, Typography} from '@mui/material';
import {Patient} from '../model/Patient';
import {useUser} from '../hooks/UseUser.tsx';
import {usePatientForm} from './utils/PatientFormHandlers.ts';

interface PatientCardProps {
    patient: Patient;
    onSave: (updatedPatient: Patient) => void;
    isEditing?: boolean;
    onCancel?: () => void;
}

const PatientCard: React.FC<PatientCardProps> = ({
                                                     patient,
                                                     onSave,
                                                     isEditing: initialEditing = false,
                                                     onCancel
                                                 }) => {
    const {user} = useUser();
    const {
        isEditing,
        editedPatient,
        errors,
        handleEditClick,
        handleSaveClick,
        handleChange,
        setIsEditing
    } = usePatientForm(patient);

    useEffect(() => {
        setIsEditing(initialEditing);
    }, [initialEditing, setIsEditing]);

    const handleCancelClick = () => {
        setIsEditing(false);
        if (onCancel) {
            onCancel();
        }
    };

    return (
        <Card sx={{margin: '20px 0', maxWidth: '500px', position: 'relative'}}>
            <CardContent>
                {user && (user.role === 'nurse' || user.role === 'doctor') && !isEditing && (
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleEditClick(patient)}
                        sx={{position: 'absolute', top: '10px', right: '10px'}}
                    >
                        Edit
                    </Button>
                )}
                {isEditing ? (
                    <>
                        <TextField
                            label="Name"
                            name="voornaam"
                            value={editedPatient.voornaam}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                        />
                        <TextField
                            label="LastName"
                            name="naam"
                            value={editedPatient.naam}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                        />
                        <TextField
                            label="Username"
                            name="gebruikersnaam"
                            value={editedPatient.gebruikersnaam}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            error={!!errors.gebruikersnaam}
                            helperText={errors.gebruikersnaam}
                        />
                        <TextField
                            label="Email"
                            name="email"
                            value={editedPatient.email}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            error={!!errors.email}
                            helperText={errors.email}
                        />
                        <TextField
                            label="Number"
                            name="telefoonnummer"
                            value={editedPatient.telefoonnummer}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            error={!!errors.telefoonnummer}
                            helperText={errors.telefoonnummer}
                        />
                        <TextField
                            label="Address"
                            name="adres"
                            value={editedPatient.adres}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                        />
                        <TextField
                            label="National registration number"
                            name="rijksregisternummer"
                            value={editedPatient.rijksregisternummer}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            error={!!errors.rijksregisternummer}
                            helperText={errors.rijksregisternummer}
                        />
                        <TextField
                            label="Date of birth"
                            name="geboortedatum"
                            type="date"
                            value={editedPatient.geboortedatum}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            error={!!errors.geboortedatum}
                            helperText={errors.geboortedatum}
                            slotProps={{
                                inputLabel: {shrink: true}
                            }}
                        />
                        <TextField
                            label="Gender"
                            name="geslacht"
                            value={editedPatient.geslacht}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            select
                            error={!!errors.geslacht}
                            helperText={errors.geslacht}
                        >
                            <MenuItem value="male">Male</MenuItem>
                            <MenuItem value="female">Female</MenuItem>
                            <MenuItem value="other">Other</MenuItem>
                        </TextField>
                        <TextField
                            label="Preferred Food"
                            name="voorkeurVoeding"
                            value={editedPatient.voorkeurVoeding}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            select
                            error={!!errors.voorkeurVoeding}
                            helperText={errors.voorkeurVoeding}
                        >
                            <MenuItem value="standaard">Standaard</MenuItem>
                            <MenuItem value="vegetarisch">Vegetarisch</MenuItem>
                            <MenuItem value="suikervrij">Suikervrij</MenuItem>
                        </TextField>
                        <TextField
                            label="Reason for Admission"
                            name="redenVanOpname"
                            value={editedPatient.redenVanOpname}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            error={!!errors.redenVanOpname}
                            helperText={errors.redenVanOpname}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => handleSaveClick(onSave)}
                            sx={{marginTop: '20px'}}
                        >
                            Save
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => handleCancelClick()}
                            sx={{marginTop: '20px', marginLeft: '10px'}}
                        >
                            Cancel
                        </Button>
                    </>
                ) : (
                    <>
                        <Typography variant="body1"><b>Name:</b> {patient.voornaam} {patient.naam}</Typography>
                        <Typography variant="body1"><b>Username</b>: {patient.gebruikersnaam}</Typography>
                        <Typography variant="body1"><b>Email</b>: {patient.email}</Typography>
                        <Typography variant="body1"><b>Number</b>: {patient.telefoonnummer}</Typography>
                        <Typography variant="body1"><b>Address</b>: {patient.adres}</Typography>
                        <Typography variant="body1"><b>National registration number</b>: {patient.rijksregisternummer}
                        </Typography>
                        <Typography variant="body1"><b>Date of
                            birth</b>: {new Date(patient.geboortedatum).toLocaleDateString()}</Typography>
                        <Typography variant="body1"><b>Gender</b>: {patient.geslacht}</Typography>
                        <Typography variant="body1"><b>Preferred Food</b>: {patient.voorkeurVoeding}</Typography>
                        <Typography variant="body1"><b>Reason for Admission</b>: {patient.redenVanOpname}</Typography>
                    </>
                )}
            </CardContent>
        </Card>
    );
};

export default PatientCard;