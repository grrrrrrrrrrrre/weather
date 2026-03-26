import {CHANGE_WEATHER_INFO, CHANGE_MESSAGE} from "../actions/dataActions.js";

export const dataReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_WEATHER_INFO: {
            return {...state, weatherInfo: action.payload};
        }
        case CHANGE_MESSAGE: {
            return {...state, message: action.payload};
        }
        default:
            return state;
    }
}