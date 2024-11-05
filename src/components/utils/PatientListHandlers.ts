import {useAddPatient, useRemovePatient, useUpdatePatient} from "../../hooks/usePatients.ts";
import {Patient} from '../../model/Patient';

export const setupPatientHandlers = () => {
    const {mutate: addPatient} = useAddPatient();
    const {mutate: removePatient} = useRemovePatient();
    const {mutate: updatePatient} = useUpdatePatient();

    const handleAddPatient = async (
        newPatient: Patient
    ) => {
        addPatient(newPatient);
    };

    const handleRemovePatient = async (
        patientId: number
    ) => {
        const isConfirmed = window.confirm("Are you sure you want to remove this patient?");
        if (isConfirmed) {
            removePatient(patientId);
        }
    };

    const handleUpdatePatient = async (
        patient: Patient
    ) => {
        updatePatient(patient);
    };

    return {handleAddPatient, handleRemovePatient, handleUpdatePatient};
};