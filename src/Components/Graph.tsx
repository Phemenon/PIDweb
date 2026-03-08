import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement, type ChartOptions,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement);

type GraphProps = {
    values: number[];
};

export default function Graph({ values }: GraphProps) {
    const data = {
        labels: values.map((_, i) => i),
        datasets: [
            {
                label: "PID Value",
                data: values,
                borderColor: "blue",
                tension: 0,
            },
        ],
    };

    const options: ChartOptions<"line"> = {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 0
        }
    };

    return <Line data={data} options={options} />;
}