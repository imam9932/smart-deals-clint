import React, { use } from 'react';
import Product from '../Product';

const LattestProducts = ({latestProductsPromise}) => {
  const products=use(latestProductsPromise);
   
  return (
    <div>
      <h1 className='font-bold text-3xl text-center'>Latest products</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 mx-auto w-11/12'>
      {products.map(product=> <Product key={product._id} product={product}></Product>)}
    </div>
    </div>
  );
};

export default LattestProducts;