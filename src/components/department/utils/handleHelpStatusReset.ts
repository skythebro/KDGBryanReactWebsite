import {Patient} from "../../../model/Patient.ts";
import {User} from "../../../context/UserContext.ts";
import {DataContextProps} from "../../../context/DataContext"; // Import the correct type

export const handleHelpStatusReset = async (
    patient: Patient | null,
    user: User | null,
    isNurseOrDoctor: boolean,
    dataContext: DataContextProps,
    setPatientNeedsHelp: (value: boolean) => void
) => {
    if (patient && user && isNurseOrDoctor) {
        await dataContext.fetchUpdatePatientHelpStatusById(patient.id, false);
        setPatientNeedsHelp(false);
    }
};