import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
  Colors,
} from "chart.js";
import { getElementAtEvent, Line } from "react-chartjs-2";
import { Population } from "../../types";
import { useMemo, useRef, type ComponentProps } from "react";
import { useAppContext } from "../../AppContext";

const plugin = {
  id: 'customCanvasBackgroundColor',
  beforeDraw: (chart, args, options) => {
    const {ctx} = chart;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = options.color || '#99ffff';
    ctx.fillRect(0, 0, chart.width, chart.height);
    ctx.restore();
  }
};


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Colors
);

const options: ComponentProps<typeof Line>["options"] = {
  responsive: true,
  plugins: {
    legend: {
      position: "top" as const,
    },
    title: {
      display: true,
      text: "Population Chart",
    },
    // @ts-expect-error TODO
    customCanvasBackgroundColor: {
      color: '#ffffffbf',
    }
  },
};

type Props = {
  data: Population[];
};

function Chart({ data: rawData }: Props) {
  const { setSelectedPoint, setSelectedDataset } = useAppContext();
  const chartRef = useRef(null);

  const handlePointClick = (
    event: React.MouseEvent<HTMLCanvasElement, MouseEvent>
  ) => {
    const { index, datasetIndex } = getElementAtEvent(
      chartRef.current!,
      event
    )[0];
    const dataset = rawData[datasetIndex];
    setSelectedPoint(dataset.population_data[index]);
    setSelectedDataset(dataset);
  };

  const data: ChartData<"line", Population["population_data"], string> =
    useMemo(
      () => ({
        datasets: rawData.map(
          ({ country: { name, code }, population_data }, i) => ({
            label: name,
            datasetKeyProvider: code,
            data: population_data,
            parsing: {
              xAxisKey: "year",
              yAxisKey: "population",
            },
            fill: true,
            order: i,
            type: "line",
          })
        ),
      }),
      [rawData]
    );

  return (
      <Line
        height="100%"
        ref={chartRef}
        options={options}
        data={data}
        onClick={handlePointClick}
        plugins={[plugin]}
        style={{borderRadius: "20px"}}
      />

  );
}

export default Chart;
