const Filter = (props) => {

    const handleSubmit = (event) => {
        event.preventDefault();
        // создаем словарь со значениями полей формы
        const filterField = {
            "Название": event.target["structure"].value.toLowerCase(),
            "Тип": event.target["type"].value.toLowerCase(),
            "Страна": event.target["country"].value.toLowerCase(),
            "Город": event.target["city"].value.toLowerCase(),
            "Год": [
                Number(event.target["yearFrom"].value) || -Infinity,
                Number(event.target["yearTo"].value) || Infinity
            ],
            "Высота": [
                Number(event.target["heightFrom"].value) || -Infinity,
                Number(event.target["heightTo"].value) || Infinity
            ]
        }

        //фильтруем данные по значениям всех полей формы
        let arr = props.fullData;
        for (const key in filterField) {
            arr = arr.filter(item => {
                if (Number.isFinite(item[key])) {
                    const itemValue = Number(item[key]);
                    return itemValue >= filterField[key][0] && itemValue <= filterField[key][1];
                } else {
                    return item[key].toLowerCase().includes(filterField[key]);
                }
            });
        }

        //передаем родительскому компоненту отфильтрованный массив
        props.filtering(arr);
    }

    const handleReset = (event) => {
        event.preventDefault();
        event.target.reset();
        props.filtering(props.fullData);
        for (const element of event.target.elements) {
            if (element.tagName === "INPUT") {
                element.value = "";
            }
        }
    }

    return (
        <form className="filter-form" onSubmit={handleSubmit} onReset={handleReset}>
            <h4>Фильтры</h4>
            <p>
                <label>Название:</label>
                <input name="structure" type="text" />
            </p>
            <p>
                <label>Тип:</label>
                <input name="type" type="text" />
            </p>
            <p>
                <label>Страна:</label>
                <input name="country" type="text" />
            </p>
            <p>
                <label>Город:</label>
                <input name="city" type="text" />
            </p>
            <p>
                <label>Год от:</label>
                <input name="yearFrom" type="number" />
            </p>
            <p>
                <label>Год до:</label>
                <input name="yearTo" type="number" />
            </p>
            <p>
                <label>Высота от:</label>
                <input name="heightFrom" type="number" step="0.1" />
            </p>
            <p>
                <label>Высота до:</label>
                <input name="heightTo" type="number" step="0.1" />
            </p>
            <p className="filter-actions">
                <button type="submit">Фильтровать</button>
                <button type="reset">Очистить фильтры</button>
            </p>

        </form>
    )
}

export default Filter;