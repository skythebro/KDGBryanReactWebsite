import {ReactElement} from 'react';
import {getDepartmentById, getDepartments} from '../services/DepartmentsService';
import {
    addPatientToRoom,
    getRoomById,
    getRoomByPatientId,
    getRooms,
    getRoomsByDepartmentId,
    removePatientFromRoom
} from '../services/RoomsService';
import {
    getMedications,
    getMedicationsByPatientId,
    removeMedication,
    updateMedicationAdministered
} from '../services/MedicationsService';
import {
    addPatient,
    getPatientById,
    getPatientByNameAndUsername,
    getPatients,
    getPatientsByRoomId,
    getPatientsWithoutRoom,
    removePatient,
    updatePatient,
    updatePatientHelpStatusById,
    updatePatientHelpStatusByUserName
} from '../services/PatientsService';
import DataContext from './DataContext';
import {Department} from '../model/Department';
import {Patient} from '../model/Patient';
import {Room} from '../model/Room';

interface IWithChildren {
    children: ReactElement | ReactElement[];
}

export default function DataContextProvider({children}: IWithChildren) {
    const fetchDepartments = async () => {
        try {
            return await getDepartments();
        } catch (error) {
            console.error('Error fetching departments:', error);
            return [];
        }
    };

    const fetchDepartmentById = async (id: number) => {
        try {
            return await getDepartmentById(id);
        } catch (error) {
            console.error('Error fetching department by id:', error);
            return {} as Department;
        }
    };

    const fetchRooms = async () => {
        try {
            return await getRooms();
        } catch (error) {
            console.error('Error fetching rooms:', error);
            return [];
        }
    };

    const fetchRoomById = async (roomId: number) => {
        try {
            return await getRoomById(roomId);
        } catch (error) {
            console.error('Error fetching room by id:', error);
            return {} as Room;
        }
    }

    const fetchRoomsByDepartmentId = async (departmentId: number) => {
        try {
            return await getRoomsByDepartmentId(departmentId);
        } catch (error) {
            console.error('Error fetching rooms by department id:', error);
            return [];
        }
    };

    const fetchRoomByPatientId = async (patientId: number) => {
        try {
            return await getRoomByPatientId(patientId);
        } catch (error) {
            console.error('Error fetching room by patient id:', error);
            return {} as Room;
        }
    }

    const fetchMedications = async () => {
        try {
            return await getMedications();
        } catch (error) {
            console.error('Error fetching medications:', error);
            return [];
        }
    };

    const fetchMedicationsByPatientId = async (patientId: number) => {
        try {
            return await getMedicationsByPatientId(patientId);
        } catch (error) {
            console.error('Error fetching medications by patient id:', error);
            return [];
        }
    };

    const fetchUpdateMedicationAdministered = async (medicationId: number) => {
        try {
            return await updateMedicationAdministered(medicationId);
        } catch (error) {
            console.error('Error updating administered medication:', error);
            return;
        }
    }

    const fetchRemoveMedication = async (medicationId: number) => {
        try {
            return await removeMedication(medicationId);
        } catch (error) {
            console.error('Error removing medication:', error);
            return;
        }
    }

    const fetchPatients = async () => {
        try {
            return await getPatients();
        } catch (error) {
            console.error('Error fetching patients:', error);
            return [];
        }
    };

    const fetchPatientsByRoomId = async (roomId: number) => {
        try {
            return await getPatientsByRoomId(roomId);
        } catch (error) {
            console.error('Error fetching patient by room id:', error);
            return [];
        }
    };

    const fetchPatientByNameAndUsername = async (firstName: string, lastName: string, userName: string): Promise<Patient> => {
        try {
            return await getPatientByNameAndUsername(firstName, lastName, userName);
        } catch (error) {
            console.error('Error fetching patient by name:', error);
            return {} as Patient;
        }
    };

    const fetchUpdatePatientHelpStatusByUserName = async (userName: string, helpNeeded: boolean): Promise<Patient> => {
        try {
            return await updatePatientHelpStatusByUserName(userName, helpNeeded);
        } catch (error) {
            console.error('Error updating patient help status:', error);
            return {} as Patient;
        }
    }

    const fetchUpdatePatientHelpStatusById = async (patientId: number, helpNeeded: boolean): Promise<Patient> => {
        try {
            return await updatePatientHelpStatusById(patientId, helpNeeded);
        } catch (error) {
            console.error('Error updating patient help status:', error);
            return {} as Patient;
        }
    }

    const fetchUpdatePatient = async (patient: Patient): Promise<Patient> => {
        try {
            return await updatePatient(patient);
        } catch (error) {
            console.error('Error updating patient:', error);
            return {} as Patient;
        }
    }

    const fetchPatientById = async (patientId: number): Promise<Patient> => {
        try {
            return await getPatientById(patientId);
        } catch (error) {
            console.error('Error fetching patient by name:', error);
            return {} as Patient;
        }
    };

    const fetchRemovePatient = async (patientId: number): Promise<void> => {
        try {
            await removePatient(patientId);
        } catch (error) {
            console.error('Error removing patient:', error);
        }
    }

    const fetchRemovePatientFromRoom = async (roomId: number): Promise<void> => {
        try {
            await removePatientFromRoom(roomId);
        } catch (error) {
            console.error('Error removing patient from room:', error);
        }
    }

    const fetchAddPatientToRoom = async (patientId: number, roomId: number): Promise<void> => {
        try {
            await addPatientToRoom(patientId, roomId);
        } catch (error) {
            console.error('Error adding patient to room:', error);
        }
    }

    const fetchAddPatient = async (patient: Patient): Promise<Patient> => {
        try {
            return await addPatient(patient);
        } catch (error) {
            console.error('Error adding patient:', error);
            return {} as Patient;
        }
    };

    const fetchPatientsWithoutRoom = async (): Promise<Patient[]> => {
        try {
            return await getPatientsWithoutRoom();
        } catch (error) {
            console.error('Error fetching patients without room:', error);
            return [];
        }
    }

    return (
        <DataContext.Provider value={{
            fetchDepartments,
            fetchDepartmentById,
            fetchRooms,
            fetchRoomById,
            fetchRoomsByDepartmentId,
            fetchRoomByPatientId,
            fetchMedications,
            fetchMedicationsByPatientId,
            fetchUpdateMedicationAdministered,
            fetchRemoveMedication,
            fetchPatients,
            fetchPatientsByRoomId,
            fetchPatientByNameAndUsername,
            fetchUpdatePatientHelpStatusByUserName,
            fetchUpdatePatientHelpStatusById,
            fetchUpdatePatient,
            fetchPatientById,
            fetchRemovePatient,
            fetchRemovePatientFromRoom,
            fetchAddPatientToRoom,
            fetchAddPatient,
            fetchPatientsWithoutRoom
        }}>
            {children}
        </DataContext.Provider>
    );
}

export {DataContext};