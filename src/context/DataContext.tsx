import {createContext} from 'react';
import {Department} from '../model/Department';
import {Room} from '../model/Room';

interface DataContextProps {
    departments: Department[] | null;
    rooms: Room[] | null;
    triggerFetch: () => void;
}

const DataContext = createContext<DataContextProps>({
    departments: null,
    rooms: null,
    triggerFetch: () => {
    }
});

export default DataContext;