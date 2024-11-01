import {ReactElement, useState} from 'react';
import UserContext, {User} from './UserContext';

interface IWithChildren {
    children: ReactElement | ReactElement[];
}

export default function UserContextProvider({children}: IWithChildren) {
    const [user, setUser] = useState<User | null>(null);

    const login = (user: User) => setUser(user);
    const logout = () => setUser(null);

    return (
        <UserContext.Provider value={{user, login, logout}}>
            {children}
        </UserContext.Provider>
    );
};

