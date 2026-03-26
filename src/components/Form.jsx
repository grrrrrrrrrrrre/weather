import {fetchWeatherInfo} from "../actions/dataActions.js";
import {useDispatch} from "react-redux";
import {useState} from "react";

const Form = () => {
    const [city, setCity] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = e => {
        e.preventDefault();
        dispatch(fetchWeatherInfo(city));
        setCity("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)
            }/>
            <button type="submit">Get Weather</button>
        </form>
    );
};

export default Form;