import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Contexts/AuthContext';
import Swal from 'sweetalert2';

const Product = ({product}) => {
  const {user}=useContext(AuthContext)
  const {title,price_min,price_max,image,_id}=product
  const [bids,setBids]=useState([]);

  // for details
  const bidModalRef=useRef(null);

  useEffect(()=>{
    fetch(`http://localhost:3000/products/bids/${_id}`)
    .then(res=>res.json())
    .then(data=>{
      console.log('bids for this product',data)
      setBids(data);
    })
  },[_id])

  const handleBidModalOpen=()=>{
    bidModalRef.current.showModal();
  };

  const handleBidSubmit=(e)=>{
e.preventDefault();
const name=e.target.name.value;
const email=e.target.email.value;
const bid=e.target.bid.value;
console.log(name,email,bid,_id);
const newBid={
  product: _id,
  buyer_name:name,
  buyer_email:email,
  bid_price:bid,
  buyer_image: user?.photoURL,
  status:"pending"
}

fetch('http://localhost:3000/bids',{
  method:"POST",
  headers:{
    "content-type":"application/json"
  },
  body:JSON.stringify(newBid)
})
.then(res=>res.json())
.then(data=>{
  if(data.insertedId){
    bidModalRef.current.close();
    Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your bid has been placed ",
  showConfirmButton: false,
  timer: 1500
});

// add the new bid to the state
newBid._id=data.insertedId;
const newBids=[...bids,newBid];
newBids.sort((a,b)=>b.bid_price-a.bid_price);
setBids(newBids);
  }
})
  }
  
  return (
    <div className="card bg-base-100  shadow-sm border border-orange-300">
  <figure>
    <img
      src= {image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title"> {title}</h2>
    <p>Price $ {price_min} - {price_max} </p>
    <div className="card-actions justify-end">
      <Link to={`/productsDetails/${product._id}`} className="btn border-purple-400 w-full mt-3"> View Details</Link>
      <button onClick={handleBidModalOpen} className='btn w-full btn-primary'>I want to Buy this product</button>

      {/* Open the modal using document.getElementById('ID').showModal() method */}
<button className="btn" onClick={()=>document.getElementById('my_modal_5').showModal()}>open modal</button>
<dialog ref={bidModalRef} id="my_modal_5" className="modal modal-bottom sm:modal-middle">
  <div className="modal-box">
    <h3 className="font-bold text-lg">Hello!</h3>
    <p className="py-4">Press ESC key or click the button below to close</p>
    <form onSubmit={handleBidSubmit} >
       <fieldset className="fieldset">
        {/* name */}
          <label className="label">Name</label>
          <input type="name" name='name' className="input" readOnly defaultValue={user?.displayName || ''} />
        {/* email*/}
          <label className="label">email</label>
          <input type="email" name='email' className="input" readOnly defaultValue={user?.email || ''} />
          {/* bid amount */}
          <label className="label">Bid</label>
          <input type="text" className="input" placeholder="Your Bid" name='bid' />
           
          <button className="btn btn-neutral mt-4">Make Your Bid</button>
        </fieldset>
    </form>
    <div className="modal-action">
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn">Close</button>
      </form>
    </div>
  </div>
</dialog>
    </div>
  {/* bids for this product */}
  <div>
    <h3>Bids for this Product : <span>{bids.length}</span></h3>

    <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>
           SL NO.
        </th>
        <th>Buyer Name</th>
        <th>Buyer Email</th>
        <th>Bid Price</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
     {
      bids.map((bid,index)=>
         <tr>
        <th>
          {index +1}
        </th>
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src= "https://img.daisyui.com/images/profile/demo/2@94.webp" />
              </div>
            </div>
            <div>
              <div className="font-bold"> {bid.buyer_name}</div>
              
            </div>
          </div>
        </td>
        <td>
          {bid.buyer_email}
           
        </td>
        <td>{bid.bid_price} $</td>
        <th>
          <button className="btn btn-ghost btn-xs">details</button>
        </th>
      </tr>
      )
     }
     
    </tbody>
     
  </table>
</div>
  </div>
  </div>
</div>
  );
};

export default Product;