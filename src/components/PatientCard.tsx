import React from 'react';
import {Card, CardContent, Typography} from '@mui/material';
import {Patient} from '../model/Patient';

interface PatientCardProps {
    patient: Patient;
}

const PatientCard: React.FC<PatientCardProps> = ({patient}) => {
    return (
        <Card sx={{margin: '20px 0', maxWidth: '500px'}}>
            <CardContent>
                <Typography variant="body1"><b>Name:</b> {patient.voornaam} {patient.naam}</Typography>
                <Typography variant="body1"><b>Username</b>: {patient.gebruikersnaam}</Typography>
                <Typography variant="body1"><b>Email</b>: {patient.email}</Typography>
                <Typography variant="body1"><b>Number</b>: {patient.telefoonnummer}</Typography>
                <Typography variant="body1"><b>Adress</b>: {patient.adres}</Typography>
                <Typography variant="body1"><b>National registration number</b>: {patient.rijksregisternummer}
                </Typography>
                <Typography variant="body1"><b>Date of birth</b>: {new Date(patient.geboortedatum).toLocaleDateString()}
                </Typography>
                <Typography variant="body1"><b>Gender</b>: {patient.geslacht}</Typography>
                <Typography variant="body1"><b>Preferred Food</b>: {patient.voorkeurVoeding}</Typography>
                <Typography variant="body1"><b>Reason for Admission</b>: {patient.redenVanOpname}</Typography>
            </CardContent>
        </Card>
    );
};

export default PatientCard;