import {PatientMedication} from "../../../model/PatientMedication.ts";

const validateMedication = (medication: PatientMedication, setErrors: (errors: {
    [key: string]: string
}) => void): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!medication.type.trim()) {
        newErrors.type = 'Type is required';
    }
    if (isNaN(medication.hoeveelheid) || medication.hoeveelheid <= 0) {
        newErrors.hoeveelheid = 'Amount must be a positive number';
    }
    if (!medication.dagelijksTijdstipVanToediening.trim()) {
        newErrors.dagelijksTijdstipVanToediening = 'Daily Time of Administration is required';
    }
    if (medication.reden && medication.reden.trim().length > 50) {
        newErrors.reden = 'Reason is too long!';
    }
    if (medication.laatstEffectiefToegediend && isNaN(Date.parse(medication.laatstEffectiefToegediend))) {
        newErrors.laatstEffectiefToegediend = 'Invalid date for Last Effectively Administered';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};

export default validateMedication;