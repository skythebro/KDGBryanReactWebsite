import axios from "axios";
import {PatientMedication} from "../model/PatientMedication.ts";

export const getPatientMedications = async () => {
    return await axios.get<PatientMedication[]>("/patientMedications").then((res) => res.data);
};

export const getMedicationsByPatientId = async (patientId: number) => {
    return await axios.get<PatientMedication[]>(`/patients/${patientId}/patientMedications`).then((res) => res.data);
};

export const updateMedicationAdministered = async (medicationId: number) => {
    return await axios.patch(`/patientMedications/${medicationId}`, {
        laatstEffectiefToegediend: new Date().toISOString()
    });
}


export const addMedication = async (newMedication: PatientMedication) => {
    return await axios.post('/patientMedications', newMedication).then((res) => res.data);
};

export const removeMedication = async (medicationId: number) => {
    return await axios.delete(`/patientMedications/${medicationId}`);
}


export const updateMedication = async (updatedMedication: PatientMedication) => {
    return await axios.put(`/patientMedications/${updatedMedication.id}`, updatedMedication).then((res) => res.data);
};