import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {
    addPatient,
    getMedicationsByPatientIds,
    getPatientById,
    getPatientByUsername,
    getPatients,
    getPatientsByIds,
    getPatientsByRoomId,
    getPatientsWithoutRoom,
    removePatient,
    updatePatient,
    updatePatientHelpStatusById,
    updatePatientHelpStatusByUserName
} from '../services/PatientsService';
import {Patient} from "../model/Patient.ts";

export const usePatients = () => {
    const {isLoading, isError, data: patients} = useQuery({
        queryKey: ['patients'],
        queryFn: getPatients
    });
    return {isLoading, isError, patients};
};

export const usePatientsByRoomId = (roomId: number) => {
    const {isLoading, isError, data: patients} = useQuery({
        queryKey: ['patients', roomId],
        queryFn: () => getPatientsByRoomId(roomId),
        refetchInterval: 30000
    });
    return {isLoading, isError, patients};
};

export const usePatientsWithoutRoom = () => {
    const {isLoading, isError, data: patients} = useQuery({
        queryKey: ['patientsWithoutRoom'],
        queryFn: getPatientsWithoutRoom
    });
    return {isLoading, isError, patients};
};

export const usePatientById = (patientId: number) => {
    const {isLoading, isError, data: patient} = useQuery({
        queryKey: ['patient', patientId],
        queryFn: () => getPatientById(patientId),
        enabled: patientId !== 0,
        refetchInterval: 30000
    });
    return {isLoading, isError, patient};
};

export const usePatientByUsername = (userName: string | undefined) => {
    const {isLoading, isError, data: patient} = useQuery({
        queryKey: ['patient', userName],
        queryFn: () => getPatientByUsername(userName),
        refetchInterval: 30000
    });

    return {isLoading, isError, patient};
};

export const usePatientsByIds = (patientIds: number[]) => {
    const {isLoading, isError, data: patients} = useQuery({
        queryKey: ['patients', patientIds],
        queryFn: () => getPatientsByIds(patientIds),
        enabled: patientIds.length > 0,
        refetchInterval: 30000
    });
    return {isLoading, isError, patients};
};

export const useMedicationsByPatientIds = (patientIds: number[]) => {
    const {isLoading, isError, data: medications} = useQuery({
        queryKey: ['patientMedications', patientIds],
        queryFn: () => getMedicationsByPatientIds(patientIds),
        enabled: patientIds.length > 0,
        refetchInterval: 30000
    });
    return {isLoading, isError, medications};
};

export const useUpdatePatientHelpStatusByUserName = () => {
    const queryClient = useQueryClient();
    const {
        mutate,
        isPending: isUpdatingHelpStatusByUserName,
        isError: isErrorUpdatingHelpStatusByUserName
    } = useMutation({
        mutationFn: ({userName, helpNeeded}: {
            userName: string | undefined,
            helpNeeded: boolean
        }) => updatePatientHelpStatusByUserName(userName, helpNeeded),
        onSuccess: (patient) => {
            queryClient.invalidateQueries({
                queryKey: ['patient', patient.gebruikersnaam]
            });
        }
    });
    return {mutate, isUpdatingHelpStatusByUserName, isErrorUpdatingHelpStatusByUserName};
};

export const useUpdatePatientHelpStatusById = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isUpdatingHelpStatusById, isError: isErrorUpdatingHelpStatusById} = useMutation({
        mutationFn: ({patientId, helpNeeded}: {
            patientId: number,
            helpNeeded: boolean
        }) => updatePatientHelpStatusById(patientId, helpNeeded),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['patients']})
    });
    return {mutate, isUpdatingHelpStatusById, isErrorUpdatingHelpStatusById};
};

export const useUpdatePatient = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isUpdatingPatient, isError: isErrorUpdatingPatient} = useMutation({
        mutationFn: (patient: Patient) => updatePatient(patient),
        onSuccess: (updatedPatient) => {
            queryClient.invalidateQueries({queryKey: ['patients']});
            queryClient.invalidateQueries({queryKey: ['patient', updatedPatient.id]});
        }
    });
    return {mutate, isUpdatingPatient, isErrorUpdatingPatient};
};

export const useRemovePatient = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isRemovingPatient, isError: isErrorRemovingPatient} = useMutation({
        mutationFn: (patientId: number) => {
            return removePatient(patientId);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['patients']});
        }
    });
    return {mutate, isRemovingPatient, isErrorRemovingPatient};
};

export const useAddPatient = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isAddingPatient, isError: isErrorAddingPatient} = useMutation({
        mutationFn: (patient: Patient) => addPatient(patient),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['patients']})
    });
    return {mutate, isAddingPatient, isErrorAddingPatient};
};