import { useEffect, useState } from "react";
import mqtt, { MqttClient } from "mqtt";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LineElement,
    PointElement,
    LinearScale,
    CategoryScale
} from "chart.js";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale);

const MqttChart: React.FC = () => {

    // store timestamps
    const [labels, setLabels] = useState<string[]>([]);

    // store sensor values
    const [values, setValues] = useState<number[]>([]);

    useEffect(() => {

        // connect to MQTT broker via WebSocket
        const client: MqttClient = mqtt.connect("ws://broker.emqx.io:8083/mqtt");

        // event when connected
        client.on("connect", () => {
            console.log("Connected to MQTT broker");

            // subscribe to topic
            client.subscribe("sensor/temperature");
        });

        // event when receiving message
        client.on("message", (_topic: string, payload: Buffer) => {

            // convert buffer -> string -> number
            const value: number = parseFloat(payload.toString());

            const time: string = new Date().toLocaleTimeString();

            // update labels (limit 20)
            setLabels(prev => [...prev, time].slice(-20));

            // update values
            setValues(prev => [...prev, value].slice(-20));
        });

        // cleanup connection
        return () => {
            client.end();
        };

    }, []);

    const data = {
        labels: labels,
        datasets: [
            {
                label: "Temperature",
                data: values,
                borderColor: "blue",
                tension: 0.2
            }
        ]
    };

    return (
        <div style={{ width: "700px", margin: "auto" }}>
            <h2>MQTT Temperature Graph</h2>
            <Line data={data} />
        </div>
    );
};

export default MqttChart;