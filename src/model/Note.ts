export interface Note {
    id: number;
    patientId: number;
    content: string;
    canPatientRead: boolean;
}