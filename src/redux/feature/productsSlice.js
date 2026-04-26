import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  products: [],
  loading: false,
  error: null,
  selectedProduct: null,
  relatedProducts: []
}


export const productSlice=createSlice({
    name:"products",
    initialState,
    reducers:{
        setProducts:(state,action)=>{
            state.products=action.payload
            state.loading=false
        },
        setLoading:(state,action)=>{
            state.loading=action.payload
        },
        setError:(state,action)=>{
            state.error=action.payload
            state.loading=false
        },
        setSelectedProduct:(state,action)=>{
            state.selectedProduct=action.payload
        },
        setRelatedProducts:(state,action)=>{
            state.relatedProducts=action.payload
        }
    }
})


export const{ setProducts,setSelectedProduct,setError,setLoading,setRelatedProducts } = productSlice.actions;