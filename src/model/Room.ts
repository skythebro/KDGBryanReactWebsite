export interface Room {
    id: number;
    name: string;
    type: string;
    coordinates: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    departmentId: number;
    patientId?: number;
}