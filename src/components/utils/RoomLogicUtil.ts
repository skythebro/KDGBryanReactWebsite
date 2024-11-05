import {Patient} from "../../model/Patient.ts";
import {Room} from "../../model/Room.ts";
import {PatientMedication} from "../../model/PatientMedication.ts";
import {NavigateFunction} from "react-router-dom";
import {SettingsModel} from "../../model/SettingsModel.ts";


interface SharedLogicParams {
    user: any;
    patient: Patient | null;
    room: Room | null;
    medications: PatientMedication[];
    patientNeedsHelp: boolean;
    navigate: NavigateFunction;
    settings: SettingsModel;
}

export const getSharedLogic = ({
                                   user,
                                   patient,
                                   room,
                                   medications,
                                   patientNeedsHelp,
                                   navigate,
                                   settings
                               }: SharedLogicParams) => {
    const handleViewProfile = () => {
        navigate(`/profile/${patient?.id}`);
    };

    const medicationTimes = medications.map(med => med.dagelijksTijdstipVanToediening);
    let urgencyColor = settings.warningColorFar;
    if (user && (user.role === 'nurse' || user.role === 'doctor')) {
        urgencyColor = medications.length > 0 ? getUrgencyColor(medicationTimes, settings) : settings.warningColorFar;
    }

    const borderColor = !user || (user.role !== 'nurse' && user.role !== 'doctor')
        ? room?.patientId ? 'grey' : 'green'
        : patientNeedsHelp ? 'red' : room?.patientId ? urgencyColor : 'green';

    return {handleViewProfile, borderColor};
};

const getUrgencyColor = (medicationTimes: string[], settings: SettingsModel): string => {
    const now = new Date();
    const closeThreshold = settings.medicationWarningThresholds.close * 60 * 1000;
    const farThreshold = settings.medicationWarningThresholds.far * 60 * 1000;

    let closestTimeDifference = Infinity;

    medicationTimes.forEach(medicationTime => {
        const medicationDate = new Date();
        const [hours, minutes] = medicationTime.split(':').map(Number);
        medicationDate.setHours(hours, minutes, 0, 0);

        const timeDifference = medicationDate.getTime() - now.getTime();
        if (timeDifference < closestTimeDifference) {
            closestTimeDifference = timeDifference;
        }
    });

    if (closestTimeDifference > farThreshold) {
        return settings.warningColorFar;
    } else if (closestTimeDifference > closeThreshold) {
        return settings.warningColorMid;
    } else {
        return settings.warningColorClose;
    }
};