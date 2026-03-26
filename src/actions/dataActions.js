import {api_key, base_url} from "../assets/utils/constants.js";

export const CHANGE_WEATHER_INFO = 'CHANGE_WEATHER_INFO';
export const CHANGE_MESSAGE = 'CHANGE_MESSAGE';

export const changeWeatherInfo = (weatherInfo) => ({
    type: CHANGE_WEATHER_INFO,
    payload: weatherInfo
})

export const changeMessage = (message) => ({
    type: CHANGE_MESSAGE,
    payload: message
})

export const fetchWeatherInfo = city => dispatch => {
    fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
        .then(response => response.json())
        .then(data => {
            dispatch(changeWeatherInfo({
                country: data.sys.country,
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: new Date(data.sys.sunset * 1000)
            }))
            dispatch(changeMessage(''));
        })
        .catch(error => {
            console.log(error)
            dispatch(changeMessage('Name city incorrect'))
            dispatch(changeWeatherInfo({}))
        })
}