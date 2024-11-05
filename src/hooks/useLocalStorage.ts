import localForage from 'localforage';
import {useEffect, useState} from 'react';

export default function useLocalStorage<T>(
    key: string,
    defaultValue: T
): [T, (v: T | ((prevValue: T) => T)) => void, () => void] {
    const [value, setValue] = useState<T>(defaultValue);

    useEffect(() => {
        const getValue = async () => {
            const storageValue = await localForage.getItem<T>(key);
            setValue(storageValue ?? defaultValue);
        };
        getValue();
    }, [key, defaultValue]);

    const setter = (newValue: T | ((prevValue: T) => T)) => {
        const valueToStore = newValue instanceof Function ? newValue(value) : newValue;
        if (valueToStore !== value) {
            localForage.setItem(key, valueToStore);
            setValue(valueToStore);
        }
    };

    const remove = () => {
        localForage.removeItem(key);
        setValue(defaultValue);
    };

    return [value, setter, remove];
}
