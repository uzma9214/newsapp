import React, { useContext } from 'react'
import { fetchNews } from '../Providers/news/NewsService';
import NewsContext from '../Providers/news/NewsContext';

const SearchTags = () => {

const { dispatch } = useContext(NewsContext);


const handleSearch =  async (topic) => {
    const data = await fetchNews(topic);
    dispatch(
      {
        type : "GET_NEWS",
        payload : data
      }
    )
    };

return (
 <div className="my-5 flex item-center justify-center flex-wrap">
  <p  onClick={() => handleSearch("Indian Entertainment")} className="text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
    Entertainment
    </p>
  <p  onClick={() => handleSearch("Indian Politics")} className="m-1 text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
    Politics
    </p>
  <p  onClick={() => handleSearch("Indian Sports")} className="m-1 text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
    Sports
    </p>
<p  onClick={() => handleSearch("Indian Bussiness")} className="m-1 text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
      Business
      </p>
<p  onClick={() => handleSearch("Indian Economics")} className="m-1 text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
        Economics
        </p>
   <p  onClick={() => handleSearch("Indian Bollywood")} className="m-1 text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
          Bollywood
          </p>
          
  <p  onClick={() => handleSearch("Indian Cricket")} className="m-1 text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
    Cricket
  </p>
  <p  onClick={() => handleSearch("Indian indore")} className="m-1 text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
   Indore
  </p>
  <p  onClick={() => handleSearch("Indian Trending News")} className="m-1 text-center py-2 px-4 bg-gray-200 rounded-md text-sm font-bold hover:bg-lime-300 hover:text-lime-800">
  Trending News
  </p>
  </div>
 )
}

export default SearchTags
