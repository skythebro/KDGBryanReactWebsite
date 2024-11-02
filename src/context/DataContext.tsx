import {createContext} from 'react';
import {Department} from '../model/Department';
import {Room} from '../model/Room';
import {Medication} from '../model/Medication';
import {Patient} from '../model/Patient';

export interface DataContextProps {
    fetchDepartments: () => Promise<Department[]>;
    fetchDepartmentById: (id: number) => Promise<Department>;
    fetchRooms: () => Promise<Room[]>;
    fetchRoomById: (roomId: number) => Promise<Room>;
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
    fetchUpdatePatient: (patient: Patient) => Promise<Patient>;
    fetchRemovePatient: (patientId: number) => Promise<void>;
    fetchRemovePatientFromRoom: (roomId: number) => Promise<void>;
    fetchAddPatientToRoom: (patientId: number, roomId: number) => Promise<void>;
    fetchAddPatient: (patient: Patient) => Promise<Patient>;
    fetchPatientsWithoutRoom: () => Promise<Patient[]>;
}

const DataContext = createContext<DataContextProps>({
    fetchDepartments: async () => [],
    fetchDepartmentById: async () => ({} as Department),
    fetchRooms: async () => [],
    fetchRoomById: async () => ({} as Room),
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
    fetchPatientById: async () => ({} as Patient),
    fetchUpdatePatient: async () => ({} as Patient),
    fetchRemovePatient: async () => {
    },
    fetchRemovePatientFromRoom: async () => {
    },
    fetchAddPatientToRoom: async () => {
    },
    fetchAddPatient: async () => ({} as Patient),
    fetchPatientsWithoutRoom: async () => []
});

export default DataContext;