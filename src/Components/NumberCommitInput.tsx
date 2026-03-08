import { useState } from "react";
import TextField from "./TextField";
import ActionButton from "./ActionButton";

interface NumberCommitInputProps {
    onCommit: (value: number) => void;
}

const NumberCommitInput: React.FC<NumberCommitInputProps> = ({ onCommit }) => {

    const [draftValue, setDraftValue] = useState("");

    const handleCommit = () => {
        const numberValue = Number(draftValue);

        if (isNaN(numberValue)) return;

        onCommit(numberValue);
    };

    return (
        <div
            style={{
                display: "flex",
                gap: "10px",
                width: "100%"
            }}
        >
            <TextField
                value={draftValue}
                onChange={(v) => {
                    if (/^-?\d*$/.test(v)) {
                        setDraftValue(v);
                    }
                }}
                placeholder="Enter number"
                style={{ flex: 1 }}
            />

            <ActionButton
                label="Apply"
                onClick={handleCommit}
            />
        </div>
    );
};

export default NumberCommitInput;