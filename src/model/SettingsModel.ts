export interface SettingsModel {
    warningColorClose: string;
    warningColorMid: string;
    warningColorFar: string;
    medicationWarningThresholds: {
        close: number;
        far: number;
    };
    patientDataVisibility: {
        voornaamEnNaam: boolean;
        geboortedatum: boolean;
        geslacht: boolean;
        voorkeur_voeding: boolean;
        reden_van_opname: boolean;
    };
}