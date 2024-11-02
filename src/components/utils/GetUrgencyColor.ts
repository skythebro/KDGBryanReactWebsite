export const getUrgencyColor = (medicationTimes: string[]): string => {
    const now = new Date();
    const oneHour = 60 * 60 * 1000;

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

    if (closestTimeDifference > oneHour) {
        return 'green';
    } else if (closestTimeDifference > 0) {
        return 'orange';
    } else {
        return 'red';
    }
};