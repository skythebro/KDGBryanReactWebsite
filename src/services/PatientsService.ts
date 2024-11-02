import axios from "axios";
import {Patient} from "../model/Patient.ts";

export const getPatients = async () => {
    return await axios.get<Patient[]>("/patients").then((res) => res.data);
};

export const getPatientsByRoomId = async (roomId: number) => {
    return await axios.get<Patient[]>(`/rooms/${roomId}/patients`).then((res) => res.data);
}

export const getPatientByNameAndUsername = async (firstName: string, lastName: string, userName: string) => {
    return await axios.get<Patient[]>(`/patients`, {
        params: {
            voornaam: firstName,
            naam: lastName,
            gebruikersnaam: userName
        }
    }).then((res) => res.data);
};