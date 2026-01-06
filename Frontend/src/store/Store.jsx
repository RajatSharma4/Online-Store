import {configureStore} from "@reduxjs/toolkit"
import cartItems from "./CartSlice"
const appStore = configureStore({
     reducer: {
        cart: cartItems
     }
})
export default appStore
















