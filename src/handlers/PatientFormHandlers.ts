import React, {useState} from 'react';
import {Patient} from '../model/Patient.ts';
import DOMPurify from 'dompurify';
import {z} from 'zod';

const patientSchema = z.object({
    voornaam: z.string().max(100, 'First name too long'),
    achternaam: z.string().max(100, 'Last name too long'),
    rijksregisternummer: z.string().regex(/^\d{11}$/, 'National registration number must be 11 digits'),
    email: z.string().email('Invalid email address'),
    telefoonnummer: z.string().regex(/^\d+$/, 'Number must be digits only'),
    geslacht: z.enum(['male', 'female', 'other']).refine(
        (value) => ['male', 'female', 'other'].includes(value),
        {message: 'Gender must be male, female, or other'}
    ),
    geboortedatum: z.string().refine(
        (date) => new Date(date) <= new Date(),
        'Date of birth cannot be in the future'
    ),
    voorkeurVoeding: z.enum(['Standard', 'Vegetarian', 'Sugarfree']).refine(
        (value) => ['Standard', 'Vegetarian', 'Sugarfree'].includes(value),
        {message: 'Preferred food must be Standard, Vegetarian, or Sugarfree'}
    ),
    redenVanOpname: z.string().min(3, 'Reason too short').max(50, 'Reason for admission is too long'),
    gebruikersnaam: z.string().min(3, 'Username too short').max(50, 'Username cannot exceed 50 characters'),
    opmerkingen: z.string().max(50, 'Remarks cannot go over 50 characters').optional(),
});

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
        const cleanedPatient = {
            ...editedPatient,
            voornaam: DOMPurify.sanitize(editedPatient.voornaam).trim(),
            achternaam: DOMPurify.sanitize(editedPatient.naam).trim(),
            rijksregisternummer: DOMPurify.sanitize(editedPatient.rijksregisternummer.replace(/\D/g, '')).trim(),
            email: DOMPurify.sanitize(editedPatient.email).trim(),
            telefoonnummer: DOMPurify.sanitize(editedPatient.telefoonnummer).trim(),
            geboortedatum: DOMPurify.sanitize(editedPatient.geboortedatum).trim(),
            voorkeurVoeding: DOMPurify.sanitize(editedPatient.voorkeurVoeding).trim(),
            redenVanOpname: DOMPurify.sanitize(editedPatient.redenVanOpname).trim(),
            gebruikersnaam: DOMPurify.sanitize(editedPatient.gebruikersnaam).trim(),
            opmerkingen: DOMPurify.sanitize(editedPatient.opmerkingen).trim(),
        };

        const result = patientSchema.safeParse(cleanedPatient);

        if (!result.success) {
            const newErrors: { [key: string]: string } = {};
            result.error.errors.forEach((error) => {
                if (error.path.length > 0) {
                    newErrors[error.path[0]] = error.message;
                }
            });
            setErrors(newErrors);
            return false;
        }

        setErrors({});
        return true;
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
        validateForm,
    };
};