import {useQuery} from '@tanstack/react-query';
import {getMedications} from "../services/MedicationsService.ts";

export const useMedications = () => {
    const {isLoading, isError, data: medications} = useQuery({
        queryKey: ['medications'],
        queryFn: getMedications
    });
    return {isLoading, isError, listMedications: medications};
}