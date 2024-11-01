import axios from "axios";
import {Room} from "../model/Room.ts";

export const getRooms = async () => {
    return await axios.get<Room[]>("/rooms").then((res) => res.data);
};

export const getRoomsByDepartmentId = async (departmentId: number) => {
    return await axios.get<Room[]>(`/departments/${departmentId}/rooms`).then((res) => res.data);

}