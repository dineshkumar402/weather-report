
import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temp, setTemp] = useState("");
  const [desc, setDesc] = useState("");

  function handleCity(evt) {
    setCity(evt.target.value);
  }

  function getWeather() {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0362675cfdf0cbbcd4998a9db5d0c6d3&units=metric`
      )
      .then(function (success) {
        console.log(success.data);
        setWeather(success.data.weather[0].main); 
        setDesc(success.data.weather[0].description);
        setTemp(success.data.main.temp);
      })
      .catch(function (error) {
        console.error("Error fetching weather:", error);
      });
  }

  return (
    <div className="bg-blue-200 p-20">
      <div className="bg-blue-400 p-10 rounded-md">
        <h1 className="text-2xl font-medium">Weather Report</h1>
        <p>I can give you a weather report about your city</p>

        <input
          onChange={handleCity} 
          type="text"
          value={city}
          placeholder="Enter city"
          className="mt-2 border border-black rounded-md p-2"
        />

        <button
          onClick={getWeather}
          className="bg-black text-white p-2 rounded-md mt-2 ml-2"
        >
          Get Report
        </button>

        <div className="mt-2">
          <h1>
            <b>Weather: </b> {weather}
          </h1>
          <h1>
            <b>Temperature: </b> {temp}°C
          </h1>
          <h1>
            <b>Description: </b> {desc}
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Weather;


// import { useState } from "react";
// import axios from "axios";

// function Weather() {
//   const [city, setCity] = useState("");
//   const [data, setData] = useState(null);

//   function handleCity(evt) {
//     setCity(evt.target.value);
//   }

//   async function getWeather() {
//     try {
//       const response = await axios.get(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0362675cfdf0cbbcd4998a9db5d0c6d3&units=metric`
//       );
//       setData(response.data);
//       console.log(response.data);
//     } catch (error) {
//       console.error("Error fetching weather:", error);
//     }
//   }

//   return (
//     <div className="bg-black p-20">
//       <div className="bg-green-400 p-10 rounded-md">
//         <h1 className="text-2xl font-medium">Weather Report</h1>
//         <p>I can give you a weather report about your city</p>

//         <input
//           type="text"
//           value={city}
//           onChange={handleCity}
//           placeholder="Enter city"
//           className="mt-2 border border-black rounded-md p-2"
//         />

//         <button
//           onClick={getWeather}
//           className="bg-black text-white p-2 rounded-md mt-2 ml-2"
//         >
//           Get Weather
//         </button>

//         {data && (
//           <div className="mt-4">
//             <h1>
//               <b>Weather: </b> {data.weather[0].main}
//             </h1>
//             <h1>
//               <b>Temperature: </b> {data.main.temp}°C
//             </h1>
//             <h1>
//               <b>Description: </b> {data.weather[0].description}
//             </h1>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Weather;
