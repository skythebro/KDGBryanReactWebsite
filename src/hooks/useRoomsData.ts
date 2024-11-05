import {PatientMedication} from "../model/PatientMedication.ts";
import {Patient} from "../model/Patient.ts";
import {Room} from "../model/Room.ts";
import {useMedicationsByPatientIds, usePatientsByIds} from "./usePatients.ts";

const useRoomData = (roomsData: Room[]) => {
    const patientIds = roomsData
        .map(room => room.patientId)
        .filter((id): id is number => id !== undefined && id !== null);
    const {
        isLoading: isLoadingPatients,
        isError: isErrorPatients,
        patients
    } = usePatientsByIds(patientIds);
    const {
        isLoading: isLoadingMedications,
        isError: isErrorMedications,
        medications
    } = useMedicationsByPatientIds(patientIds);
    const patientsData: { [key: number]: Patient | null } = {};
    const medicationsData: { [key: number]: PatientMedication[] } = {};

    if (!isLoadingPatients && !isErrorPatients && patients) {
        roomsData.forEach(room => {
            patientsData[room.id] = patients.find((p: { id: number | undefined; }) => p.id === room.patientId) || null;
        });
    }

    if (!isLoadingMedications && !isErrorMedications && medications) {
        roomsData.forEach(room => {
            medicationsData[room.id] = medications.filter((m: {
                patientId: number | undefined;
            }) => m.patientId === room.patientId) || [];
        });
    }

    return {
        patients: patientsData,
        medications: medicationsData,
        isLoading: isLoadingPatients || isLoadingMedications,
        isError: isErrorPatients || isErrorMedications
    };
};

export default useRoomData;