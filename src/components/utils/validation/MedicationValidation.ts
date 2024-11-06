import {z} from 'zod';
import {PatientMedication} from '../../../model/PatientMedication.ts';

const medicationSchema = z.object({
    type: z.string().min(1, 'Type is required'),
    hoeveelheid: z.number().positive('Amount must be a positive number'),
    dagelijksTijdstipVanToediening: z.string().min(1, 'Daily Time of Administration is required'),
    reden: z.string().max(50, 'Reason is too long!').optional(),
    laatstEffectiefToegediend: z.string().optional().refine(
        (date) => !date || !isNaN(Date.parse(date)),
        'Invalid date for Last Effectively Administered'
    ),
});

const validateMedication = (medication: PatientMedication, setErrors: (errors: {
    [key: string]: string
}) => void): boolean => {
    const result = medicationSchema.safeParse(medication);

    if (!result.success) {
        const newErrors: { [key: string]: string } = {};
        result.error.errors.forEach((error) => {
            if (error.path.length > 0) {
                newErrors[error.path[0]] = error.message;
            }
        });
        setErrors(newErrors);
        return false;
    }

    setErrors({});
    return true;
};

export default validateMedication;