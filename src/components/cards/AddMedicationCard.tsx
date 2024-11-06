import React from 'react';
import {Box, Card, CardContent, Fab, FormControl, MenuItem, Select, TextField, Tooltip} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import {PatientMedication} from '../../model/PatientMedication.ts';

interface AddMedicationCardProps {
    newMedication: PatientMedication;
    listMedications: { id: number, type: string }[];
    errors: { [key: string]: string };
    handleNewMedicationChange: (field: keyof PatientMedication, value: any) => void;
    handleSaveNewMedication: () => void;
    handleCancelAdd: () => void;
}

const AddMedicationCard: React.FC<AddMedicationCardProps> = ({
                                                                 newMedication,
                                                                 listMedications,
                                                                 errors,
                                                                 handleNewMedicationChange,
                                                                 handleSaveNewMedication,
                                                                 handleCancelAdd
                                                             }) => {
    return (
        <Card sx={{minWidth: "600px", maxWidth: '700px', position: 'relative'}}>
            <CardContent sx={{padding: '32px'}}>
                <div className="add-medication-form">
                    <FormControl fullWidth margin="normal">
                        <>PatientMedication</>
                        <Select
                            required
                            value={newMedication.type}
                            onChange={(e) => handleNewMedicationChange('type', e.target.value as string)}
                            variant="outlined"
                            slotProps={{
                                input: {
                                    style: {color: 'inherit'}
                                },
                            }}
                        >
                            {listMedications?.map((medication) => (
                                <MenuItem key={medication.id} value={medication.type}>
                                    {medication.type}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <TextField
                        error={!!errors.hoeveelheid}
                        helperText={errors.hoeveelheid}
                        required={true}
                        type={'number'}
                        label="Amount (mg)"
                        value={newMedication.hoeveelheid}
                        onChange={(e) => handleNewMedicationChange('hoeveelheid', Number(e.target.value))}
                        fullWidth
                        margin="normal"
                        inputProps={{
                            min: 0,
                            max: 2000
                        }}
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
                        error={!!errors.dagelijksTijdstipVanToediening}
                        helperText={errors.dagelijksTijdstipVanToediening}
                        required={true}
                        label="Daily Time of Administration"
                        type="time"
                        value={newMedication.dagelijksTijdstipVanToediening}
                        onChange={(e) => handleNewMedicationChange('dagelijksTijdstipVanToediening', e.target.value)}
                        fullWidth
                        margin="normal"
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
                        error={!!errors.reden}
                        helperText={errors.reden}
                        label="Reason for admission"
                        value={newMedication.reden}
                        onChange={(e) => handleNewMedicationChange('reden', e.target.value)}
                        fullWidth
                        margin="normal"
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
                        error={!!errors.laatstEffectiefToegediend}
                        helperText={errors.laatstEffectiefToegediend}
                        label="Last Effectively Administered"
                        type="datetime-local"
                        value={newMedication.laatstEffectiefToegediend ? new Date(newMedication.laatstEffectiefToegediend).toISOString().slice(0, -1) : ''}
                        onChange={(e) => handleNewMedicationChange('laatstEffectiefToegediend', new Date(e.target.value).toISOString())}
                        fullWidth
                        margin="normal"
                        slotProps={{
                            input: {
                                style: {color: 'inherit'}
                            },
                            inputLabel: {
                                style: {color: 'inherit'},
                                shrink: true
                            }
                        }}
                    />
                    <Box sx={{display: 'flex', gap: '20px', marginTop: '24px'}}>
                        <Tooltip title="Save">
                            <Fab size="large" color="primary" aria-label="save"
                                 onClick={handleSaveNewMedication} className="save-button">
                                <SaveIcon/>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Cancel">
                            <Fab size="large" color="primary" aria-label="cancel"
                                 onClick={handleCancelAdd} className="cancel-button">
                                <CancelIcon/>
                            </Fab>
                        </Tooltip>
                    </Box>
                </div>
            </CardContent>
        </Card>
    );
};

export default AddMedicationCard;