import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

export default function D3Bar({ orders = [] }) {
  const ref = useRef(); // this will hold the chart container

  useEffect(() => {
    // take the first 10 order amounts
    const data = orders?.map(o => parseFloat(o.amount))?.slice(0, 10);

    const width = 600;
    const height = 300;

    // get the div and clear old chart
    const root = d3.select(ref.current);
    root.selectAll("*").remove();

    // create the svg where bars will be drawn
    const svg = root.append("svg")
      .attr("width", width)
      .attr("height", height)
      .style("position", "relative");

    // ---- Tooltip (small box that shows value when hover) ----
    const tooltip = root.append("div")
      .style("position", "absolute")
      .style("padding", "6px 10px")
      .style("background", "#333")
      .style("color", "#fff")
      .style("borderRadius", "4px")
      .style("fontSize", "12px")
      .style("pointerEvents", "none") // so mouse ignores it
      .style("opacity", 0);

    // x scale (space for each bar)
    const x = d3.scaleBand()
      .domain(d3.range(data.length)) // 0,1,2...
      .range([0, width])
      .padding(0.2);

    // y scale (height of bars)
    const y = d3.scaleLinear()
      .domain([0, d3.max(data) || 1]) // max value or 1
      .range([height - 10, 10]);

    // draw bars
    svg.selectAll("rect")
      .data(data)
      .enter()
      .append("rect")
      .attr("x", (d, i) => x(i))        // bar position
      .attr("y", d => y(d))            // top of bar
      .attr("width", x.bandwidth())    // bar width
      .attr("height", d => height - 10 - y(d)) // bar height
      .attr("rx", 4)                    // rounded corners
      .attr("fill", "#60a5fa")         // bar color

      // ---- When mouse enters a bar ----
      .on("mouseenter", function (e, d) {
        tooltip
          .style("opacity", 1) // show tooltip
          .text(`₹ ${d}`);     // show value

        d3.select(this).attr("fill", "#2563eb"); // darker blue
      })

      // ---- When mouse moves on the bar ----
      .on("mousemove", function (e) {
        tooltip
          .style("left", e.offsetX + 10 + "px") // move tooltip
          .style("top", e.offsetY - 20 + "px");
      })

      // ---- When mouse leaves the bar ----
      .on("mouseleave", function () {
        tooltip.style("opacity", 0); // hide tooltip
        d3.select(this).attr("fill", "#60a5fa"); // reset color
      });

    // clean up when component unmounts
    return () => root.selectAll("*").remove();
  }, [orders]); // update chart when orders change

  return <div ref={ref} style={{ position: "relative" }} />;
}
