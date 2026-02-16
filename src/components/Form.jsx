const Form = ({getWeather}) => {
    const handleSubmit = e => {
        e.preventDefault();
        getWeather(e.currentTarget.city.value.trim());
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name={'city'}/>
            <button type="submit">Get Weather</button>
        </form>
    );
};

export default Form;