import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {
    addMedication,
    getMedicationsByPatientId,
    getPatientMedications,
    removeMedication,
    updateMedication,
    updateMedicationAdministered
} from '../services/PatientMedicationsService.ts';
import {PatientMedication} from '../model/PatientMedication.ts';

export const usePatientMedications = () => {
    const {isLoading, isError, data: medications} = useQuery({
        queryKey: ['patientMedications'],
        queryFn: getPatientMedications
    });
    return {isLoading, isError, medications};
};

export const useMedicationsByPatientId = (patientId: number) => {
    const {isLoading, isError, data: medications} = useQuery({
        queryKey: ['patientMedications', patientId],
        queryFn: () => getMedicationsByPatientId(patientId),
        refetchInterval: 30000,
        enabled: patientId !== undefined
    });
    return {isLoading, isError, medications};
};

export const useRemoveMedication = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isRemovingMedication, isError: isErrorRemovingMedication} = useMutation({
        mutationFn: (medicationId: number) => removeMedication(medicationId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['patientMedications']})
    });
    return {mutate, isRemovingMedication, isErrorRemovingMedication};
};

export const useUpdateMedicationAdministered = () => {
    const queryClient = useQueryClient();
    const {
        mutate,
        isPending: isUpdatingMedicationAdministered,
        isError: isErrorUpdatingMedicationAdministered
    } = useMutation({
        mutationFn: (medicationId: number) => updateMedicationAdministered(medicationId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['patientMedications']})
    });
    return {mutate, isUpdatingMedicationAdministered, isErrorUpdatingMedicationAdministered};
};

export const useAddMedication = (patientId: number) => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isAddingMedication, isError: isErrorAddingMedication} = useMutation({
        mutationFn: (newMedication: PatientMedication) => addMedication(newMedication),
        onSuccess: (newMedication) => {
            queryClient.invalidateQueries({queryKey: ['patientMedications', patientId]});
            queryClient.invalidateQueries({queryKey: ['patientMedication', newMedication.id]});
        }
    });
    return {mutate, isAddingMedication, isErrorAddingMedication};
};

export const useUpdateMedication = (patientId: number) => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isUpdatingMedication, isError: isErrorUpdatingMedication} = useMutation({
        mutationFn: (updatedMedication: PatientMedication) => updateMedication(updatedMedication),
        onSuccess: (updatedMedication) => {
            queryClient.invalidateQueries({queryKey: ['patientMedications', patientId]});
            queryClient.invalidateQueries({queryKey: ['patientMedication', updatedMedication.id]});
        }
    });
    return {mutate, isUpdatingMedication, isErrorUpdatingMedication};
};