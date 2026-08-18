import {useState , useEffect} from 'react'
import './App.css'

function App() {
  const[city,setCity] = useState("paris")
  const [loading,setLoading] = useState(null)
  const[error , setError] =useState(null)
  useEffect(()=>{
    const fetchweather = async() =>{
      setLoading(true)
      try{
        const data = await getWeatherData(city);
        const{mintemp_c, maxtemp_c} = data.forecast.forecast[0].day;
        setWeatherData({
          current :{...data.current , mintemp_c, maxtemp_c},
          hourly: data.forecast.forecast[0].day,
          weekly: data.forecast.forecastday.slice(1),
          location: data.location
        })
      } catch(e){
        setError('Error', e);
      }finally{
        setLoading(false)
      }
    }
    fetchweather()
  }, [city])
  return (
    <div className="APP">
      <div className="container">
        <SearchBar onSearch={setCity}/>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {weatherData && (
          <>
          <CurrentWeather data={weatherData.current} location={weatherData.location} />
          <HourlyForecast data={weatherData.hourly} />
          <WeeklyForecast data={weatherData.weekly} />

          </>
        )}
      </div>
    </div>
  )
}

export default App
