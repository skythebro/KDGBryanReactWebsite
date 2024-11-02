import {createContext} from 'react';

export interface User {
    userName: string;
    firstName: string;
    lastName: string;
    role: 'patient' | 'nurse' | 'doctor' | null;
}

interface UserContextProps {
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
}

const UserContext = createContext<UserContextProps>({
    user: null,
    login: () => {
    },
    logout: () => {
    },
});

export default UserContext;