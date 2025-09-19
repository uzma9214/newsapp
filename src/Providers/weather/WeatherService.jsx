 export const fetchweather =  async (city) => {
 
 
 const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=1837543de6934f60a9a91119251001&q=${city}&aqi=yes`
  );
const data = await response.json();
return data;
};




// https://newsapi.org/v2/everything?q=tesla&from=2025-06-23&sortBy=publishedAt&apiKey=446cdf216f784da896478acabba890e3