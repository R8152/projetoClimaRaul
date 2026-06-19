const resultado = document.getElementById("resultado")
function fetchWeather(event){
    event.preventDefault() //
    const cidade = document.getElementById("cidade").value
    console.log(cidade)

    const APPID = "dd7a6003ef05e32d53dd56769c0ec56b"
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${APPID}&units=metric&lang=pt_br`)
    .then((res) => res.json()) //Transforma para objeto
    .then((data) => {
        resultado.innerHTML = `
            <button type="button" class="cursor-pointer text-white" onclick="retornarPadrao()">Pesquisar outra cidade</button>
            <hr class="mt-5 text-white">
            <span class="text-white text-2xl">${data.name}</span>
            <div class="flex justify-between my-3">
                <span class="text-white text-3xl">${data.main.temp}</span>
                <span class="text-white text-3xl">${data.main.humidity}</span>
            </div>
            <div class="flex flex-col items-center my-3">
                <span class="text-white text-3xl">${data.weather[0].description}</span>
                <img src="https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png" alt="icone clima">
            </div>
            <div class="rounded-xl bg-gray-300 p-3 mb-3 flex flex-col items-center">
                <span>Temperatura máxima</span>
                <span>${data.main.temp_max}°C</span>
            </div>
            <div class="rounded-xl bg-gray-300 p-3 mb-3 flex flex-col items-center">
                <span>Temperatura mínima</span>
                <span>${data.main.temp_min}°C</span>
            </div>
            <div class="rounded-xl bg-gray-300 p-3 mb-3 flex flex-col items-center">
                <span>Sensação térmica</span>
                <span>${data.main.feels_like}°C</span>
            </div>`
    })
}
//?q=${cidade}&appid=${APPID} = req.query
//req.params = parâmetros
function retornarPadrao(){
    window.location.href = "index.html"
}