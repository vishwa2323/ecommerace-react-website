import {useParams} from "react-router-dom"
import { useEffect, useState } from "react"
import { getProductById } from "../data/products";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx"
export default function ProductDetails(){
    const {id}=useParams()// we can use the useParams hook to get the id parameter from the url and use it to fetch the product details from the server or from the products array in the Home component and display it in this component
    const navigate = useNavigate();
    const[product,setProduct]=useState(null);
    const {addTocart,cartItems}=useCart()// we can use the useCart hook to get the addTocart function from the CartContext and use it to add the product to the cart when the user clicks on the Add to cart button in this component and we can pass the product


    useEffect(()=>{
        const foundProduct=getProductById(id);
        console.log(foundProduct)
        if(foundProduct)
         setProduct(foundProduct)
       else{
        navigate("/");
        return;
    }
},[id]); //why did we added the id in the dependency array of the useEffect hook because we want to refetch the product details whenever the id parameter in the url changes and we want to update the product state with the new product details 
    
    if(!product){
        return <div className="page"><div className="container"><p>Loading...</p></div></div>
    }// we can show a loading message while we are fetching the product details from the server or from the products array in the Home component and we can return early from the component if the product details are not available yet to avoid rendering the rest of the component with undefined product details which can cause errors
    const productInCart=cartItems.find((item)=>item.id===product.id);
    const productQuantityLabel=productInCart ? `(${productInCart.quantity})`:"";
    return(
        
        
        <div className="page">
            <div className="container">
                <div className="product-detail">
                    <div className="product-detail-image">
                        <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-detail-content">
                        <h1 className="product-detail-name">{product.name}</h1>
                        <p className="product-detail-description">{product.description}</p>
                        <p className="product-detail-price">${product.price.toFixed(2)}</p>
                        <button className="btn btn-primary" onClick={()=>addTocart(product.id)}>Add to cart{productQuantityLabel}</button>
                    </div>
                </div>
            </div>
        </div>
    )
}