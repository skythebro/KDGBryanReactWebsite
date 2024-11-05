import {useQuery} from '@tanstack/react-query';
import {getDepartmentById, getDepartments} from '../services/DepartmentsService';

export const useDepartments = () => {
    const {isLoading, isError, data: departments} = useQuery({
        queryKey: ['departments'],
        queryFn: getDepartments,
        refetchInterval: 30000
    });
    return {isLoading, isError, departments};
};

export const useDepartmentById = (id: number) => {
    const {isLoading, isError, data: department} = useQuery({
        queryKey: ['department', id],
        queryFn: () => getDepartmentById(id),
        enabled: id !== 0
    });
    return {isLoading, isError, department};
};