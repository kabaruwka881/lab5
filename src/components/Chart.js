import { useState } from "react";
import * as d3 from "d3";
import ChartDraw from './ChartDraw.js';
import buildings from "../data.js";


const Chart = (props) => {
    const [ox, setOx] = useState("Страна");
    const [oy, setOy] = useState([true, false])
    const [chartType, setChartType] = useState("point");
    const data = props.data;

    const handleSubmit = (event) => {
        event.preventDefault();
        const newOy = [event.target["oy"][0].checked, event.target["oy"][1].checked];

        if (!newOy[0] && !newOy[1]) {
            alert("Выберите хотя бы одну настройку для оси OY");
            setOy([false, false]);
            return;
        }

        setOx(event.target["ox"].value);
        setOy(newOy);
        setChartType(event.target["chartType"].value);
    }

    const createArrGraph = (data, key) => {
        const groupObj = d3.group(data, d => d[key]);
        let arrGraph = [];
        for (let entry of groupObj) {
            let minMax = d3.extent(entry[1].map(d => d['Высота']));
            arrGraph.push({ labelX: entry[0], values: minMax });
        }
        if (key === "Год") {
            arrGraph.sort((a, b) => a.labelX - b.labelX);
        }
        return arrGraph;
    }
    return (
        <>
            <h4>Визуализация</h4>
            <form className="chart-form" onSubmit={handleSubmit}>
                <p> Значение по оси OX: </p>
                <div>
                    <input type="radio" name="ox" value="Страна" defaultChecked={ox === "Страна"} />
                    Страна
                    <br />
                    <input type="radio" name="ox" value="Год" />
                    Год
                </div>
                <p> Значение по оси OY </p>
                <div>
                    <input type="checkbox" name="oy" defaultChecked={oy[0] === true} />
                    Максимальная высота <br />
                    <input type="checkbox" name="oy" />
                    Минимальная высота
                </div>
                <p> Тип диаграммы: </p>
                <div>
                    <select name="chartType" defaultValue={chartType}>
                        <option value="point">Точечная диаграмма</option>
                        <option value="bar">Гистограмма</option>
                    </select>
                </div>
                <p>
                    <button type="submit">Построить </button>
                </p>
            </form>
            {((oy[0] || oy[1]) && <ChartDraw data={createArrGraph(data, ox)} oy={oy} chartType={chartType} />)}
        </>
    )
}


export default Chart;
