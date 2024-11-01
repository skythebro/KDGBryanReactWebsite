import axios from "axios";
import {Department} from "../model/Department";

export const getDepartments = async () => {
    return await axios.get<Department[]>("/departments").then((res) => res.data);
};

export const getDepartmentById = async (id: number) => {
    return await axios
        .get<Department>(`/departments/${id}`)
        .then((res) => res.data);
};