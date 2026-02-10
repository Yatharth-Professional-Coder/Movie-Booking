import { createContext, useContext, useState } from 'react';
import { getStoredUser, setStoredUser, removeStoredUser, loginUser as loginUserUtil, registerUser as registerUserUtil } from '../utils/storageUtils';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => getStoredUser());
    const [loading] = useState(false);

    const login = (email, password) => {
        try {
            const userData = loginUserUtil(email, password);
            setUser(userData);
            setStoredUser(userData);
            return { success: true };
        } catch (error) {
            return { success: false, message: error.message };
        }
    };

    const register = (userData) => {
        try {
            const newUser = registerUserUtil(userData);
            // Automatically login after register
            setUser(newUser);
            setStoredUser(newUser);
            return { success: true };
        } catch (error) {
            return { success: false, message: error.message };
        }
    };

    const logout = () => {
        setUser(null);
        removeStoredUser();
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
