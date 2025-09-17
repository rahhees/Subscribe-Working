import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../Counter'



// custom loggemiddleware 

const loggerMiddleware = store =>next=>action =>{
    console.log("Dispatching",action);
    let result = next(action)
    console.log("Next State",store.getState())
    return result 
}

const store = configureStore({
    reducer:{
        counter :counterReducer,
    },
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware().concat(loggerMiddleware),
        devTools:true,
})

export default store 