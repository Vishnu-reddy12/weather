const btn=document.getElementById("btn")
btn.addEventListener("click",()=>{
    const city=document.getElementById("climate").value;
    const result=document.getElementById("result")
    const api_key="3b9fad8c8abafc06b3c1ddaa5e2e5a8a"
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`
fetch(url)
.then(x=>x.json())
.then(data=>{
    console.log(data)
    if (data.cod==404){
        console.log("No city found")
        result.innerHTML="no city found"
    }else{
        result.innerHTML= `<h2>${data.name}, ${data.sys.country}</h2>
        <p>Temp: ${data.main.temp} degree celsius </p>
        <p>weather: ${data.weather[0].description}</p>
        <p>speed: ${data.wind.speed} m/s</p>`
    }
})

.catch(err=>console.log(err))
})