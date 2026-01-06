import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts';
import { PieChart } from '@mui/x-charts/PieChart';
import { getKPIs } from '../../../api/requests';

const BottomBox: React.FC = () => {
    const kpis = useSelector((state: any) => state.loadedData.detail.kpis);
    const clocks = useSelector((state: any) => state.clockData.clockHistory);
    const users = useSelector((state: any) => state.loadedData.detail.users);
    const currentUser = useSelector((state: any) => state.userData.user);

    useEffect(() => {
        getKPIs();
    }, []);

    const roleLabels = kpis?.usersByRole ? Object.keys(kpis.usersByRole) : ['employee', 'manager', 'admin'];
    const roleData = kpis?.usersByRole ? Object.values(kpis.usersByRole) as number[] : [0, 0, 0];

    // Données pour le PieChart
    const pieData = roleLabels.map((label, index) => ({
        id: index,
        value: roleData[index],
        label: label.charAt(0).toUpperCase() + label.slice(1),
    }));

    // Heures d'arrivée quotidiennes de l'utilisateur
    const getDailyArrivalTimes = () => {
        if (!currentUser?._id) {
            return { dates: [], hours: [] };
        }

        const userClocks = clocks.filter((clock: any) => {
            return (clock.userId === currentUser._id || 
                    clock.userId?._id === currentUser._id ||
                    String(clock.userId) === String(currentUser._id)) && 
                   clock.arrival_time;
        });

        const dates: string[] = [];
        const hours: number[] = [];

        userClocks.forEach((clock: any) => {
            const arrivalTime = new Date(clock.arrival_time);
            const arrivalHour = arrivalTime.getHours();
            const arrivalMinutes = arrivalTime.getMinutes();
            
            // Formater la date pour l'axe X
            dates.push(arrivalTime.toLocaleDateString('fr-FR', { 
                month: 'short', 
                day: 'numeric' 
            }));
            
            // Convertir en format décimal (ex: 9h30 = 9.5)
            hours.push(arrivalHour + (arrivalMinutes / 60));
        });

        return { dates, hours };
    };

    const getEmployeeArrivals = () => {
        if (!currentUser?._id) {
            return { dates: [], values: [] };
        }

        const userClocks = clocks.filter((clock: any) => {
            return (clock.userId === currentUser._id || 
                    clock.userId?._id === currentUser._id ||
                    String(clock.userId) === String(currentUser._id)) && 
                   clock.arrival_time;
        });

        const dates: string[] = [];
        const values: number[] = [];

        userClocks.forEach((clock: any) => {
            const arrivalTime = new Date(clock.arrival_time);
            const arrivalHour = arrivalTime.getHours();
            
            dates.push(arrivalTime.toLocaleDateString('fr-FR', { 
                month: 'short', 
                day: 'numeric' 
            }));
            
            if (arrivalHour === 9) {
                values.push(0);
            } else if (arrivalHour > 9) {
                values.push(-(arrivalHour - 9));
            } else {
                values.push(9 - arrivalHour);
            }
        });

        return { dates, values };
    };

    const dailyArrivalData = getDailyArrivalTimes();
    const employeeArrivalsData = getEmployeeArrivals();

    return (
        <div style={styles.mainContainer}>
            <div style={styles.container}>
                <div style={styles.bottomBox}>
                    <h1 style={styles.title}>Users by Role</h1>
                    <PieChart
                        series={[
                            {
                                data: pieData,
                            },
                        ]}
                        height={300}
                    />
                </div>

                <div style={styles.bottomBox}>
                    <h1 style={styles.title}>Daily Arrival Times</h1>
                    {dailyArrivalData.hours.length > 0 ? (
                        <LineChart
                            xAxis={[{ 
                                data: dailyArrivalData.dates,
                                scaleType: 'point' 
                            }]}
                            yAxis={[{
                                min: 0,
                                max: 24,
                                label: 'Hour'
                            }]}
                            series={[
                                {
                                    data: dailyArrivalData.hours,
                                    area: true,
                                    color: '#4CAF50',
                                    label: 'Arrival Time',
                                },
                            ]}
                            height={300}
                        />
                    ) : (
                        <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                            No arrival data available
                        </p>
                    )}
                </div>
            </div>

            {currentUser?.role === 'employee' && (
                <div style={styles.wideBox}>
                    <h1 style={styles.title}>My Arrivals (Before vs After 9:00 AM)</h1>
                    {employeeArrivalsData.values.length > 0 ? (
                        <LineChart
                            series={[{
                                data: employeeArrivalsData.values, 
                                area: true
                            }]}
                            xAxis={[{ 
                                data: employeeArrivalsData.dates,
                                scaleType: 'point' 
                            }]}
                            yAxis={[{
                                colorMap: {
                                    type: 'piecewise',
                                    thresholds: [0],
                                    colors: ['red', 'blue'],
                                }
                            }]}
                            height={400}
                        />
                    ) : (
                        <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                            No arrival data available
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

const styles = {
    mainContainer: {
        display: "flex",
        flexDirection: "column" as const,
        gap: "20px",
    },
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
    wideBox: {
        display: "flex",
        gap: "20px",
        borderRadius: "12px",
        padding: "20px",
        backgroundColor: "#f5f5f5",
        flexDirection: "column" as const,
        justifyContent: "flex-start" as const,
        width: "100%",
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