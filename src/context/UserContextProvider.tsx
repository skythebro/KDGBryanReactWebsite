import {ReactElement} from 'react';
import UserContext, {User} from './UserContext';
import useLocalStorage from '../hooks/useLocalStorage';

interface IWithChildren {
    children: ReactElement | ReactElement[];
}

export default function UserContextProvider({children}: IWithChildren) {
    const [user, setUser, removeUser] = useLocalStorage<User>('user', null);

    const login = (user: User) => setUser(user);
    const logout = () => removeUser();

    return (
        <UserContext.Provider value={{user, login, logout}}>
            {children}
        </UserContext.Provider>
    );
}