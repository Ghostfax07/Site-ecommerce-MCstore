import { createContext, useState } from "react";

// 1. On crée le contexte
export const CartContext = createContext();

// 2. Le composant Provider qui va envelopper l'app
export const CartProvider = ({ children }) => {
  // 3. Le state global du panier (un tableau vide au départ)
  const [cartItems, setCartItems] = useState([]);

  // 4. La fonction pour ajouter un produit au panier
  const addToCart = (product) => {
    //1. Est ce que le produit est déja dans le panier ?
    // On cherche si l'id du produit ajouté correspond à celui ou non dans le panier.
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      //2. Si oui, on mappe le panier pour augmenter la quantité de ce produit.
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        ),
      );
    } else {
      // 3. Si non, on l'ajoute avec une quantité de 1
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    // setCartItems([...cartItems, product]);
    console.log("Produit ajouté !", product);
  };

  // Fonction de supression d'un produit.
  const removeFromCart = (product) => {
    setCartItems(cartItems.filter(item => item.id !== product.id));
  };

  // Fonction pour vider tout le panier.
  const clearCart = () => {
    setCartItems([]);
  };

  // 5. On retourne le Provider avec les valeurs qu'on veut partager
  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
