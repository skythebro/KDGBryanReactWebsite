import React from 'react';
import {Button, Card, CardContent, Typography} from '@mui/material';
import {Medication} from '../model/Medication';
import {useUser} from "../hooks/UseUser.tsx";

interface MedicationCardProps {
    med: Medication;
    needsAdministering: boolean;
    handleMedicationAdministered: (medicationId: number) => void;
    handleRemoveMedication: (medicationId: number) => void;
}

const MedicationCard: React.FC<MedicationCardProps> = ({
                                                           med,
                                                           needsAdministering,
                                                           handleMedicationAdministered,
                                                           handleRemoveMedication
                                                       }) => {
    const {user} = useUser();
    if (user) {
        return (
            <Card key={med.id} sx={{maxWidth: '500px', position: 'relative'}}>
                <CardContent sx={{padding: '16px 97px 0 16px'}}>
                    <Typography variant="body1"><b>Medication</b>: {med.type}, {med.hoeveelheid}mg</Typography>
                    <Typography variant="body1"><b>Daily Time of
                        Administration</b>: {med.dagelijksTijdstipVanToediening}
                    </Typography>
                    <Typography variant="body1"><b>Reason for admission</b>: {med.reden}</Typography>
                    {med.laatstEffectiefToegediend && (
                        <Typography variant="body1"><b>Last Effectively
                            Administered</b>: {new Date(med.laatstEffectiefToegediend).toLocaleString()}</Typography>
                    )}
                    {(user.role === 'nurse' || user.role === 'doctor') && (
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => handleMedicationAdministered(med.id)}
                            disabled={!needsAdministering}
                        >
                            {needsAdministering ? 'Administer Medication' : 'Medication Already Administered'}
                        </Button>
                    )}
                    {user.role === 'doctor' && (
                        <Button
                            variant="contained"
                            color="error"
                            sx={{position: 'absolute', top: '10px', right: '10px'}}
                            onClick={() => handleRemoveMedication(med.id)}
                        >
                            Remove Medication
                        </Button>
                    )}
                </CardContent>
            </Card>
        );
    }

};

export default MedicationCard;