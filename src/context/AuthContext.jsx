import { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const email = localStorage.getItem("currentUserEmail");
        return email ? { email } : null;
    });

    function getUsers() {
        return JSON.parse(localStorage.getItem("users") || "[]");
    }

    function signup(email, password) {
        const users = getUsers();

        if (users.find((u) => u.email === email)) {
            return { success: false, error: "Email already exists" };
        }

        users.push({ email, password });
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUserEmail", email);
        setUser({ email });

        return { success: true };
    }

    function logIn(email, password) {
        const found = getUsers().find(
            (u) => u.email === email && u.password === password
        );

        if (!found) {
            return { success: false, error: "Invalid email or password" };
        }

        localStorage.setItem("currentUserEmail", email);
        setUser({ email });

        return { success: true };
    }

    function logout() {
        localStorage.removeItem("currentUserEmail");
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, signup, logIn, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(){
    const context = useContext(AuthContext);

    return context;
}