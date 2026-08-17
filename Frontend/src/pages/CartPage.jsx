import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom"; // N'oublie pas d'importer Link

function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0,
  );

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-8">Mon Panier</h2>

      {cartItems.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Votre panier est vide.</p>
          <Link
            to="/produits"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Voir les produits
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4 max-w-3xl mx-auto">
          {cartItems.map((item, index) => (
            // Une ligne par produit
            <div
              key={index}
              className="flex items-center gap-4 border-b pb-4 shadow-sm rounded p-4 bg-white"
            >
              <img
                src={`http://127.0.0.1:8000${item.image}`}
                alt={item.title}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-grow">
                <h4 className="text-lg font-semibold">{item.title}</h4>
                <p className="text-gray-600">Quantité : {item.quantity}</p>
                <p className="text-blue-600 font-bold">
                  {item.price * item.quantity} CFA
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition duration-300"
              >
                Supprimer
              </button>
            </div>
          ))}

          {/* Le bas du panier avec le total */}
          <div className="flex justify-between items-center mt-4">
            <button
              onClick={clearCart}
              className="bg-gray-800 hover:bg-black text-white px-4 py-2 rounded transition duration-300"
            >
              Vider le panier
            </button>
            <h3 className="text-2xl font-bold">Total : {total} CFA</h3>
          </div>

          {/* Bouton de paiement (pour plus tard) */}
          <button className="bg-green-600 hover:bg-green-700 text-white text-xl font-bold py-3 rounded mt-4 transition duration-300">
            Passer la commande
          </button>
        </div>
      )}
    </div>
  );
}

export default CartPage;
