
const getCurrentDate = () => {
let date = new Date(Date.now()).toLocaleDateString('en-IN').split("/");
let year = date[2] - 1;
let month = date[1] -1 === 0 ? 12 : date[1] - 1;
let day = date[0];
let fullDate = `${year}-${month}-${day}`;
return fullDate;
};

const date = getCurrentDate();

console.log(date);

export const fetchNews =  async (topic) => {

const response = await fetch(`https://newsapi.org/v2/everything?q=${topic}&from=${date}&sortBy=publishedAt&apiKey=446cdf216f784da896478acabba890e3`
);
const data = await response.json();
return data.articles;
};