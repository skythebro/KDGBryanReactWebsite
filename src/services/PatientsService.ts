import axios from "axios";
import {Patient} from "../model/Patient.ts";
import {Room} from "../model/Room.ts";
import {PatientMedication} from "../model/PatientMedication.ts";

export const getPatients = async () => {
    return await axios.get<Patient[]>("/patients").then((res) => res.data);
};

export const getPatientById = async (patientId: number) => {
    return await axios.get<Patient>(`/patients/${patientId}`).then((res) => res.data);
}

export const getPatientsByRoomId = async (roomId: number) => {
    return await axios.get<Patient[]>(`/rooms/${roomId}/patients`).then((res) => res.data);
}

export const getPatientByUsername = async (userName: string | undefined): Promise<Patient> => {
    const patients = await axios.get<Patient[]>(`/patients`, {
        params: {
            gebruikersnaam: userName
        }
    }).then((res) => res.data);

    return patients.length > 0 ? patients[0] : {} as Patient;
};

export const getPatientsByIds = async (ids: number[]): Promise<Patient[]> => {
    const allPatients = await axios.get<Patient[]>('/patients').then(res => res.data);
    return allPatients.filter(patient => ids.includes(patient.id));
};

export const getMedicationsByPatientIds = async (ids: number[]): Promise<PatientMedication[]> => {
    const allMedications = await axios.get<PatientMedication[]>('/patientMedications').then(res => res.data);
    return allMedications.filter(medication => ids.includes(medication.patientId));
};

export const getPatientsWithoutRoom = async (): Promise<Patient[]> => {
    const patients = await axios.get<Patient[]>("/patients").then((res) => res.data);
    const rooms = await axios.get<Room[]>("/rooms").then((res) => res.data);
    const patientIdsInRooms = new Set(rooms.map(room => room.patientId).filter(id => id !== undefined));
    return patients.filter(patient => !patientIdsInRooms.has(patient.id));
};

export const updatePatientHelpStatusByUserName = async (userName: string | undefined, helpNeeded: boolean): Promise<Patient> => {
    const patient = await axios.get<Patient[]>(`/patients`, {
        params: {
            gebruikersnaam: userName
        }
    }).then((res) => res.data[0]);

    return await axios.patch<Patient>(`/patients/${patient.id}`, {hulpNodig: helpNeeded}).then((res) => res.data);
};

export const updatePatientHelpStatusById = async (patientId: number, helpNeeded: boolean): Promise<Patient> => {
    return await axios.patch<Patient>(`/patients/${patientId}`, {hulpNodig: helpNeeded}).then((res) => res.data);
};

export const updatePatient = async (patient: Patient): Promise<Patient> => {
    return await axios.put<Patient>(`/patients/${patient.id}`, patient).then((res) => res.data);
};

export const addPatient = async (patient: Patient): Promise<Patient> => {
    return await axios.post<Patient>("/patients", patient).then((res) => res.data);
}

export const removePatient = async (patientId: number) => {
    return await axios.delete(`/patients/${patientId}`);
};