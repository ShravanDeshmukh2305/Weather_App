import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Link,
  SvgIcon,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
} from "@mui/material";
import { ReactComponent as SplashIcon } from "./assets/splash-icon.svg";
import GitHubIcon from "@mui/icons-material/GitHub";
import Logo from "./assets/logo.png";

import { fetchCities, fetchWeatherData } from "./api/OpenWeatherService";

function App() {
  const [city, setCity] = useState("");
  const [results, setResults] = useState([]);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔎 Search cities
  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setWeather(null);
    setForecast(null);

    if (city.trim() === "") return;

    setLoading(true);
    try {
      const cities = await fetchCities(city);
      if (cities.length === 0) {
        setError("No cities found. Try another search.");
        setResults([]);
      } else {
        setResults(cities);
      }
    } catch (err) {
      setError("Failed to fetch cities.");
    }
    setLoading(false);
  };

  // 📍 Select city → fetch weather
  const handleCityClick = async (place) => {
    setError("");
    setLoading(true);
    try {
      const weatherData = await fetchWeatherData(place.latitude, place.longitude);
      if (!weatherData) {
        setError("Failed to fetch weather data.");
      } else {
        setWeather(weatherData.current_weather);
        setForecast(weatherData.daily);
      }
    } catch (err) {
      setError("Failed to fetch weather data.");
    }
    setLoading(false);
  };

  return (
    <Container
      sx={{
        maxWidth: { xs: "95%", sm: "80%", md: "1100px" },
        width: "100%",
        margin: "0 auto",
        padding: "1rem 0 3rem",
        marginBottom: "1rem",
        borderRadius: { xs: "none", sm: "0 0 1rem 1rem" },
        boxShadow: {
          xs: "none",
          sm: "rgba(0,0,0,0.5) 0px 10px 15px -3px, rgba(0,0,0,0.5) 0px 4px 6px -2px",
        },
      }}
    >
      {/* Header */}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{ marginBottom: "1rem" }}
          >
            <Box
              component="img"
              sx={{ height: { xs: "16px", sm: "22px", md: "26px" }, width: "auto" }}
              alt="logo"
              src={Logo}
            />
          </Box>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <TextField
              fullWidth
              placeholder="Enter city..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              sx={{ maxWidth: "300px", marginRight: "10px" }}
              size="small"
              variant="outlined"
            />
            <Button type="submit" variant="contained" color="primary">
              Search
            </Button>
          </form>
        </Grid>

        {/* Content */}
        <Grid item xs={12}>
          {loading && (
            <Typography align="center" sx={{ marginTop: "20px" }}>
              ⏳ Loading...
            </Typography>
          )}

          {error && (
            <Typography align="center" color="error" sx={{ marginTop: "20px" }}>
              {error}
            </Typography>
          )}

          {/* City results */}
          {!loading && results.length > 0 && (
            <List
              sx={{
                marginTop: "20px",
                border: "1px solid #ddd",
                borderRadius: "6px",
              }}
            >
              {results.map((place) => (
                <ListItem
                  key={place.id}
                  sx={{
                    cursor: "pointer",
                    borderBottom: "1px solid #eee",
                    "&:hover": { background: "#f0f0f0" },
                  }}
                  onClick={() => handleCityClick(place)}
                >
                  📍 {place.name}, {place.country}
                </ListItem>
              ))}
            </List>
          )}

          {/* Weather info */}
          {weather && (
            <Box
              sx={{
                marginTop: "30px",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                background: "#f9f9f9",
              }}
            >
              <Typography variant="h6">Current Weather</Typography>
              <Typography>🌡 Temperature: {weather.temperature}°C</Typography>
              <Typography>💨 Wind Speed: {weather.windspeed} km/h</Typography>
            </Box>
          )}

          {/* Forecast */}
          {forecast && (
            <Box sx={{ marginTop: "30px" }}>
              <Typography variant="h6">7-Day Forecast</Typography>
              <Grid
                container
                spacing={2}
                sx={{ marginTop: "15px" }}
              >
                {forecast.time.map((day, index) => (
                  <Grid item xs={12} sm={6} md={3} key={day}>
                    <Box
                      sx={{
                        padding: "15px",
                        border: "1px solid #ddd",
                        borderRadius: "6px",
                        textAlign: "center",
                        background: "#fff",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                      }}
                    >
                      <Typography fontWeight="bold">{day}</Typography>
                      <Typography>⬆ {forecast.temperature_2m_max[index]}°C</Typography>
                      <Typography>⬇ {forecast.temperature_2m_min[index]}°C</Typography>
                      <Typography>💨 {forecast.windspeed_10m_max[index]} km/h</Typography>
                      <Typography>☔ {forecast.precipitation_sum[index]} mm</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Splash screen if no data */}
          {!weather && !loading && !error && (
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              sx={{ minHeight: "300px", marginTop: "20px" }}
            >
              <SvgIcon
                component={SplashIcon}
                inheritViewBox
                sx={{ fontSize: { xs: "100px", sm: "120px", md: "140px" } }}
              />
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,.85)",
                  marginTop: "1rem",
                  textAlign: "center",
                  maxWidth: "80%",
                }}
              >
                Explore current weather data and 7-day forecast of more than 200,000 cities!
              </Typography>
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}

export default App;
