import {DataContextProps} from '../../context/DataContext';
import {Room} from '../../model/Room';
import {Patient} from '../../model/Patient';

export const handleAddPatientToRoom = (setIsModalOpen: (isOpen: boolean) => void) => {
    setIsModalOpen(true);
};

export const handleConfirmAddPatient = async (
    selectedPatientId: string,
    room: Room,
    dataContext: DataContextProps,
    setIsModalOpen: (isOpen: boolean) => void
) => {
    if (selectedPatientId) {
        await dataContext.fetchAddPatientToRoom(parseInt(selectedPatientId), room.id);
        await dataContext.fetchRoomById(room.id);
        await dataContext.fetchPatientById(parseInt(selectedPatientId));
        setIsModalOpen(false);
    }
};

export const handleRemovePatientFromRoom = async (
    patient: Patient | null,
    room: Room,
    dataContext: DataContextProps,
) => {
    if (patient) {
        const confirmRemoval = window.confirm("Are you sure you want to remove the patient from the room?");
        if (confirmRemoval) {
            await dataContext.fetchRemovePatientFromRoom(room.id);
            await dataContext.fetchRoomById(room.id);
        }
    }
};