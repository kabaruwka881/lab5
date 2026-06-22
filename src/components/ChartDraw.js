import * as d3 from "d3";
import { useEffect, useRef, useState, useMemo } from "react";

const ChartDraw = (props) => {
    const chartRef = useRef(null);

    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);
    // заносим в состояния ширину и высоту svg-элемента
    useEffect(() => {
        const svg = d3.select(chartRef.current);
        setWidth(parseFloat(svg.style('width')));
        setHeight(parseFloat(svg.style('height')));
    });
    // задаем отступы в svg-элементе
    const margin = {
        top: 10,
        bottom: 60,
        left: 40,
        right: 15
    };

    // вычисляем ширину и высоту области для вывода графиков
    const boundsWidth = width - margin.left - margin.right;
    const boundsHeight = height - margin.top - margin.bottom;

    useEffect(() => {
        const svg = d3.select(chartRef.current);
        // выводим прямоугольник,
        svg
            .append("rect")
            .attr("x", margin.left)
            .attr("y", margin.top)
            .attr("width", boundsWidth)
            .attr("height", boundsWidth)
            .style("fill", "lightgrey");
    });

    const series = [];

    if (props.oy[0]) {
        series.push({ index: 1, color: "red" });
    }
    if (props.oy[1]) {
        series.push({ index: 0, color: "blue" });
    }

    const values = props.data.flatMap(d =>
        series.map(s => d.values[s.index])
    );

    let [min, max] = d3.extent(values);

    // формируем шкалы для осей
    const scaleX = useMemo(() => {
        return d3
            .scaleBand()
            .domain(props.data.map(d => d.labelX)).range([0, boundsWidth])
    }, [props.data, boundsWidth]);

    const scaleY = useMemo(() => {
        return d3.scaleLinear().domain([min * 0.85, max * 1.1]).range([boundsHeight, 0])
    }, [boundsHeight, min, max]);

    useEffect(() => {
        if (props.chartType === "point") {
            const svg = d3.select(chartRef.current);
            svg.selectAll("*").remove();

            // рисуем оси
            const xAxis = d3.axisBottom(scaleX);
            svg.append("g")
                .attr("transform", `translate(${margin.left}, ${height - margin.bottom})`)
                .call(xAxis)
                .selectAll("text")
                .style("text-anchor", "end")
                .attr("dx", "-.8em")
                .attr("dy", ".15em")
                .attr("transform", d => "rotate(-30)");
            const yAxis = d3.axisLeft(scaleY);
            svg.append("g")
                .attr("transform", `translate(${margin.left}, ${margin.top})`)
                .call(yAxis);

            //рисуем график
            series.forEach(s => {
                svg.selectAll(".dot")
                    .data(props.data)
                    .enter()
                    .append("circle")
                    .attr("r", d => {
                        if (series.length === 2 && d.values[0] === d.values[1]) {
                            return s.index === 0 ? 3 : 5;
                        }
                        return 5;
                    })
                    .attr("cx", d => scaleX(d.labelX) + scaleX.bandwidth() / 2)
                    .attr("cy", d => scaleY(d.values[s.index]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", s.color)
            }
            );
        }
        else {
            const svg = d3.select(chartRef.current);
            svg.selectAll("*").remove();

            // рисуем оси
            const xAxis = d3.axisBottom(scaleX);
            svg.append("g")
                .attr("transform", `translate(${margin.left}, ${height -
                    margin.bottom})`)
                .call(xAxis)
                .selectAll("text")
                .style("text-anchor", "end")
                .attr("dx", "-.8em")
                .attr("dy", ".15em")
                .attr("transform", d => "rotate(-30)");
            const yAxis = d3.axisLeft(scaleY);

            const chart = svg.append("g")
                .attr("transform", `translate(${margin.left}, ${margin.top})`)
                .call(yAxis);

            const innerScaleX = d3.scaleBand()
                .domain(series.map(s => s.index))
                .range([0, scaleX.bandwidth()])
                .padding(0.3);

            series.forEach(s => {
                chart.selectAll(".bar")
                    .data(props.data)
                    .enter()
                    .append("rect")
                    .attr("class", "bar-" + s.index)
                    .attr("x", d => scaleX(d.labelX) + innerScaleX(s.index))
                    .attr("y", d => scaleY(d.values[s.index]))
                    .attr("width", innerScaleX.bandwidth())
                    .attr("height", d => scaleY.range()[0] - scaleY(d.values[s.index]))
                    .style("fill", s.color);
            });
        }
    }, [scaleX, scaleY, props.data, series]);

    return (
        <svg ref={chartRef}> </svg>
    )
}
export default ChartDraw;