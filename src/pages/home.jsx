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
        <div className="main pt-22 lg:pt-0 px-5">
            <div className=' pt-25
  px-2
  flex
  flex-wrap
  justify-between
  gap-4 
  '>

                {
                    filterProducts.map((product) => (
                        <Card key={product.id} title={product.title} price={product.price} detail={product.detail} id={product.id} img={product.img} />
                    ))
                },

            </div>
        </div>
    )
}

export default home