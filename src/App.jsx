import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import ThemeBtn from './components/ThemeBtn';
import { NewsProvider } from './Providers/news/NewsContext';
import { WeatherProvider } from './Providers/weather/WeatherContext';

const App = () => {
  return (
   <BrowserRouter>
   <NewsProvider>
     <WeatherProvider>
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
  </Routes>
  <ThemeBtn />

   </WeatherProvider>
    </NewsProvider>
  </BrowserRouter>
  );
};

export default App;
123;
