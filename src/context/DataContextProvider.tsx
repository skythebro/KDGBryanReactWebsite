import {ReactElement} from 'react';
import {getDepartmentById, getDepartments} from '../services/DepartmentsService';
import {getRoomByPatientId, getRooms, getRoomsByDepartmentId} from '../services/RoomsService';
import {
    getMedications,
    getMedicationsByPatientId,
    removeMedication,
    updateMedicationAdministered
} from '../services/MedicationsService';
import {
    getPatientById,
    getPatientByNameAndUsername,
    getPatients,
    getPatientsByRoomId,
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

    const fetchPatientById = async (patientId: number): Promise<Patient> => {
        try {
            return await getPatientById(patientId);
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

    return (
        <DataContext.Provider value={{
            fetchDepartments,
            fetchDepartmentById,
            fetchRooms,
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
            fetchPatientById
        }}>
            {children}
        </DataContext.Provider>
    );
}

export {DataContext};