import axios from 'axios';
import {PatientMedication} from '../model/PatientMedication';


export const getMedications = async (): Promise<PatientMedication[]> => {
    return await axios.get<PatientMedication[]>("/medications").then((res) => res.data);
};