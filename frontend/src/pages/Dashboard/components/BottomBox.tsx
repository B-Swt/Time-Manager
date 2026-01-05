import React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts';

const BottomBox: React.FC = () => {
    return (
        <div style={styles.container}>
            <div style={styles.bottomBox}>
                <h1 style={styles.title}>Bar Chart</h1>
                <BarChart
                    xAxis={[
                        {
                            id: 'barCategories',
                            data: ['bar A', 'bar B', 'bar C'],
                        },
                    ]}
                    series={[
                        {
                            data: [2, 5, 3],
                        },
                    ]}
                    height={300}
                    
                />
            </div>

            <div style={styles.bottomBox}>
                <h1 style={styles.title}>Line Chart</h1>
                <LineChart
                    xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
                    series={[
                        {
                            data: [2, 5.5, 2, 8.5, 1.5, 5],
                            area: true,
                        },
                    ]}
                    height={300}
                />
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: "flex",
        gap: "20px",
        flexDirection: "row" as const,
        justifyContent: "space-between" as const,
    },
    bottomBox: {
        display: "flex",
        gap: "20px",
        borderRadius: "12px",
        padding: "20px",
        backgroundColor: "#f5f5f5",
        flexDirection: "column" as const,
        justifyContent: "flex-start" as const,
        flex: 1,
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
    title: {
        margin: 0,
        fontSize: "18px",
        color: "#333",
        fontWeight: "400",
        alignSelf: "flex-start" as const,
    },
};
export default BottomBox;