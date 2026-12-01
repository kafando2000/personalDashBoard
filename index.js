const dropDownForCoins = document.getElementById("select-crypto");

async function fetchBgImg() {
    try {
        const resp = await fetch("https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=nature")
        const data = await resp.json()
        document.body.style.backgroundImage = `url(${data.urls.regular})`
		document.getElementById("author").textContent = `By: ${data.user.name}`
    }
    catch(err){
        // Use a default background image/author
        document.body.style.backgroundImage = `url(https://images.unsplash.com/photo-1560008511-11c63416e52d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwyMTEwMjl8MHwxfHJhbmRvbXx8fHx8fHx8fDE2MjI4NDIxMTc&ixlib=rb-1.2.1&q=80&w=1080
)`
		document.getElementById("author").textContent = `By: Dodi Achmad`
    }
    finally{
        await FetchCoin()
    }
   
}

async function FetchCoin() {
    const coinValue = dropDownForCoins.value
    console.log(coinValue)
    try {
        console.log(coinValue)
         const resp = await fetch(`https://api.coingecko.com/api/v3/coins/${coinValue}`)
         const data = await resp.json()
         console.log(data)
         document.getElementById("crypto-top").innerHTML = `
            <img src=${data.image.small} alt="${data.name} image"/>
            <span>${data.name}</span>
        `
        document.getElementById("crypto-stats").innerHTML = `
            <p>Current value: $${data.market_data.current_price.usd}</p>
            <p>Highest: $${data.market_data.high_24h.usd}</p>
            <p>Lowest: $${data.market_data.low_24h.usd}</p>
            `

    }
    catch(err){
            document.getElementById("crypto-top").innerHTML = `
            <img src=${data.image.small} alt="${coinValue} image"/>
            <span>${coinValue} is not found</span>
        `
    }
      
    
}
fetchBgImg()
setInterval(getCurrentTime, 1000)
dropDownForCoins.addEventListener("input", FetchCoin)


function getCurrentTime() {
    const date = new Date()
    document.getElementById("time").textContent = date.toLocaleTimeString("en-us", {timeStyle: "short"})
}



navigator.geolocation.getCurrentPosition(position => {
    fetch(`https://apis.scrimba.com/openweathermap/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&units=imperial`)
        .then(res => {
            if (!res.ok) {
                throw Error("Weather data not available")
            }
            return res.json()
        })
        .then(data => {
            const iconUrl = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
            document.getElementById("weather").innerHTML = `
                <img src=${iconUrl} />
                <p class="weather-temp">${Math.round(data.main.temp)}º</p>
                <p class="weather-city">${data.name}</p>
            `
        })
        .catch(err => console.error(err))
});
