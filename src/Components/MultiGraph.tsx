import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Legend,
    Tooltip,
    type ChartOptions
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Legend,
    Tooltip
);

type GraphProps = {
    pid: number[];
    error: number[];
    output: number[];
};

export default function MultiGraph({
                                     pid,
                                     error,
                                     output
                                 }: GraphProps) {

    const labels = pid.map((_, i) => i);

    const data = {
        labels,
        datasets: [
            {
                label: "PID Value",
                data: pid,
                borderColor: "blue",
                tension: 0,
                pointRadius: 0
            },
            {
                label: "Error",
                data: error,
                borderColor: "red",
                tension: 0,
                pointRadius: 0
            },
            {
                label: "Control Output",
                data: output,
                borderColor: "green",
                tension: 0,
                pointRadius: 0
            }
        ]
    };

    const options: ChartOptions<"line"> = {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 0 },

        interaction: {
            mode: "index",
            intersect: false
        },

        plugins: {
            legend: {
                position: "top",
                align: "start"
            }
        }
    };

    return (
        <div
            style={{
                width: "850px",
                height: "800px",
                position: "relative"
            }}
        >
            <Line data={data} options={options} />
        </div>
    );
}