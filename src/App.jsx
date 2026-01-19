import { useEffect, useState } from 'react'
import './App.css'

import searchIcon from './assets/search.png'
import sunIcon from './assets/sun.png'
import humidityIcon from './assets/humidity.png'
import windIcon from './assets/wind.png'
import sunBehind from './assets/sun-behind-cloud.png'
import rainIcon from './assets/rain.png'
import snowIcon from './assets/snow.png'
import drizzleIcon from './assets/drizzle.png'


const Weatherstate=({icons,temp,city,country,lat,lan,humidity,wind})=>{


  return(
    <>
      <div className="container1">
        <div className='icon'>
          <img src={icons} alt="" className='w' />
        </div>
        <div className='temp'>{temp}°C</div>
        <div className='city'>{city}</div>
        <div className="country">{country}</div>
        <div className="crop">
          <div>
            <span>Latitude</span>
            <span>{lat}</span>
          </div>
          <div>
            <span>Longitude</span>
            <span>{lan}</span>
          </div>
        </div>

        <div className="data-container">
          <div className="element">
            <div className='data'>
            <img src={humidityIcon} alt="" className='hum'/>
            <div className='percent'>{humidity} %</div>
            <div className='text'>Humidity</div>
            </div>
          </div>

          <div className='element'>
            <div className='data'>
            <img src={windIcon} alt="" className='wind' />
            <div className='percent'> {wind} Km/ h</div>
            <div className='text'>Wind Speed</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )

}   


function App() {

  const apikey="e57297ba1d6fb2b6568c1281805756eb";

  const search=async()=>{
    try{

      setLoading(true);
      let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${apikey}&units=metric`;

      let res=await fetch(url);
      let data=await res.json();
      // console.log("data:",data);


      if(data.cod==="404"){
        // alert("City Not Found");
        setCityNotFound(true);
        setLoading(false);
        return;

      }
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLan(data.coord.lon);
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      let icode=data.weather[0].icon;
      setIcon(weatherIconMap[icode] || sunIcon);
      setCityNotFound(false);
      
    }
    catch(error){
      console.error("Error fetching the data");

    }
    finally{
      setLoading(false);

    }
  }

  const handler=(e)=>{
    setText(e.target.value);
  }

  const keydownhandler=(e)=>{
    if(e.key==="Enter"){
      search();
    }
  }

  const [text,setText]=useState("Vriddhachalam");
  const [icon,setIcon]=useState(sunIcon);
  const [temp,setTemp]=useState(0);
  const [city,setCity]=useState("Vriddhachalam");
  const [country,setCountry]=useState("IN");
  const [lat,setLat]=useState(0);
  const [lan,setLan]=useState(0);
  const [humidity,setHumidity]=useState(0);
  const [wind,setWind]=useState(0);
  const [cityNotFound,setCityNotFound]=useState(false);
  const [loading,setLoading]=useState(false);

const weatherIconMap = {
  "01d": sunIcon,
  "01n": sunIcon,

  "02d": sunBehind,
  "02n": sunBehind,

  "03d": drizzleIcon,
  "03n": drizzleIcon,
  "04d": drizzleIcon,
  "04n": drizzleIcon,

  "09d": rainIcon,
  "09n": rainIcon,
  "10d": rainIcon,
  "10n": rainIcon,

  "13d": snowIcon,
  "13n": snowIcon,
};


useEffect(()=>{
  search();
},[])

  return (
    <>
    <div className='container'>
      <div className="input-container">
        <input type="text" placeholder='Search City' onChange={handler} value={text} onKeyDown={keydownhandler}/>
        <div className='image'>
          <img src={searchIcon} alt="search" onClick={()=>search()} />
        </div>
      </div>
    {loading && <div className='load' style={{textAlign:"center",fontSize:"10px", padding:"10px"}}>loading...</div>}
      {cityNotFound && <div className='error'>City Not Found!</div>}
      {!cityNotFound && <Weatherstate icons={icon} temp={temp} city={city} country={country} lat={lat} lan={lan} humidity={humidity} wind={wind} />}
    </div>
    </>
  )
}

export default App
