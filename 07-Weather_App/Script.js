
        const apiKey = 'bd5e378503939ddaee76f12ad7a97608';
        
        document.getElementById('cityInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                getWeather();
            }
        });

        function getWeather() {
            const city = document.getElementById('cityInput').value;
            
            if (city === '') {
                alert('Please enter a city name!');
                return;
            }

            document.getElementById('weatherInfo').classList.remove('show');
            document.getElementById('error').classList.remove('show');
            document.getElementById('loading').classList.add('show');

            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

            fetch(url)
                .then(response => response.json())
                .then(data => {
                    document.getElementById('loading').classList.remove('show');
                    
                    if (data.cod === '404') {
                        document.getElementById('error').classList.add('show');
                    } else {
                        displayWeather(data);
                    }
                })
                .catch(error => {
                    document.getElementById('loading').classList.remove('show');
                    document.getElementById('error').classList.add('show');
                    console.log('Error:', error);
                });
        }

        function displayWeather(data) {
  
            document.getElementById('cityName').textContent = data.name + ', ' + data.sys.country;
            document.getElementById('temperature').textContent = Math.round(data.main.temp) + '°C';
            document.getElementById('description').textContent = data.weather[0].description;
            document.getElementById('humidity').textContent = data.main.humidity + '%';
            document.getElementById('windSpeed').textContent = data.wind.speed + ' km/h';

            document.getElementById('weatherInfo').classList.add('show');
        }