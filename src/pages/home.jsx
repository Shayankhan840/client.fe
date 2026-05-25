import React, { use, useContext, useEffect, useState } from "react";
import Card from "../components/card";
import { SearchContext } from "../context/searchContext";
import { CartContext } from "../context/CartContext";
import { getProducts } from "../services/getProducts";
import Loader from "../components/loader";
import NotificationPopup from '../components/notificationPopup'

const Home = () => {

   const { search } = useContext(SearchContext);
   const { notification } = useContext(CartContext)

   const [products, setProducts] = useState([]);
   const [loading, setloading] = useState(true);


   useEffect(() => {

      getProducts().then((data) => {
         setProducts(data.data);
      }).catch((err) => {
         console.log(err);
      }).finally(() => {
         setloading(false);
      });
   }, []);

   const filterProducts = products.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
   );

   return (
      <>
         {notification && (
            <NotificationPopup message={notification} />
         )}
         {loading ? (<Loader />) :
            (
               < div className="main pt-22 lg:pt-0 px-5" >

                  <div className="pt-25 px-2 flex flex-wrap justify-between gap-4">

                     {filterProducts.map((product) => (
                        <Card
                           key={product.id}
                           title={product.title}
                           price={product.price}
                           detail={product.detail}
                           id={product.id}
                           img={product.img}
                        />
                     ))}

                  </div>

               </div >
            )}
      </>
   );
};

export default Home;