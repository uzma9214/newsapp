import { createContext, useReducer } from "react";
import { NewsReducer } from "./NewsReducer";

const NewsContext = createContext()


// Provider
export const NewsProvider =  ({children}) => {


const initialState ={
newsData : []
}

const[state, dispatch] = useReducer(NewsReducer, initialState)




return(
 <NewsContext.Provider value={{...state , dispatch}}>
       {children}
</NewsContext.Provider>
)
}


export default NewsContext




// https://api.weatherapi.com/v1/current.json?key=80369b0d-e3e1-49df-8597-a26eaa31701d&q=ujjain&aqi=yes
