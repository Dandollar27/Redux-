import { createSlice } from '@reduxjs/toolkit'

const cartRedux = createSlice({
    name: 'cart',
    initialState: [],
    //     {
    //         priceRange:20,
    //         name:'Product 1',
    //         id: 1,
    //         Image:'',
    //         description:'This is a sample product description',
    //         quantity:1
    // }],
    reducers:{
        addToCart: (state, action) => {
            const existingCart = state.findIndex(item => item.id === action.payload.id)
              if (existingCart === -1) {
                const newItem = {...action.payload, quantity: 1, cartId: Date.now()}
                return [...state, newItem]
               } else{
                return state.map((item, index) => {
                  if (index === existingCart) {
                    return{...item, quantity: item.quantity + 1}
                  }
                  return item;
                });
              }
        },
        addOne: (state, action) => {
               return state.map(item => {
               if (item.id === action.payload) {
               return { ...item, quantity: item.quantity + 1 };
                }
                return item;
                });
             },
             minusOne: (state, action) => {
              return state
                .map(item => {
                  if (item.id === action.payload) {
                    return { ...item, quantity: item.quantity - 1 };
                  }
                  return item;
                })
                .filter(item => item.quantity > 0); // remove when 0
            }
    }
})

export const {addToCart, addOne, minusOne} = cartRedux.actions;
export default cartRedux.reducer;