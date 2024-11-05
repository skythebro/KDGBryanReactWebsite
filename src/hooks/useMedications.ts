import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {
    getMedications,
    getMedicationsByPatientId,
    removeMedication,
    updateMedicationAdministered
} from '../services/MedicationsService';

export const useMedications = () => {
    const {isLoading, isError, data: medications} = useQuery({
        queryKey: ['medications'],
        queryFn: getMedications
    });
    return {isLoading, isError, medications};
};

export const useMedicationsByPatientId = (patientId: number) => {
    const {isLoading, isError, data: medications} = useQuery({
        queryKey: ['medications', patientId],
        queryFn: () => getMedicationsByPatientId(patientId)
    });
    return {isLoading, isError, medications};
};

export const useRemoveMedication = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isRemovingMedication, isError: isErrorRemovingMedication} = useMutation({
        mutationFn: (medicationId: number) => removeMedication(medicationId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['medications']})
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
        onSuccess: () => queryClient.invalidateQueries({queryKey: ['medications']})
    });
    return {mutate, isUpdatingMedicationAdministered, isErrorUpdatingMedicationAdministered};
};