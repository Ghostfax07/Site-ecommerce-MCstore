import { useState, useEffect } from "react";
import axios from 'axios';
import { Link } from "react-router-dom";

function ProductsPage() {
    // 1.Creer un state pour stocker les produits
    const [products, setproducts] = useState([]);

    //2.On utilise UseEffect pour faire la requete quand la page se charge
    useEffect(() => {
        //3. On utilise axios.get pour interroger notre API django
        axios.get('http://127.0.0.1:8000/api/products/')
            .then(response => {
                //4.Si ca marche on mets a jour le state avce les donnees recues
                //les donnes sont toujours dabs response.data avec axios
                console.log(response.data);//pour voir ce qu'on recoit dans la console.
                setproducts(response.data);
            })
            .catch(error => {
                console.error("Erreur lors de la récupération des produits", error);
            });
    }, []);// Le tableau vide a la fin signifie "execute ca une seule fois au montage"

return (
  <div className='container mx-auto p-4'>
    <h2 className="text-3x1 font-bold text-center my-8">Nos Produits</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap:6">
      {products.map((product) => (
        <Link to={`/produits/${product.id}`} className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow:hidden" key={product.id}>
         <h3 className="text-lg font-semibold mb-2 p-4">{product.title}</h3>
          <img
            src={`http://127.0.0.1:8000${product.image}`}
            alt={product.title}
            className="w-full h-48 object-cover"
          />
          <p className="text-gray-700 font-bold p-4">{product.price} CFA</p>
        </Link>
      ))}
    </div>
  </div>
);

}

export default ProductsPage;