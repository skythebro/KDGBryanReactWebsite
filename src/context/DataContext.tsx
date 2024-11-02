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
    fetchMedications: () => Promise<Medication[]>;
    fetchMedicationsByPatientId: (patientId: number) => Promise<Medication[]>;
    fetchPatients: () => Promise<Patient[]>;
    fetchPatientsByRoomId: (roomId: number) => Promise<Patient[]>;
    fetchPatientByNameAndUsername: (firstName: string, lastName: string, userName: string) => Promise<Patient[]>;
}

const DataContext = createContext<DataContextProps>({
    fetchDepartments: async () => [],
    fetchDepartmentById: async () => ({} as Department),
    fetchRooms: async () => [],
    fetchRoomsByDepartmentId: async () => [],
    fetchMedications: async () => [],
    fetchMedicationsByPatientId: async () => [],
    fetchPatients: async () => [],
    fetchPatientsByRoomId: async () => [],
    fetchPatientByNameAndUsername: async () => []
});

export default DataContext;