import { jwtDecode } from 'jwt-decode';

export interface User {
  username: string;
  role: 'CLIENT' | 'AGENT_GUICHET';
}

interface JWTPayload {
  sub: string;
  role: string;
  exp: number;
}

export const getToken = (): string | null => {
  return localStorage.getItem('token');
};

export const setToken = (token: string): void => {
  localStorage.setItem('token', token);
};

export const removeToken = (): void => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const decodeToken = (token: string): JWTPayload | null => {
  try {
    return jwtDecode<JWTPayload>(token);
  } catch {
    return null;
  }
};

export const getUser = (): User | null => {
  const token = getToken();
  if (!token) return null;

  const decoded = decodeToken(token);
  if (!decoded) return null;

  // Check if token is expired
  if (decoded.exp * 1000 < Date.now()) {
    removeToken();
    return null;
  }

  return {
    username: decoded.sub,
    role: decoded.role as 'CLIENT' | 'AGENT_GUICHET',
  };
};

export const isAuthenticated = (): boolean => {
  return getUser() !== null;
};

export const hasRole = (requiredRole: 'CLIENT' | 'AGENT_GUICHET'): boolean => {
  const user = getUser();
  return user?.role === requiredRole;
};

export const logout = (): void => {
  removeToken();
  window.location.href = '/login';
};
