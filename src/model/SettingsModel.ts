export interface SettingsModel {
    warningColorClose: string;
    warningColorMid: string;
    warningColorFar: string;
    defaultColor: string;
    emptyColor: string;
    lowColor: string;
    goodColor: string;
    medicationWarningThresholds: {
        close: number;
        mid: number;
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