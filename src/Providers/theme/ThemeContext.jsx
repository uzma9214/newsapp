import { createContext, useReducer } from "react";


const ThemeContext = createContext()

// Theme Provider
export const ThemeProvider = ({ children }) => {

const initialState = {
    theme: true,
};
// Theme Reducer

const ThemeReducer = (state, action) => {

    switch(action.type) {
        
        case "SWITCH_THEME" :
            return{
                ...state,
                theme: state.theme ? false : true,
            };
           default:
        return state;
      }

    };

const [state , dispatch] = useReducer(ThemeReducer, initialState);


return (
<ThemeContext.Provider value={{ ...state, dispatch }}>
    { children }
    </ThemeContext.Provider>
    );

};



export default ThemeContext;