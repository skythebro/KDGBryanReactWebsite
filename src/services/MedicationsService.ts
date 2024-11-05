import axios from "axios";
import {Medication} from "../model/Medication.ts";

export const getMedications = async () => {
    return await axios.get<Medication[]>("/medications").then((res) => res.data);
};

export const getMedicationsByPatientId = async (patientId: number) => {
    return await axios.get<Medication[]>(`/patients/${patientId}/medications`).then((res) => res.data);
};

export const updateMedicationAdministered = async (medicationId: number) => {
    return await axios.patch(`/medications/${medicationId}`, {
        laatstEffectiefToegediend: new Date().toISOString()
    });
}

export const removeMedication = async (medicationId: number) => {
    return await axios.delete(`/medications/${medicationId}`);
}