import React from "react";

interface ActionButtonProps {
    label: string;                 // text shown on button
    onClick: () => void;           // function executed when clicked
    style?: React.CSSProperties;   // optional custom style
}

const ActionButton: React.FC<ActionButtonProps> = ({ label, onClick, style }) => {
    return (
        <button
            onClick={onClick}
            style={{
                padding: "10px 16px",
                fontSize: "16px",
                borderRadius: "6px",
                border: "none",
                cursor: "pointer",
                backgroundColor: "#4CAF50",
                color: "white",
                ...style
            }}
        >
            {label}
        </button>
    );
};

export default ActionButton;