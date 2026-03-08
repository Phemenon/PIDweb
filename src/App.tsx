import NumberCommitInput from "./Components/NumberCommitInput.tsx";
import Graph from "./Components/Graph.tsx";
import {useEffect, useState} from "react";
import MultiGraph from "./Components/MultiGraph.tsx";


function App() {
    const [labels, setLabels] = useState<string[]>([]);
    const [values, setValues] = useState<number[]>([]);
    const [pidValues, setPidValues] = useState<number[]>([]);
    const [errorValues, setErrorValues] = useState<number[]>([]);
    const [outputValues, setOutputValues] = useState<number[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {

            const newPid = Math.random();
            const newError = Math.random();
            const newOutput = Math.random();

            setPidValues(prev => [...prev.slice(-100), newPid]);
            setErrorValues(prev => [...prev.slice(-100), newError]);
            setOutputValues(prev => [...prev.slice(-100), newOutput]);

        }, 200);

        return () => clearInterval(interval);
    }, []);

    const addValue = () => {

        // generate random value
        const newValue = Math.floor(Math.random() * 100);

        const newLabel = (labels.length + 1).toString();

        setLabels(prev => [...prev, newLabel]);
        setValues(prev => [...prev, newValue]);
    };

    const handleValue = (value: number) => {

        const result = value * 10;

        console.log("Value:", value);
        console.log("Value x10:", result);
    };

    return (
        <>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "fit-content(600px) fit-content fit-content fit-content ",
                    gridTemplateRows: "80px 1fr",
                    height: "100vh",
                    gap: "20px",
                    padding: "20px",
                }}
            >
                {/* Title */}
                <div
                    style={{
                        gridColumn: "1 / 5",
                        textAlign: "center",
                        fontSize: "28px",
                        fontWeight: "bold",
                    }}
                >
                    PID Balance Beam
                </div>

                {/* Control Panel */}
                <div
                    style={{
                        border: "2px solid #444",
                        padding: "20px",
                        width: "fit-content"
                    }}
                >
                    <h2>Control</h2>
                    <h3>PID</h3>
                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                        }}
                    >
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                    </div>
                    <h3>Header2</h3>
                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                        }}
                    >
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                    </div>
                    <h3>Header3</h3>
                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                        }}
                    >
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                    </div>
                </div>

                {/* Graph Area */}
                <div
                    style={{
                        border: "2px solid #444",
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <h2>Graph Area</h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "600px 1fr 220px",
                            gridTemplateRows: "80px 1fr",
                            height: "100vh",
                            width: "fit-content",
                            gap: "20px",
                            padding: "20px",
                        }}
                    >
                        <MultiGraph
                            pid={pidValues}
                            error={errorValues}
                            output={outputValues}
                        />
                    </div>
                </div>

                {/* Graph Controls */}
                <div
                    style={{
                        border: "2px solid #444",
                        padding: "20px",
                        width: "fit-content"
                    }}
                >
                    <h2> Graph Control </h2>
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "15px",
                    }}>
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                        <NumberCommitInput onCommit={handleValue} />
                    </div>
                </div>

                {/* Sub-Graph Display */}
                <div
                    style={{
                        border: "2px solid #444",
                        padding: "20px",
                        width: "fit-content"
                    }}
                >
                    <h2> Sub-Graph </h2>
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "100px",
                    }}>
                        <div
                            style={{
                                display: "flex",
                                gap: "80px",
                            }}
                        >
                            <div
                                style={{
                                    width: "820px",
                                    height: "315px",
                                    position: "relative"
                                }}
                            >
                                <Graph values={values} />
                            </div>
                            <div
                                style={{
                                    width: "820px",
                                    height: "315px",
                                    position: "relative"
                                }}
                            >
                                <Graph values={values} />
                            </div>
                            <div
                                style={{
                                    width: "820px",
                                    height: "315px",
                                    position: "relative"
                                }}
                            >
                                <Graph values={values} />
                            </div>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                gap: "80px",
                            }}
                        >
                            <div
                                style={{
                                    width: "820px",
                                    height: "315px",
                                    position: "relative"
                                }}
                            >
                                <Graph values={values} />
                            </div>
                            <div
                                style={{
                                    width: "820px",
                                    height: "315px",
                                    position: "relative"
                                }}
                            >
                                <Graph values={values} />
                            </div>
                            <div
                                style={{
                                    width: "820px",
                                    height: "315px",
                                    position: "relative"
                                }}
                            >
                                <Graph values={values} />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default App;