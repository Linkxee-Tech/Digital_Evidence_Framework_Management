// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sample user accounts
  const users = [
    {
      id: 1,
      username: 'admin',
      password: 'admin123',
      name: 'System Administrator',
      role: 'admin',
      email: 'admin@cyberevidence.com'
    },
    {
      id: 2,
      username: 'investigator1',
      password: 'inv111',
      name: 'Solomon John',
      role: 'investigator',
      email: 'solomon.john@cyberevidence.com'
    },
    {
      id: 3,
      username: 'investigator2',
      password: 'inv122',
      name: 'Ahmad Lawal',
      role: 'investigator',
      email: 'ahmad.lawal@cyberevidence.com'
    },
    {
      id: 4,
      username: 'investigator3',
      password: 'inv133',
      name: 'Mike Davis',
      role: 'investigator',
      email: 'mike.davis@cyberevidence.com'
    },
    {
      id: 5,
      username: 'manager',
      password: 'mgr123',
      name: 'Ibrahim Isa',
      role: 'manager',
      email: 'ibrahim.isa@cyberevidence.com'
    }
  ];

  useEffect(() => {
    // Check if user is logged in on app start
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const foundUser = users.find(
        u => u.username === username && u.password === password
      );
      
      if (foundUser) {
        // Remove password from user object before storing
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
        return { success: true, user: userWithoutPassword };
      } else {
        return { success: false, error: 'Invalid username or password' };
      }
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const logout = () => {
    console.log('Logging out user'); // Debug log
    setUser(null);
    localStorage.removeItem('user');
    // Force a page reload to clear any state
    window.location.href = '/login';
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Add to AuthContext.jsx login function for debugging
const login = async (username, password) => {
  console.log('Login attempt:', username); // Debug log
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = users.find(
      u => u.username === username && u.password === password
    );
    
    if (foundUser) {
      console.log('Login successful:', foundUser.name); // Debug log
      // Remove password from user object before storing
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    } else {
      console.log('Login failed: Invalid credentials'); // Debug log
      return { success: false, error: 'Invalid username or password' };
    }
  } catch (error) {
    console.log('Login error:', error); // Debug log
    return { success: false, error: 'Login failed. Please try again.' };
  }
};