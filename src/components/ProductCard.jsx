import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext.jsx"

export default function ProductCard({product}){
    const {addTocart,cartItems}=useCart()// we can use the useCart hook to get the addTocart function from the CartContext and use it to add the product to the cart when the user clicks on the Add to cart button in this component and we can pass the product
    const productInCart=cartItems.find((item)=>item.id===product.id);
    const productQuantityLabel=productInCart ? `(${productInCart.quantity})`:"";
    return(
                        <div className="product-card" >
                            <img src={product.image} className="product-card-image" alt={product.name} />
                            <div className="product-card-content">
                                <h3 className="product-card-name">{product.name}</h3>
                                <p className="product-card-price">${product.price.toFixed(2)}</p>
                                <div className="product-card-actions">
                                    <Link to={`/products/${product.id}`} className="btn btn-secondary">View Details</Link>
                                    <button className="btn btn-primary" onClick={()=>addTocart(product.id)}>Add to cart{productQuantityLabel}</button>
                                </div>
                            </div>
                        </div>
    )
}