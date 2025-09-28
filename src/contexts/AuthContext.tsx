import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Role = 'admin' | 'local' | 'user';

interface AuthUser {
	id: string;
	email: string;
	role: Role;
	name?: string;
}

interface AuthContextType {
	user: AuthUser | null;
	isAuthenticated: boolean;
	role: Role | null;
	signIn: (email: string, password: string, role: Role) => Promise<boolean>;
	signUp: (name: string, email: string, password: string, role: Role) => Promise<boolean>;
	signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [user, setUser] = useState<AuthUser | null>(null);

	useEffect(() => {
		const stored = localStorage.getItem('auth_user');
		if (stored) {
			setUser(JSON.parse(stored));
		}
	}, []);

	useEffect(() => {
		if (user) localStorage.setItem('auth_user', JSON.stringify(user));
		else localStorage.removeItem('auth_user');
	}, [user]);

	const signIn = async (email: string, password: string, role: Role) => {
		await new Promise(r => setTimeout(r, 500));
		if (!email || !password) return false;
		setUser({ id: Date.now().toString(), email, role, name: email.split('@')[0] });
		return true;
	};

	const signUp = async (name: string, email: string, password: string, role: Role) => {
		await new Promise(r => setTimeout(r, 700));
		if (!name || !email || !password) return false;
		setUser({ id: Date.now().toString(), email, role, name });
		return true;
	};

	const signOut = () => setUser(null);

	const value: AuthContextType = useMemo(() => ({
		user,
		isAuthenticated: !!user,
		role: user?.role ?? null,
		signIn,
		signUp,
		signOut
	}), [user]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error('useAuth must be used within AuthProvider');
	return ctx;
};

