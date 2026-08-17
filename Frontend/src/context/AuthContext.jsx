import { createContext, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // 1. Au chargement on regarde si le localstorage a un token.
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  //2. la fonction pour se connecter
  const loginUser = async (username, password) => {
    try {
      // On envoie les identifiants à Django
      const response = await axios.post("http://127.0.0.1:8000/api/token/", {
        username,
        password,
      });

      //On recupère le token d'acces
      const accesToken = response.data.access;

      // On le mets dans le state et dans le localeStorage
      setToken(accesToken);
      localStorage.setItem("token", accesToken);
      return true; // Pour dire à la page de connexion que ça marche
    } catch (error) {
      console.error("Erreur de connexion !", error);
      return false;
    }
  };

  // Fonction pour se deconnecter
  const logoutUser = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ token, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};
