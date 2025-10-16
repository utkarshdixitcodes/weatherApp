import './App.scss';
import search from './images/search1.png'
import sunrise from './images/icons8-sunrise-100.png'
import sunset from "./images/12992370.webp"
import { useState  , useEffect} from 'react';

function App() {
  const apiKey = "1282b0f836b3898b6792b296b44011ac"
  const [ place , setPlace] = useState(``)
  const [submit , setSubmit] = useState("")
  const [main , setMain] = useState({})
  const [error , setError] = useState("")
  
  console.log(place)
  function typingName(event){
      setPlace(event.target.value)
  }

  function getLocaltime(dt , timezone){
    if(!dt || !timezone) return " "
    const getTime = new Date((dt + timezone)*1000)

    const s = getTime.toUTCString().replace("GMT", "");
 const timeString = getTime.toUTCString().trim().split(" ")[4];

 return timeString
 
  }

  useEffect(()=>{
    async function  fetchWeather(){
      if(!place) return
      const fetchLoc = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${place}&limit=1&appid=${apiKey}`)
      const data = await fetchLoc.json()

      if(!data || data.length===0){
        setError("Dhang se daal na lawde")
        return
      }

      const lat = (data[0].lat)
      const long = (data[0].lon)
    
       
      const Weather = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${apiKey}&units=metric`)
        const weatherData = await Weather.json()
        // console.log(weatherData.main)
        setMain(weatherData)
        setError("")
        // console.log(main.main)
      


  }
    fetchWeather()
  
  }, [submit])

  const handleSubmit =(e) =>{
    e.preventDefault()
    setSubmit(place)
  }


  return (
    <div className="App">
    <h1  >Weather App</h1>   
    <form className='weather-container' onSubmit={handleSubmit}>
    <span className='hero-line'>Search any state or city all over the globe to get the weather updates</span> 
    <div className='search-bar-button-container'>
      <input className='search-input' placeholder='Type any city or state' onChange={typingName} />
      <img src= {search}  className='search-button' alt='image not loading' type = "submit" />     
    </div>

    {error && <p className='error-text' >{error}</p>}

    {!error && main && main.weather && <div className='weather-big-container'>
      <span className='city-time' > {main?.name}  , {getLocaltime(main?.dt , main?.timezone)} </span>
      <div className='weather-details-container' >
      <img  src = {`https://openweathermap.org/img/wn/${main.weather?.[0]?.icon}@2x.png`}  alt='weather logo' className='weather-icon'/>
      <div>
        <span>{main.weather?.description}</span>
        <span className='temp-details' >{main.main?.temp}&deg;C</span>
        <br></br>
      <span className='temp-details' >Feels Like : {main.main?.feels_like}&deg;C</span>
      </div>
      </div>
      <div className='sun-time-container'>
        <div className='sun-item'>
          <img src = {sunrise} className='sun-image'/>
      <span className='sun-text' >Sunrise: {getLocaltime(main.sys?.sunrise  ,  main?.timezone)}  </span>

        </div>
        <div  className='sun-item'>
          <img src={sunset} className='sun-image'/>
      < span className='sun-text' >Sunset:  {getLocaltime(main.sys?.sunset  ,  main?.timezone)}</span>
        </div>
        </div>
        <div className = 'sun-time-container'>
      <span className='temp-details' >Humidity : {main.main?.humidity}%</span>
      <span className='temp-details' >Wind Speed : {main.wind?.speed}KpH</span>
      </div>
   
    </div>}
    </form>

    </div>
  );
}
export default App;

