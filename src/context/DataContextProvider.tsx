import {ReactElement, useEffect, useState} from 'react';
import {Department} from '../model/Department';
import {Room} from '../model/Room';
import DataContext from './DataContext';
import {getDepartments} from '../services/DepartmentsService';
import {getRooms} from '../services/RoomsService';

interface IWithChildren {
    children: ReactElement | ReactElement[];
}

export default function DataContextProvider({children}: IWithChildren) {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);

    const fetchData = async () => {
        try {
            const departments = await getDepartments();
            setDepartments(departments);
            const rooms = await getRooms();
            setRooms(rooms);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const triggerFetch = () => {
        fetchData();
    };

    return (
        <DataContext.Provider value={{departments, rooms, triggerFetch}}>
            {children}
        </DataContext.Provider>
    );
};