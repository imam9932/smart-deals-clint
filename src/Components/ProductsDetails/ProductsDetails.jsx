 
import { useLoaderData } from 'react-router';

const ProductsDetails = () => {
  const detail=useLoaderData();
  // console.log(detail);
  
  // const ProductsPromise=fetch('http://localhost:3000/products').then(res=>res.json());
  // const data=use(ProductsPromise)
  // console.log(data);
  return (
    <div>
      
    </div>
  );
};

export default ProductsDetails;