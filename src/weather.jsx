import axios  from "axios"
import { useState } from "react"

function Weather()
{
    const [city,setcity]=useState("")
    const [weather,setweather]=useState("")
    const [temp,settemp]=useState("")
    const [desc,setdesc]=useState("")

    function HandleCity(evt)
    {
        setcity(evt.target.value)
    }
    function getweather()
    {
        var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=50efe835ea2a32e8b28c01570203807d`)
        weatherData.then(function(sucess){
            console.log(sucess.data)
            setweather(sucess.data.weather[0].main)
            setdesc(sucess.data.weather[0].description)
            settemp(sucess.data.main.temp)
        })
    }
    return(
        <div className="bg-black p-20">
            <div className="bg-green-400 p-10 rounded-md">
                <h1 className="text-2xl font-medium">Weather Report </h1>
                <p>I can Give you a weather report about your city !</p>
                <input type="text" onChange={HandleCity} className="mt-2 border  border-black p-1 rounded-md"></input><br></br>
                <button onClick={getweather} className="bg-black text-white rounded-md p-2 mt-2 ">Get Report </button>
                
                <div className="mt-2 ">
                    <h1>Weather:{weather}</h1>
                    <p>Temperature:{temp}</p>
                    <p>Description:{desc}</p>



                </div>

            </div>

        </div>

    )
}
export default Weather