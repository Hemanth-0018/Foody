import { useDispatch, useSelector } from "react-redux";
import CartList from "./CartList";
import store from "../redux/appStore";
import { clearItem } from "../redux/cartSlice";
const Cart =()=>{
        const store=useSelector((store)=>store);
        const cartItems = store.cart.items;
        const dispatch=useDispatch();
        const handleClearAllItems=()=>{
            dispatch(clearItem());
        }

    return (
    <div className="text-center m-10 p-4">
        <h1 className="text-2xl font-bold">Cart</h1>
        <button className="m-1 p-1 bg-amber-600 text-amber-50 rounded-2xl" onClick={handleClearAllItems}>Clear All</button>
        <div className="w-6/12 m-auto">
            <CartList items={cartItems}/>
        </div>
    </div>
    );
};
export default Cart;
