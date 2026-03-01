import { createContext, useState ,useContext} from "react";
import { getProductById } from "../data/products";
import { set } from "react-hook-form";

const CartContext=createContext(null);

export default function CartProvider({children}){

    const [cartItems,setCartItems]=useState([]);// we will store the cart items in local storage to persist the cart state even after refreshing the page id:2 quantity 4

    function addTocart(ProductId){
         const existing=cartItems.find((item)=>item.id===ProductId)
         if(existing){
            // we need to update the quantity of the existing item in the cart items array and we should not mutate the state directly by changing the quantity property of the existing item object because it can cause unexpected behavior and bugs in the application and we should always use the setCartItems function to update the cart items state to ensure that the component re-renders correctly and the state is updated in an immutable way which is a best practice in react development
            const currentQuantity=existing.quantity;
            const updatedCartItems=cartItems.map((item)=> item.id===ProductId ? {id:ProductId,quantity:currentQuantity+1} : item)
            setCartItems(updatedCartItems)
         }else{
            //cartItems.push({id:ProductId,quantity:1}) we cant  do this beacuse we are changinh the state directly which is not recommended in react because it can cause unexpected behavior and bugs in the application and we should always use the setCartItems function to update the cart items state to ensure that the component re-renders correctly and the state is updated in an immutable way which is a best practice in react development
            setCartItems([...cartItems,{id:ProductId,quantity:1}])

         }

    }
    function removeFromCart(productId){
      setCartItems(cartItems.filter(item=> item.id!==productId))
    }
    
    function clearCart(){
      setCartItems([]);
    }
    function getCartItemsWithProducts(){
      return cartItems.map(item=>({
         ...item,
         product:getProductById(item.id)
    })).filter(item => item.product)}

    function updateQuantity(ProductId,quantity){
      if(quantity<1){
         removeFromCart(ProductId)
         return;
      }
      setCartItems(
         cartItems.map((item)=> item.id===ProductId ? {...item,quantity}:item)
      )// we are using the spread operator to create a new object with the updated quantity property and we are using the map function to create a new array of cart items with the updated item and we are using the setCartItems function to update the cart items state with the new array of cart items which will trigger a re-render of the component and update the UI with the new quantity value for the updated item in the cart

    }
    function getCartTotal(){
      return cartItems.reduce((total,item)=>{
        const product = getProductById(item.id);
        if(!product) return total;
        return total + item.quantity * product.price;
      },0)
    }


return <CartContext.Provider value={{cartItems,addTocart,getCartItemsWithProducts,removeFromCart,updateQuantity,getCartTotal,clearCart}}>{children}</CartContext.Provider>
}
export {CartContext}

export function useCart(){
   const context = useContext(CartContext) 
    return context;
}