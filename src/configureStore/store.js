import {applyMiddleware, legacy_createStore as createStore} from "redux";
import {dataReducer} from "../reducer/dataReducer.js";
import {thunk} from "redux-thunk";
import {logger} from "redux-logger";


const initialState = {
        weatherInfo: {},
        message: 'Enter city name',
}


export const store = createStore(dataReducer, initialState, applyMiddleware(thunk, logger));