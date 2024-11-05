import {Patient} from "../../model/Patient.ts";
import {Room} from "../../model/Room.ts";
import {Medication} from "../../model/Medication.ts";
import {getUrgencyColor} from "./GetUrgencyColor.ts";
import {NavigateFunction} from "react-router-dom";

interface SharedLogicParams {
    user: any;
    patient: Patient | null;
    room: Room | null;
    medications: Medication[];
    patientNeedsHelp: boolean;
    navigate: NavigateFunction;
}

export const getSharedLogic = ({user, patient, room, medications, patientNeedsHelp, navigate}: SharedLogicParams) => {
    const handleViewProfile = () => {
        navigate(`/profile/${patient?.id}`);
    };

    const medicationTimes = medications.map(med => med.dagelijksTijdstipVanToediening);
    let urgencyColor = 'green';
    if (user && (user.role === 'nurse' || user.role === 'doctor')) {
        urgencyColor = medications.length > 0 ? getUrgencyColor(medicationTimes) : 'green';
    }

    const borderColor = !user || (user.role !== 'nurse' && user.role !== 'doctor')
        ? room?.patientId ? 'orange' : 'green'
        : patientNeedsHelp ? 'red' : room?.patientId ? urgencyColor : 'green';

    return {handleViewProfile, borderColor};
};