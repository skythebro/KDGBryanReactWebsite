import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {addNote, getNotesByPatientId, removeNote, updateNote} from '../services/NotesService';
import {Note} from "../model/Note.ts";

export const useNotesByPatientId = (patientId: number) => {
    const {isLoading, isError, data: notes} = useQuery({
        queryKey: ['notes', patientId],
        queryFn: () => getNotesByPatientId(patientId),
        enabled: patientId !== 0,
        refetchInterval: 30000

    });
    return {isLoading, isError, notes};
};

export const useAddNote = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isAddingNote, isError: isErrorAddingNote} = useMutation({
        mutationFn: (note: Note) => addNote(note),
        onSuccess: (newNote) => queryClient.invalidateQueries({queryKey: ['notes', newNote.patientId]})
    });
    return {mutate, isAddingNote, isErrorAddingNote};
};

export const useUpdateNote = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isUpdatingNote, isError: isErrorUpdatingNote} = useMutation({
        mutationFn: (note: Note) => updateNote(note),
        onSuccess: (updatedNote) => {
            queryClient.invalidateQueries({queryKey: ['notes', updatedNote.patientId]});
        }
    });
    return {mutate, isUpdatingNote, isErrorUpdatingNote};
};

export const useRemoveNote = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isRemovingNote, isError: isErrorRemovingNote} = useMutation({
        mutationFn: ({noteId, patientId}: { noteId: number, patientId: number }) => removeNote(noteId, patientId),
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: ['notes', data.patientId]});
        }
    });
    return {mutate, isRemovingNote, isErrorRemovingNote};
};