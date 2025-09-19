import React, { useContext } from 'react';
import { FaRegMoon, FaRegSun } from 'react-icons/fa';
import ThemeContext from '../Providers/theme/ThemeContext';

const ThemeBtn = () => {
 
const { theme , dispatch }  = useContext(ThemeContext);
 
const handleTheme = () => {

  console.log("Button Working...");
     dispatch({
    
       type: "SWITCH_THEME",
     });
    };
 
 
 
    return (
  <button
  onClick={handleTheme}
   className={
    theme
   ? "duration-500 fixed bottom-5 left-5 bg-yellow-500 flex items-center justify-center text-2xl h-12 w-12 rounded-full text-white text-center"
   : "duration-500 fixed bottom-5 left-5 bg-black  flex items-center justify-center text-2xl h-12 w-12 rounded-full text-white text-center"
   }
   > 

   {
    theme ? <FaRegSun /> : <FaRegMoon />
   }
  </button>
  );
};

export default ThemeBtn;
