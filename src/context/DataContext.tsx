import {createContext} from 'react';
import {Department} from '../model/Department';
import {Room} from '../model/Room';
import {Medication} from '../model/Medication';
import {Patient} from '../model/Patient';

export interface DataContextProps {
    fetchDepartments: () => Promise<Department[]>;
    fetchDepartmentById: (id: number) => Promise<Department>;
    fetchRooms: () => Promise<Room[]>;
    fetchRoomsByDepartmentId: (departmentId: number) => Promise<Room[]>;
    fetchRoomByPatientId: (patientId: number) => Promise<Room>;
    fetchMedications: () => Promise<Medication[]>;
    fetchMedicationsByPatientId: (patientId: number) => Promise<Medication[]>;
    fetchUpdateMedicationAdministered: (medicationId: number) => Promise<void>;
    fetchRemoveMedication: (medicationId: number) => Promise<void>;
    fetchPatients: () => Promise<Patient[]>;
    fetchPatientsByRoomId: (roomId: number) => Promise<Patient[]>;
    fetchPatientByNameAndUsername: (firstName: string, lastName: string, userName: string) => Promise<Patient>;
    fetchUpdatePatientHelpStatusByUserName: (userName: string, helpNeeded: boolean) => Promise<Patient>;
    fetchUpdatePatientHelpStatusById: (patientId: number, helpNeeded: boolean) => Promise<Patient>;
    fetchPatientById: (patientId: number) => Promise<Patient>;

}

const DataContext = createContext<DataContextProps>({
    fetchDepartments: async () => [],
    fetchDepartmentById: async () => ({} as Department),
    fetchRooms: async () => [],
    fetchRoomsByDepartmentId: async () => [],
    fetchRoomByPatientId: async () => ({} as Room),
    fetchMedications: async () => [],
    fetchMedicationsByPatientId: async () => [],
    fetchUpdateMedicationAdministered: async () => {
    },
    fetchRemoveMedication: async () => {
    },
    fetchPatients: async () => [],
    fetchPatientsByRoomId: async () => [],
    fetchPatientByNameAndUsername: async () => ({} as Patient),
    fetchUpdatePatientHelpStatusByUserName: async () => ({} as Patient),
    fetchUpdatePatientHelpStatusById: async () => ({} as Patient),
    fetchPatientById: async () => ({} as Patient)
});

export default DataContext;