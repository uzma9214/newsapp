import { useContext, useEffect } from "react";
import HeroImage from "../assets/Home.png";
import SearchForm from "../components/SearchForm";
import ThemeContext from "../Providers/theme/ThemeContext";
import SearchTags from "../components/SearchTags";
import WeatherCard from "../components/WeatherCard";
import NewsContext from "../Providers/news/NewsContext";
import NewsCard from "../components/NewsCard";
import { fetchNews } from "../Providers/news/NewsService";

const Home = () => {

const { theme } = useContext(ThemeContext)
const { newsData , dispatch} = useContext(NewsContext);


const getNews =  async (topic) => {
 const data = await fetchNews(topic);

 dispatch({
type : "GET_NEWS",
payload: data,

 });
};


useEffect(() => {
 getNews("Indore")
},[]);



 return (
  <>
   <div 
  className={
  theme 
  ? 'container mx-auto bg-gray-900  p-10 flex flex-col items-center justify-center' 
  : 'container mx-auto p-10 flex flex-col items-center justify-center'
  }
  >



<SearchForm />

<SearchTags />
</div>

<div className={
  theme 
  ? " bg-gray-900 p-10 grid grid-cols-1 md:grid-cols-3 gap-4" 
  : "px-10 grid grid-cols-1 md:grid-cols-3 gap-4"}>
{/* <div className="p-5 rounded-md border border-gray-200">
<h2 className="text-2xl mb-4 font-bold">Today's Weather</h2>
 <div className="flex items-center justify-between">

<div>
  <h1 className="text-3xl my-2 font-bold font-semibold">26c</h1>
 <p className="text-2xl my-2 text-gray-600">Indore
</p>
 </div>

<div> 
  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEfEiVv_M_fZpBhFM8SGRYK9F6cP16M5Qi-w&s" 
alt=""
className="h-16 w-16" 
/>
<p className="text-sm text-gray-500 text-center">Sunny</p>
</div>

</div>
</div> */}

<WeatherCard />
<div className="p-5 rounded-md border border-gray-200 col-span-1 md:col-span-2" >
  {newsData?.lenght > 0 ?(
  newsData.map((news, index) => (
<NewsCard  key={index} news={news} />

  )))
  
     
: (
  
 <p className="text-center text-gray-500">No news found or API error</p>
)}



{/* <div className="border p-4 rounded-md flex  flex-col md:flex-row">
<div className="w-full md:w-2/5 flex items-center justify-center">
<img 
className="h-52 w-52"
src="https://static.vecteezy.com/system/resources/thumbnails/004/733/027/small_2x/breaking-news-background-with-digital-earth-hud-rotating-globe-rotating-free-video.jpg" 
alt=""
 />
    </div>
<div className={
  theme 
    ?"w-full md:w-3/5 my-5 text-center md:text-left text-gray-200" 
     :"w-full md:w-3/5 my-5 text-center md:text-left"}>
     <h1 className="my-2 text-3xl font-semibold">
        Aaj Ki Taza Khabar...
        </h1>
     <p className="my-2 text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos dignissimos ex aliquam exercitationem, similique explicabo maiores numquam placeat, neque voluptas obcaecati consectetur. Voluptatibus expedita itaque dolorum. Dolorem quos ipsam amet!</p>
<p className="my-2 text-sm text-gray-500">Source : NDTV NEWS</p>
<p className="my-2 text-sm text-gray-500">Date : 09-jan-2025</p>
<button className="bg-green-500 py-1 px-5 rounded-md float-end text-gray-900 font-bold hover:bg-green-900 duration-200">Read More</button>
</div>
</div> */}


{/* <div className="border p-4 rounded-md flex  flex-col md:flex-row">
<div className="w-full md:w-2/5 flex items-center justify-center">
<img 
className="h-52 w-52"
src="https://static.vecteezy.com/system/resources/thumbnails/004/733/027/small_2x/breaking-news-background-with-digital-earth-hud-rotating-globe-rotating-free-video.jpg" 
alt=""
 />
    </div>
<div className={
  theme 
    ?"w-full md:w-3/5 my-5 text-center md:text-left text-gray-200" 
     :"w-full md:w-3/5 my-5 text-center md:text-left"}>
     <h1 className="my-2 text-3xl font-semibold">
        Aaj Ki Taza Khabar...
        </h1>
     <p className="my-2 text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos dignissimos ex aliquam exercitationem, similique explicabo maiores numquam placeat, neque voluptas obcaecati consectetur. Voluptatibus expedita itaque dolorum. Dolorem quos ipsam amet!</p>
<p className="my-2 text-sm text-gray-500">Source : NDTV NEWS</p>
<p className="my-2 text-sm text-gray-500">Date : 09-jan-2025</p>
<button className="bg-green-500 py-1 px-5 rounded-md float-end text-gray-900 font-bold hover:bg-green-900 duration-200">Read More</button>
</div>
</div> */}

    
</div>
    </div>
 </>
  )
};

export default Home;
