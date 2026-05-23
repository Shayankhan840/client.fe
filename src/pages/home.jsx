import React from 'react'
import { useContext } from 'react'
import products from '../mock/products'
import Card from '../components/card'
import { SearchContext } from '../context/searchContext'
const home = () => {
    const { search } = useContext(SearchContext);

    const filterProducts = products.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()))

    return (
      
            <div className='p-5 flex justify-between flex-wrap gap-4 mt-18'>

                {
                    filterProducts.map((product) => (
                        <Card key={product.id} title={product.title} price={product.price} detail={product.detail} id={product.id} img={product.img} />
                    ))
                },

            </div>
       
    )
}

export default home