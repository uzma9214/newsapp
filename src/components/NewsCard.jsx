import { useContext } from "react"
import ThemeContext from "../Providers/theme/ThemeContext"

const NewsCard = ({ news }) => {

const { theme } = useContext(ThemeContext);

return(

<div className="border p-4 rounded-md flex  flex-col md:flex-row">
<div className="w-full md:w-2/5 flex items-center justify-center">
<img 
className="h-52 w-52"
src={
   !news.urlToImage 
   ? "https://cdn-icons-png.flaticon.com/512/2748/2748558.png" 
   : news.urlToImage}
alt=""
 />
    </div>
<div className={
  theme 
    ?"w-full md:w-3/5 my-5 text-center md:text-left text-gray-200" 
     :"w-full md:w-3/5 my-5 text-center md:text-left"}>
     <h1 className="my-2 text-3xl font-semibold">
        {news.title}
        </h1>
     <p className="my-2 text-sm">{news.description}</p>
<p className="my-2 text-sm text-gray-500">Source : {news.author}</p>
<p className="my-2 text-sm text-gray-500">Date : {new Date(news.publishedAt).toLocalDateString('en-IN')}</p>
<a href={news.url}
target="_blank"
 className="text-center bg-green-500 w-full py-1 px-5 rounded-md float-end text-gray-900 font-bold hover:bg-green-900 duration-200">Read More</a>
</div>
</div>

);
};
export default NewsCard;