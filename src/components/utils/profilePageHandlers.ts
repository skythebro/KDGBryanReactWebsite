import {
    useAddMedication,
    useRemoveMedication,
    useUpdateMedication,
    useUpdateMedicationAdministered
} from "../../hooks/usePatientMedications.ts";
import {useUpdatePatient} from "../../hooks/usePatients.ts";
import {Patient} from '../../model/Patient';
import {PatientMedication} from '../../model/PatientMedication.ts';

export const setupProfileHandlers = (patientId: number) => {
    const {mutate: updateMedicationAdministered} = useUpdateMedicationAdministered();
    const {mutate: removeMedication} = useRemoveMedication();
    const {mutate: updatePatient} = useUpdatePatient();
    const {mutate: addMedication} = useAddMedication(patientId);
    const {mutate: updateMedication} = useUpdateMedication(patientId);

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

    const handleAddMedication = async (newMedication: PatientMedication) => {
        addMedication(newMedication);
    };

    const handleUpdateMedication = async (updatedMedication: PatientMedication) => {
        updateMedication(updatedMedication);
    };

    return {
        handleMedicationAdministered,
        handleRemoveMedication,
        handleSavePatient,
        handleAddMedication,
        handleUpdateMedication
    };
};