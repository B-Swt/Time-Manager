import React from 'react';

const BottomBox: React.FC = () => {
    return (
        <div style={styles.bottomBox}>
            <h1 style={styles.bottomBoxTitle}>Recent Activities</h1>
            <div style={styles.separator}></div>
            <h3 style={styles.bottomBoxContent}>Coming Soon...</h3>
        </div>
    );
};

const styles = {
    bottomBox: {
        display: "flex",
        gap: "20px",
        borderRadius: "12px",
        padding: "20px",
        height: "200px",
        backgroundColor: "#f5f5f5",
        flexDirection: "column" as const,
        justifyContent: "flex-start" as const,
    },
    bottomBoxTitle: {
        margin: 0,
        fontSize: "16px",
        color: "#333",
        fontWeight: "500",
        alignSelf: "flex-start" as const,
    },
    separator: {
        height: "1px",
        backgroundColor: "#ccc",
    },
    bottomBoxContent: {
        fontSize: "24px",
        fontWeight: "300",
        color: "#343434ff",
        alignSelf: "flex-start" as const,
        justifyContent: "flex-start" as const,
    },
};
export default BottomBox;