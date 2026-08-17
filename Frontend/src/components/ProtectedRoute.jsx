import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  // On récupère le token depuis le contexte
  const { token } = useContext(AuthContext);

  // Si pas de token, on redirige vers /login
  // L'attribut 'replace' sert à effacer l'historique de navigation (pour que le bouton "Précédent" du navigateur ne ramène pas l'utilisateur sur la page protégée)
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Sinon, on affiche la page demandée
  return children;
}

export default ProtectedRoute;
