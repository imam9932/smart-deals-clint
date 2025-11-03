import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from './LayOuts/MainLayout.jsx';
import Home from './Components/Home/Home.jsx';
import AllProducts from './Components/AllProducts/AllProducts.jsx';
import AuthProvider from './Contexts/AuthProvider.jsx';
import Register from './Components/Register/Register.jsx';
import MyProducts from './Components/MyProducts/MyProducts.jsx';
import MyBids from './Components/MyBids/MyBids.jsx';
import ProductsDetails from './Components/ProductsDetails/ProductsDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element:  <MainLayout></MainLayout>,
    children:[
      {
        index:true,
        element:<Home></Home>
      },
      {
        path:'allProducts',
        element:<AllProducts></AllProducts>
      },
      {
        path:'register',
        element: <Register></Register>
      },
      {
        path:'myProducts',
        element:  <MyProducts></MyProducts>
      },
      {
        path:'myBids',
        element: <MyBids></MyBids>
      },
      {
        path:'productsDetails/:id',
        loader:({params})=>fetch(`http://localhost:3000/products/${params.id}`),
        element: <ProductsDetails></ProductsDetails>
      },
       
      
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
       <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
