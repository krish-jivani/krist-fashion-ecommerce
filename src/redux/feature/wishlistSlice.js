import { createSlice } from "@reduxjs/toolkit";
import { loadWishlistState } from "../../utils/persistence";


const initialState = {
    ...loadWishlistState(),
};


export const wishListSlice = createSlice({
    name: "wishList",
    initialState,
    reducers:{
        addToWishList:(state,action)=>{
            const product=action.payload
            const productExist=state.items.find(item=>item.id===product.id)

            if(!productExist){
                state.items.push(product)
            }
        },
        removeFromWishList:(state,action)=>{
            const productId=action.payload
            // Filter by item.id, not the item itself
            state.items = state.items.filter((item) => item.id !== productId)
        },
        clearWishList:(state)=>{
            state.items=[]
        }
    }
})

export const {addToWishList,removeFromWishList,clearWishList}=wishListSlice.actions