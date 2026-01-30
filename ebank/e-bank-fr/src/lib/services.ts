import api from './api';

// Auth
export const login = async (username: string, password: string) => {
  const response = await api.post('/auth/login', { username, password });
  return response.data;
};

export const changePassword = async (oldPassword: string, newPassword: string) => {
  const response = await api.post('/auth/change-password', { oldPassword, newPassword });
  return response.data;
};

// Clients (Agent only)
export const createClient = async (clientData: {
  nom: string;
  prenom: string;
  numeroIdentite: string;
  dateNaissance: string;
  email: string;
  adressePostale: string;
}) => {
  const response = await api.post('/clients', clientData);
  return response.data;
};

export const getClients = async () => {
  const response = await api.get('/clients');
  return response.data;
};

// Accounts
export const createAccount = async (rib: string, numeroIdentite: string, solde: number) => {
  const response = await api.post('/accounts', { rib, numeroIdentite, solde });
  return response.data;
};

export const getAccounts = async () => {
  const response = await api.get('/accounts');
  return response.data;
};

// Operations
export const getOperations = async (rib: string, page: number = 0, size: number = 10) => {
  const response = await api.get('/operations', {
    params: { rib, page, size },
  });
  return response.data;
};

// Virements
export const createVirement = async (virementData: {
  ribSource: string;
  ribDestination: string;
  montant: number;
  motif: string;
}) => {
  const response = await api.post('/virements', virementData);
  return response.data;
};
