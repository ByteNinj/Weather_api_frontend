let apiKey="40acd12e086b3a70c7b19e428c3c6b81";
let apiURL="https://api.openweathermap.org/data/2.5/weather?units=metric&q=india";

let searchbox=document.querySelector("#first");
let searchbtn=document.querySelector("#second");
let dynamicimg=document.querySelector("#i1");
async function checkWeather(city)
{
     const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`);
     if(response.status==404)
     {
          document.querySelector(".error").style.display="block";
     }
     else{
     var data= await response.json();

     document.querySelector("#city").innerHTML=data.name;
     document.querySelector("#temp1").innerHTML=Math.round(data.main.temp)+"°C";
     document.querySelector("#humidity").innerHTML=data.main.humidity+"%";
     document.querySelector("#wind").innerHTML=data.wind.speed+"km/hr";

     if(data.weather[0].main=="Clouds")
     {
          dynamicimg.src="cloud.png";
     }
     else if(data.weather[0].main=="Clear")
     {
         dynamicimg.src="clear.png";
     }
     else if(data.weather[0].main=="Rain")
     {
          dynamicimg.src="rain.png"; 
     }
     else if(data.weather[0].main=="Mist")
     {
          dynamicimg.src="mist.png"; 
     }else if(data.weather[0].main=="Snow")
     {
          dynamicimg.src="snow.png"; 
     }
}
}
searchbtn.addEventListener("click",()=>{
     checkWeather(searchbox.value);

})
