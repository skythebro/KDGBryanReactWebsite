import {Room} from '../../model/Room';
import {Patient} from '../../model/Patient';
import {useAddPatientToRoom, useRemovePatientFromRoom} from "../../hooks/useRooms.ts";
import {useUpdatePatientHelpStatusById} from '../../hooks/usePatients.ts';
import {User} from '../../context/UserContext.ts';

export const handleAddPatientToRoom = (setIsModalOpen: (isOpen: boolean) => void) => {
    setIsModalOpen(true);
};

export const setupRoomHandlers = () => {
    const {mutate: addPatientToRoom} = useAddPatientToRoom();
    const {mutate: removePatientFromRoom} = useRemovePatientFromRoom();
    const {mutate: updatePatientHelpStatusById} = useUpdatePatientHelpStatusById();

    const handleConfirmAddPatient = async (
        selectedPatientId: string,
        room: Room,
        setIsModalOpen: (isOpen: boolean) => void
    ) => {
        if (selectedPatientId) {
            addPatientToRoom({patientId: parseInt(selectedPatientId), roomId: room.id});
            setIsModalOpen(false);
        }
    };

    const handleRemovePatientFromRoom = async (
        patient: Patient | null,
        room: Room,
    ) => {
        if (patient) {
            const confirmRemoval = window.confirm("Are you sure you want to remove the patient from the room?");
            if (confirmRemoval) {
                removePatientFromRoom(room.id);
            }
        }
    };

    const handleHelpStatusReset = async (
        patient: Patient | null,
        user: User | null,
        isNurseOrDoctor: boolean,
    ) => {
        if (patient && user && isNurseOrDoctor) {
            updatePatientHelpStatusById({patientId: patient.id, helpNeeded: false});
        }
    };

    return {handleConfirmAddPatient, handleRemovePatientFromRoom, handleHelpStatusReset};
};