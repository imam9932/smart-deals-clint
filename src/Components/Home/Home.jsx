import React, { Suspense } from 'react';
import LattestProducts from '../LattestProducts/LattestProducts';

const latestProductsPromise=fetch('http://localhost:3000/latest-products').then(res=>res.json());

const Home = () => {
  return (
    <div>
      <h1>This is home</h1>
      <Suspense fallback={<div className='flex justify-center items-center'>
        <span className="loading loading-bars loading-xs"></span>
<span className="loading loading-bars loading-sm"></span>
<span className="loading loading-bars loading-md"></span>
<span className="loading loading-bars loading-lg"></span>
<span className="loading loading-bars loading-xl"></span>
      </div>}>
        <LattestProducts latestProductsPromise={latestProductsPromise}></LattestProducts>
      </Suspense>
    </div>
  );
};

export default Home;