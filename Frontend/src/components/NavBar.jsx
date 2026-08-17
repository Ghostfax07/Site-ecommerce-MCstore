// On importe le composant Link depuis react router dom
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';


function Navbar() {

  const {cartItems} = useContext(CartContext);
  const { token, logoutUser } = useContext(AuthContext);

    return (
      <nav className="bg-gray-800 p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-white text-2xl font-bold">Mc Store</h1>
          <ul className="flex space-x-6 items-center">
            <li>
              <Link
                to="/"
                className="text-gray-300 hover:text-white transition duration-300"
              >
                Accueil
              </Link>
            </li>
            <li>
              <Link
                to="/produits"
                className="text-gray-300 hover:text-white transition duration-300"
              >
                Produits
              </Link>
            </li>
            <li>
              <Link
                to="/panier"
                className="text-gray-300 hover:text-white transition duration-300"
              >
                Panier ({cartItems.length})
              </Link>
            </li>

            {token ? (
              <li>
                <button
                  onClick={logoutUser}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition duration-300"
                >
                  Déconnexion
                </button>
              </li>
            ) : (
              <li>
                <Link
                  to="/login"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition duration-300"
                >
                  Connexion
                </Link>
              </li>
            )}
          </ul>
        </div>
      </nav>
    );
}
// exporter le composant.
export default Navbar;