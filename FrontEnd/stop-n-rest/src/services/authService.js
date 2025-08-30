import api from './api';


const TOKEN_KEY = 'accessToken';

//LOGIN
const login = async ({ email, password }) => {
  const res = await api.post('/login', { email, password });

  
  const { token, ...userInfo } = res.data;

  sessionStorage.setItem(TOKEN_KEY, token);               // save JWT
  sessionStorage.setItem('userInfo', JSON.stringify(userInfo)); // (optional) cache user data

  return userInfo;
};

//REGISTER
const register = async ({ email, name, mobileNo, password, role }) => {
  await api.post('/register', {
    email,
    name,
    mobileNo,
    password,
    role,
  });
  
};

// LOGOUT 
const logout = () => {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem('userInfo');
};

// CURRENT USER INFO 
const getCurrentUser = () => {
  const token = sessionStorage.getItem(TOKEN_KEY);
  if (!token) return null;

  try {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    return { token, ...userInfo };
  } catch {
    return { token };
  }
};

export default { login, register, logout, getCurrentUser };
