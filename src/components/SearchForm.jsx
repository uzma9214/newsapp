import React, { useContext, useState } from 'react'
import ThemeContext from '../Providers/theme/ThemeContext';
import NewsContext from '../Providers/news/NewsContext';
import { fetchNews } from '../Providers/news/NewsService';

const SearchForm = () => {
 
 
  const { theme } = useContext(ThemeContext);
 
const { dispatch} = useContext(NewsContext);

  const [text , setText] = useState("");

  const handleSearch =  async (e) => {
    e.preventDefault();
    const data = await fetchNews(text);
    dispatch(
      {
        type : "GET_NEWS",
        payload : data
      }
    )
     setText("");

    };
 
 
  return (
    <>
  
  <h1 className={
    theme 
    ?"text-3xl font-bold text-center text-gray-200 mt-20 md:mt-2"
     :"text-3xl font-bold text-center mt-20 md:mt-2"
     }
     >
    Search Any News On The Planet!!
    </h1>
   <p className="text-center text-sm text-gray-600 my-2">Search Any News Any Time We Will Give You Latest Update...

   </p>
    
<form className="w-full md:w-4/5" onSubmit={handleSearch}>
<input 
type="text"
placeholder="Search News"
 className=" bg-gray-200 border w-full p-4 my-4 md:w-3/4 rounded-md"
 value={text}
 onChange={ e => setText(e.target.value)}
 />



<button type="submit" className= "bg-green-700 py-4 px-5 font-bold text-white rounded-md md:w-1/4 w-full">
  Search News
  </button>
    </form>   
      
    

    </>
  );
};

export default SearchForm;
