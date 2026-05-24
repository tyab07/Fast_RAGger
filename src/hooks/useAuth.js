import { useState, useCallback } from 'react';

const TOKEN_KEY = 'fastbot_token';
const USER_KEY = 'fastbot_user';

export const useAuth = () => {
    const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY));
    const [user, setUser] = useState(localStorage.getItem(USER_KEY));

    const login = useCallback((accessToken, username) => {
        localStorage.setItem(TOKEN_KEY, accessToken);
        localStorage.setItem(USER_KEY, username);
        setToken(accessToken);
        setUser(username);
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken(null);
        setUser(null);
    }, []);

    return {
        token,
        user,
        isAuthenticated: !!token,
        login,
        logout
    };
};
