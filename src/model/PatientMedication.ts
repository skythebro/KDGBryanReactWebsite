export interface PatientMedication {
    id: number;
    patientId: number;
    type: string;
    hoeveelheid: number;
    dagelijksTijdstipVanToediening: string;
    reden?: string;
    laatstEffectiefToegediend?: string;
}