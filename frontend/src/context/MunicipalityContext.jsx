import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const MunicipalityContext = createContext(null);

export const MunicipalityProvider = ({ children }) => {
  const { user } = useAuth();
  const [selectedMunicipality, setSelectedMunicipality] = useState(() => {
    return localStorage.getItem('statitude_municipality') || 'ALL';
  });

  useEffect(() => {
    if (user?.municipality && selectedMunicipality === 'ALL') {
      setSelectedMunicipality(user.municipality);
    }
  }, [user]);

  const changeMunicipality = (code) => {
    setSelectedMunicipality(code);
    localStorage.setItem('statitude_municipality', code);
  };

  return (
    <MunicipalityContext.Provider
      value={{
        selectedMunicipality,
        changeMunicipality,
      }}
    >
      {children}
    </MunicipalityContext.Provider>
  );
};

export const useMunicipality = () => {
  const context = useContext(MunicipalityContext);
  if (!context) {
    throw new Error('useMunicipality must be used within a MunicipalityProvider');
  }
  return context;
};

export default MunicipalityContext;
