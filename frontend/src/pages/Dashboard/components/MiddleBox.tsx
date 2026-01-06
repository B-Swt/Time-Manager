import React from 'react';
import type { Clock } from '../../../types/types';

interface MiddleBoxProps {
    clocks?: Clock[];
}

const MiddleBox: React.FC<MiddleBoxProps> = ({ clocks = [] }) => {
    return (
        <div style={styles.middleBox}>
            <h1 style={styles.middleBoxTitle}>Recent Activities</h1>
            <div style={{...styles.middleBoxContent, overflowY: 'auto', maxHeight: '150px'}}>
                {clocks.length > 0 ? (
                    clocks.map((clock, index) => (
                        <div key={index}>
                            {clock.arrival_time && <h1 style={styles.activityArrive}>{clock.userFirstName} {clock.userLastName} arrived {new Date(clock.arrival_time).toLocaleTimeString()}</h1>}
                            {clock.departure_time && <h1 style={styles.activityDepart}>{clock.userFirstName} {clock.userLastName} pointed {new Date(clock.departure_time).toLocaleTimeString()}</h1>}
                        </div>
                    ))
                ) : (
                    <p style={{ color: '#666', fontSize: '14px' }}>No recent activities</p>
                )}
            </div>
        </div>
    );
};

const styles = {
    middleBox: {
        display: "flex",
        gap: "20px",
        borderRadius: "12px",
        padding: "20px",
        height: "200px",
        backgroundColor: "#f5f5f5",
        flexDirection: "column" as const,
        justifyContent: "flex-start" as const,
    },
    middleBoxTitle: {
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
    middleBoxContent: {
        fontSize: "24px",
        fontWeight: "300",
        color: "#343434ff",
        alignSelf: "flex-start" as const,
        justifyContent: "flex-start" as const,
        width: "100%",
        textAlign: "left" as const,
    },
    activityArrive: {
        margin: "5px 0",
        fontSize: "14px",
        color: "#555",
        fontWeight: "400",
        backgroundColor: "#e3e3e3ff",
        borderRadius: "4px",
        padding: "2px 4px",
    },
    activityDepart: {
        margin: "5px 0",
        fontSize: "14px",
        color: "#555",
        fontWeight: "400",
        backgroundColor: "#d2d2d2ff",
        borderRadius: "4px",
        padding: "2px 4px",
    },
};
export default MiddleBox;