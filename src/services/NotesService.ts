import axios from "axios";
import {Note} from "../model/Note.ts";

export const getNotesByPatientId = async (patientId: number): Promise<Note[]> => {
    return await axios.get<Note[]>(`/patients/${patientId}/notes`).then((res) => res.data);
};

export const addNote = async (note: Note): Promise<Note> => {
    return await axios.post<Note>("/notes", note).then((res) => res.data);
};

export const updateNote = async (note: Note): Promise<Note> => {
    return await axios.put<Note>(`/notes/${note.id}`, note).then((res) => res.data);
};

export const removeNote = async (noteId: number, patientId: number) => {
    await axios.delete(`/notes/${noteId}`);
    return {patientId};
};