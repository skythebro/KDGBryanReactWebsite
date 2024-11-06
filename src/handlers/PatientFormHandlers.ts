import React, {useState} from 'react';
import {Patient} from '../model/Patient.ts';
import DOMPurify from "dompurify";

export const usePatientForm = (initialPatient: Patient) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedPatient, setEditedPatient] = useState<Patient>({...initialPatient});
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const handleEditClick = (patient?: Patient) => {
        if (patient) {
            setEditedPatient(patient);
        }
        setIsEditing(true);
    };

    const handleSaveClick = (onSave: (updatedPatient: Patient) => void) => {
        if (validateForm()) {
            onSave(editedPatient);
            setIsEditing(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setEditedPatient({...editedPatient, [name]: value});
    };

    const validateForm = () => {
        const newErrors: { [key: string]: string } = {};

        const cleanedRijksregisternummer = DOMPurify.sanitize(editedPatient.rijksregisternummer.replace(/\D/g, '')).trim();
        const cleanedEmail = DOMPurify.sanitize(editedPatient.email).trim();
        const cleanedTelefoonnummer = DOMPurify.sanitize(editedPatient.telefoonnummer).trim();
        const cleanedGeboortedatum = DOMPurify.sanitize(editedPatient.geboortedatum).trim();
        const cleanedVoorkeurVoeding = DOMPurify.sanitize(editedPatient.voorkeurVoeding).trim();
        const cleanedRedenVanOpname = DOMPurify.sanitize(editedPatient.redenVanOpname).trim();
        const cleanedGebruikersnaam = DOMPurify.sanitize(editedPatient.gebruikersnaam).trim();
        const cleanedOpmerkingen = DOMPurify.sanitize(editedPatient.opmerkingen).trim();

        if (!/^\d{11}$/.test(cleanedRijksregisternummer)) {
            newErrors.rijksregisternummer = 'National registration number must be 11 digits';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
            newErrors.email = 'Invalid email address';
        }
        if (!/^\d+$/.test(cleanedTelefoonnummer)) {
            newErrors.telefoonnummer = 'Number must be digits only';
        }
        if (!['male', 'female', 'other'].includes(editedPatient.geslacht)) {
            newErrors.geslacht = 'Gender must be male, female, or other';
        }
        if (new Date(cleanedGeboortedatum) > new Date()) {
            newErrors.geboortedatum = 'Date of birth cannot be in the future';
        }
        if (!['Standard', 'Vegetarian', 'Sugarfree'].includes(cleanedVoorkeurVoeding)) {
            newErrors.voorkeurVoeding = 'Preferred food must be standaard, vegetarisch, or suikervrij';
        }
        if (cleanedRedenVanOpname.length > 200) {
            newErrors.redenVanOpname = 'Reason for admission is too long';
        }
        if (cleanedGebruikersnaam.length > 50) {
            newErrors.gebruikersnaam = 'Username cannot exceed 50 characters';
        }

        if (cleanedOpmerkingen.length > 50) {
            newErrors.cleanedOpmerkingen = 'Remarks cannot go over 50 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    return {
        isEditing,
        setIsEditing,
        setEditedPatient,
        editedPatient,
        errors,
        handleEditClick,
        handleSaveClick,
        handleChange,
        validateForm
    };
};