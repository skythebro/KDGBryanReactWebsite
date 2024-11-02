import axios from "axios";
import {Room} from "../model/Room.ts";

export const getRooms = async () => {
    return await axios.get<Room[]>("/rooms").then((res) => res.data);
};

export const getRoomById = async (roomId: number) => {
    return await axios.get<Room>(`/rooms/${roomId}`).then((res) => res.data);
}

export const getRoomsByDepartmentId = async (departmentId: number) => {
    return await axios.get<Room[]>(`/departments/${departmentId}/rooms`).then((res) => res.data);

}

export const getRoomByPatientId = async (patientId: number) => {
    const rooms = await axios.get<Room[]>(`/patients/${patientId}/rooms`).then((res) => res.data);
    return rooms.length > 0 ? rooms[0] : {} as Room;
}

export const removePatientFromRoom = async (roomId: number) => {
    return await axios.patch(`/rooms/${roomId}`, {patientId: null});
}

export const addPatientToRoom = async (patientId: number, roomId: number) => {
    return await axios.patch(`/rooms/${roomId}`, {patientId});
}