import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {
    addPatientToRoom,
    getRoomById,
    getRoomByPatientId,
    getRooms,
    getRoomsByDepartmentId,
    removePatientFromRoom
} from '../services/RoomsService';

export const useRooms = () => {
    const {isLoading, isError, data: rooms} = useQuery({
        queryKey: ['rooms'],
        queryFn: getRooms
    });
    return {isLoading, isError, rooms};
};

export const useRoomById = (roomId: number) => {
    const {isLoading, isError, data: room} = useQuery({
        queryKey: ['room', roomId],
        queryFn: () => getRoomById(roomId)
    });
    return {isLoading, isError, room};
};

export const useRoomsByDepartmentId = (departmentId: number) => {
    const {isLoading, isError, data: rooms} = useQuery({
        queryKey: ['rooms', departmentId],
        queryFn: () => getRoomsByDepartmentId(departmentId),
        refetchInterval: 30000
    });
    return {isLoading, isError, rooms};
};

export const useRoomByPatientId = (patientId: number) => {
    const {isLoading, isError, data: room} = useQuery({
        queryKey: ['room', patientId],
        queryFn: () => getRoomByPatientId(patientId),
        refetchInterval: 30000
    });
    return {isLoading, isError, room};
};

export const useAddPatientToRoom = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isAddingPatientToRoom, isError: isErrorAddingPatientToRoom} = useMutation({
        mutationFn: ({patientId, roomId}: { patientId: number, roomId: number }) => addPatientToRoom(patientId, roomId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['rooms']});
            queryClient.invalidateQueries({queryKey: ['patientsWithoutRoom']});
        }
    });
    return {mutate, isAddingPatientToRoom, isErrorAddingPatientToRoom};
};

export const useRemovePatientFromRoom = () => {
    const queryClient = useQueryClient();
    const {mutate, isPending: isRemovingPatientFromRoom, isError: isErrorRemovingPatientFromRoom} = useMutation({
        mutationFn: (roomId: number) => removePatientFromRoom(roomId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['rooms']});
            queryClient.invalidateQueries({queryKey: ['patientsWithoutRoom']});
        }
    });
    return {mutate, isRemovingPatientFromRoom, isErrorRemovingPatientFromRoom};
};