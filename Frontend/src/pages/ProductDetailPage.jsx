import { useState, useEffect, useContext } from "react";
import axios from 'axios';
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetailPage() {
    //1. On récupère l'ID depuis l'url
    // "id" doit correspondre au nom qu'on va mettre dans la route
    const { id } = useParams();

    //2. State pour stocker le produit unique.
    // On met 'null' au début car on n'a pas encore les données.
    const [product, setproducts] = useState(null);

    const { addToCart } = useContext(CartContext);

    //3. Le useEffect et axios
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/products/${id}/`)
        .then(response => {
            console.log(response.data)
            setproducts(response.data)
        })
    }, [id]); //Mettre [id] dans le tableau des dépendances.

    //4. Pendant que les données chargent, product est 'null'.
    if (!product) {
        return <div>Chargement du produit...</div>;
    }

    // 5. Une fois les données chargées, on affiche la fiche !
   return (
     <div className="container mx-auto p-4">
       <div className="flex flex-col md:flex-row gap-8 mt-8">
         {/* Colonne de gauche : l'image */}
         <div className="md:w-1/2">
           <img
             src={`http://127.0.0.1:8000${product.image}`}
             alt={product.title}
             className="w-full rounded-lg shadow-md object-cover h-96"
           />
         </div>

         {/* Colonne de droite : les infos */}
         <div className="md:w-1/2 flex flex-col justify-center">
           <h2 className="text-3xl font-bold mb-4">{product.title}</h2>
           <p className="text-2xl text-blue-600 font-bold mb-4">
             {product.price} CFA
           </p>
           <p className="text-gray-600 mb-2">Stock : {product.stock}</p>
           <p className="text-gray-800 mb-6">{product.description}</p>

           <button
             onClick={() => addToCart(product)}
             className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded transition duration-300 w-full md:w-auto"
           >
             Ajouter au panier
           </button>
         </div>
       </div>
     </div>
   );
}

export default ProductDetailPage;