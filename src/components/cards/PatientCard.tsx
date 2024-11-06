import React, {useEffect} from 'react';
import {Card, CardContent, MenuItem, TextField, Typography} from '@mui/material';
import {Patient} from '../../model/Patient.ts';
import {useUser} from '../../hooks/useUser.tsx';
import {usePatientForm} from '../../handlers/PatientFormHandlers.ts';
import Fab from '@mui/material/Fab';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import Tooltip from '@mui/material/Tooltip';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import HomeIcon from '@mui/icons-material/Home';
import BadgeIcon from '@mui/icons-material/Badge';
import CakeIcon from '@mui/icons-material/Cake';
import WcIcon from '@mui/icons-material/Wc';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import NoteIcon from '@mui/icons-material/Note';
import InfoIcon from '@mui/icons-material/Info';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';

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
        <Card className="patient-card"
              sx={{width: "100%", minWidth: "400px", maxWidth: '500px', position: 'relative', marginBottom: '10px'}}>
            <CardContent>
                {user && (user.role === 'nurse' || user.role === 'doctor') && !isEditing && (
                    <Tooltip title="Edit">
                        <Fab
                            size="small"
                            color="primary"
                            aria-label="edit"
                            onClick={() => handleEditClick(patient)}
                            sx={{position: 'absolute', top: '10px', right: '10px'}}
                        >
                            <EditIcon/>
                        </Fab>
                    </Tooltip>
                )}
                {isEditing ? (
                    <>
                        <TextField
                            label="Name"
                            name="voornaam"
                            value={editedPatient.voornaam}
                            error={!!errors.voornaam}
                            helperText={errors.voornaam}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'}
                                }
                            }}
                        />
                        <TextField
                            label="LastName"
                            name="naam"
                            value={editedPatient.naam}
                            onChange={handleChange}
                            fullWidth
                            error={!!errors.achternaam}
                            helperText={errors.achternaam}
                            margin="normal"
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'}
                                }
                            }}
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
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'}
                                }
                            }}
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
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'}
                                }
                            }}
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
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'}
                                }
                            }}
                        />
                        <TextField
                            label="Address"
                            name="adres"
                            value={editedPatient.adres}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'}
                                }
                            }}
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
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'}
                                }
                            }}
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
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'},
                                    shrink: true
                                }
                            }}
                            required={true}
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
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'},
                                }
                            }}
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
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'},
                                }
                            }}
                        >
                            <MenuItem value="Standard">Standard</MenuItem>
                            <MenuItem value="Vegetarian">Vegetarian</MenuItem>
                            <MenuItem value="Sugarfree">Sugarfree</MenuItem>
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
                            required={true}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'},
                                }
                            }}
                        />
                        <TextField
                            label="Remarks"
                            name="opmerkingen"
                            value={editedPatient.opmerkingen}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            error={!!errors.opmerkingen}
                            helperText={errors.opmerkingen}
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                                inputLabel: {
                                    style: {color: 'inherit'},
                                }
                            }}
                        />
                        <Tooltip title="Save">
                            <Fab
                                size={'medium'}
                                color="primary"
                                aria-label="save"
                                onClick={() => handleSaveClick(onSave)}
                                sx={{marginTop: '20px'}}
                            >
                                <SaveIcon/>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Cancel">
                            <Fab
                                size={'medium'}
                                color="primary"
                                aria-label="cancel"
                                onClick={() => handleCancelClick()}
                                sx={{marginTop: '20px', marginLeft: '10px'}}
                            >
                                <CancelIcon/>
                            </Fab>
                        </Tooltip>
                    </>
                ) : (
                    <>
                        <Avatar sx={{
                            width: 80,
                            height: 80,
                            mb: 2,
                            mx: 'auto',
                            marginBottom: '0'
                        }}>{patient.voornaam[0]}{patient.naam[0]}</Avatar>
                        <Typography style={{marginTop: '0', paddingBottom: '10px'}} variant="h6"
                                    align="center">{patient.voornaam} {patient.naam}</Typography>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><EmailIcon
                            sx={{mr: 1}}/> {patient.email}</Typography>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><PhoneIcon
                            sx={{mr: 1}}/> {patient.telefoonnummer}</Typography>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><HomeIcon
                            sx={{mr: 1}}/> {patient.adres}</Typography>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><BadgeIcon
                            sx={{mr: 1}}/> {patient.rijksregisternummer}</Typography>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><CakeIcon
                            sx={{mr: 1}}/> {new Date(patient.geboortedatum).toLocaleDateString()}</Typography>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><WcIcon
                            sx={{mr: 1}}/> {patient.geslacht.charAt(0).toUpperCase() + patient.geslacht.slice(1)}
                        </Typography>
                        <Divider sx={{my: 2}}/>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><RestaurantIcon
                            sx={{mr: 1}}/> {patient.voorkeurVoeding}</Typography>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><InfoIcon
                            sx={{mr: 1}}/> {patient.redenVanOpname}</Typography>
                        <Typography variant="body1" sx={{display: 'flex', alignItems: 'center'}}><NoteIcon
                            sx={{mr: 1}}/> {patient.opmerkingen ? patient.opmerkingen : 'none'}</Typography>
                    </>
                )}
            </CardContent>
        </Card>
    );
};

export default PatientCard;