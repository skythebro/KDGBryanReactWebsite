import {useRemoveMedication, useUpdateMedicationAdministered} from "../../hooks/useMedications.ts";
import {useUpdatePatient} from "../../hooks/usePatients.ts";
import {Patient} from '../../model/Patient';

export const setupProfileHandlers = () => {
    const {mutate: updateMedicationAdministered} = useUpdateMedicationAdministered();
    const {mutate: removeMedication} = useRemoveMedication();
    const {mutate: updatePatient} = useUpdatePatient();

    const handleMedicationAdministered = async (medicationId: number) => {
        updateMedicationAdministered(medicationId);
    };

    const handleRemoveMedication = async (medicationId: number) => {
        const isConfirmed = window.confirm("Are you sure you want to remove this medication?");
        if (isConfirmed) {
            removeMedication(medicationId);
        }
    };

    const handleSavePatient = async (updatedPatient: Patient) => {
        updatePatient(updatedPatient);
    };

    return {handleMedicationAdministered, handleRemoveMedication, handleSavePatient};
};