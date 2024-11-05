export interface Patient {
    id: number;
    gebruikersnaam: string;
    voornaam: string;
    naam: string;
    email: string;
    telefoonnummer: string;
    adres: string;
    rijksregisternummer: string;
    geboortedatum: string;
    geslacht: string;
    voorkeurVoeding: string;
    redenVanOpname: string;
    hulpNodig: boolean;
    opmerkingen: string;
}