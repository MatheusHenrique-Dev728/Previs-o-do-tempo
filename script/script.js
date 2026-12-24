document.querySelector('#search').addEventListener('submit', async (event) => {
    event.preventDefault();

    const city_name = document.querySelector('#city_name').value;

    if(!city_name) {
        document.querySelector('#wheater').classList.remove('show');
        showAlert('Você precisa digitar o nome de uma cidade!');
        return 
    }

    const apiKey = 'd99606caedd6dad0fe4cffefbca1d6e9';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(city_name)}&appid=${apiKey}&units=metric&lang=pt_br`;

    const results = await fetch(apiUrl);
    const json = await results.json();

    if(json.cod === 200) {
        showInfo({
            city: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempMx: json.main.temp_max,
            tempMn: json.main.temp_min,
            description: json.weather[0].description,
            icon: json.weather[0].icon,
            wind: json.wind.speed,
            umidity: json.main.humidity,
        })

        showAlert('');
    }
    else {
        document.querySelector('#wheater').classList.remove('show');
        showAlert(`
                Não foi possível localizar...
                <img src="images/waiting.svg"/>
            `)
    }
})

function showInfo(json) {
    document.querySelector('#wheater').classList.add('show');

    document.querySelector('#title').innerHTML = `${json.city}, ${json.country}`;
    document.querySelector('#temp_value').innerHTML = `${json.temp.toFixed(0)} °C`;
    document.querySelector('#temp_description').innerHTML = `${json.description}`;
    document.querySelector('#temp_img').setAttribute('src', `https://openweathermap.org/img/wn/${json.icon}@2x.png`);
    document.querySelector('#temp_max').innerHTML = `${json.tempMx.toFixed(0)} °C`;
    document.querySelector('#temp_min').innerHTML = `${json.tempMn.toFixed(0)} °C`;
    document.querySelector('#wind').innerHTML = `${(json.wind*3.60).toFixed(0)} km/h`;
    document.querySelector('#umidity').innerHTML = `${json.umidity} %`;
}

function showAlert(msg) {
    document.querySelector('#alert').innerHTML = msg;
}