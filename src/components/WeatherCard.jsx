import React, { useContext, useEffect } from 'react'
import ThemeContext from '../Providers/theme/ThemeContext'
import WeatherContext from '../Providers/weather/WeatherContext';
import { useState } from 'react';
import { fetchweather } from '../Providers/weather/WeatherService';

const WeatherCard = () => {

const {theme} = useContext(ThemeContext);
const {weatherData, dispatch} = useContext(WeatherContext)

const [text , setText] = useState("")

const getWeather = async (city) => {
const data =  await fetchweather(city);

dispatch({
  type: "GET_WEATHER",
  payload : data,
});
};

const handleSubmit = e => {
  e.preventDefault()
  getWeather(text)
  setText("")
}




useEffect(() => {
getWeather("Indore");
}, []);





if(!weatherData){
  return(
  <div>
    <img src="https://cdn.dribbble.com/userupload/19771863/file/original-f4a2e59776928a2bbe22afa329754cd9.gif" alt="" 
    />
  </div>
  );
}

 return (
    <div className={
    theme
    ? "p-5 rounded-md border border-gray-700 text-white h-64"
    :"p-5 rounded-md border border-gray-200 h-64"
    }
    >



 <h2 className="text-2xl mb-4 font-bold">Today's Weather</h2>
 <div className="flex items-center justify-between">

<div>
  <h1 className="text-3xl my-2 font-bold font-semibold">
    {weatherData?.temp_c}
    </h1>
 <p className="text-2xl my-2 text-gray-600">
  {weatherData?.location.name}
</p>
 </div>

<div> 
{/* <img src="https://w7.pngwing.com/pngs/166/384/png-transparent-cloud-sun-sunny-weather-weather-flat-icon.png"
alt="" className='h-16 w-16' /> */}


 <img src={weatherData?.current.condition.icon}
alt=""
className="h-16 w-16" 
/> 
<p className="text-sm text-gray-500 text-center">
  {weatherData?.current.condition.text}
  </p>
</div>
</div>


<form className='my-3 flex' onSubmit={handleSubmit}>
<input type="text" 
placeholder="Enter City Name" 
className='border w-full p-2 text-black bg rounded-md' 
required
value={text}
onChange={(e) => setText(e.target.value)}
/>
<button className='bg-green-600 px-3'>Search</button>
</form>


</div>

 )
}

export default WeatherCard
