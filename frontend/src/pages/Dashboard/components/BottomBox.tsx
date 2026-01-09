import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { LineChart } from '@mui/x-charts';
import { PieChart } from '@mui/x-charts/PieChart';
import { getKPIs } from '../../../api/requests';

const BottomBox: React.FC = () => {
    const kpis = useSelector((state: any) => state.loadedData.detail.kpis);
    const clocks = useSelector((state: any) => state.clockData.clockHistory);
    const currentUser = useSelector((state: any) => state.userData.user);
    const [chartHeight, setChartHeight] = useState(300);
    const [totalArrivalsSum, setTotalArrivalsSum] = useState(0);
    const [totalDeparturesSum, setTotalDeparturesSum] = useState(0);

    useEffect(() => {
        getKPIs();
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 480) {
                setChartHeight(200);
            } else if (window.innerWidth <= 768) {
                setChartHeight(250);
            } else {
                setChartHeight(300);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const roleLabels = kpis?.usersByRole ? Object.keys(kpis.usersByRole) : ['employee', 'manager', 'admin'];
    const roleData = kpis?.usersByRole ? Object.values(kpis.usersByRole) as number[] : [0, 0, 0];

    const pieData = roleLabels.map((label, index) => ({
        id: index,
        value: roleData[index],
        label: label.charAt(0).toUpperCase() + label.slice(1),
    }));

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

        userClocks.sort((a: any, b: any) => new Date(a.arrival_time).getTime() - new Date(b.arrival_time).getTime());

        const dates: string[] = [];
        const hours: number[] = [];

        userClocks.forEach((clock: any) => {
            const arrivalTime = new Date(clock.arrival_time);
            const arrivalHour = arrivalTime.getHours();
            const arrivalMinutes = arrivalTime.getMinutes();

            dates.push(arrivalTime.toLocaleDateString('fr-FR', {
                month: 'short',
                day: 'numeric'
            }));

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

        userClocks.sort((a: any, b: any) => new Date(a.arrival_time).getTime() - new Date(b.arrival_time).getTime());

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

    const getTotalTimeOfWeekAllUsers = () => {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        let totalHours = 0;

        clocks.forEach((clock: any) => {
            const arrivalTime = clock.arrival_time ? new Date(clock.arrival_time) : null;
            const departureTime = clock.departure_time ? new Date(clock.departure_time) : null;

            if (arrivalTime && departureTime && arrivalTime >= oneWeekAgo) {
                const diffInMs = departureTime.getTime() - arrivalTime.getTime();
                const diffInHours = diffInMs / (1000 * 60 * 60);
                totalHours += diffInHours;
            }
        });

        return totalHours;
    }

    const getTotalTimeOfWeekSingleUser = () => {
        if (!currentUser?._id) {
            return 0;
        }

        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        let totalHours = 0;

        clocks.forEach((clock: any) => {
            if (clock.userId === currentUser._id ||
                clock.userId?._id === currentUser._id ||
                String(clock.userId) === String(currentUser._id)) {

                const arrivalTime = clock.arrival_time ? new Date(clock.arrival_time) : null;
                const departureTime = clock.departure_time ? new Date(clock.departure_time) : null;

                if (arrivalTime && departureTime && arrivalTime >= oneWeekAgo) {
                    const diffInMs = departureTime.getTime() - arrivalTime.getTime();
                    const diffInHours = diffInMs / (1000 * 60 * 60);
                    totalHours += diffInHours;
                }
            }
        });

        return totalHours;
    }

    const dailyArrivalData = getDailyArrivalTimes();
    const employeeArrivalsData = getEmployeeArrivals();

    return (
        <div className="bottom-main-container">
            <div className="bottom-charts-container">
                <div className="bottom-chart-box">
                    <h1 className="chart-title">Users by Role</h1>
                    <PieChart
                        series={[
                            {
                                data: pieData,
                            },
                        ]}
                        height={chartHeight}
                    />
                </div>

                {currentUser?.role === 'employee' && (
                    <div className="bottom-chart-box">
                        <h1 className="chart-title">Daily Arrival Times</h1>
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
                                height={chartHeight}
                            />
                        ) : (
                            <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                                No arrival data available
                            </p>
                        )}
                    </div>
                )}

                {currentUser?.role === 'employee' && (
                    <div className="bottom-wide-box">
                        <h1 className="chart-title">My Arrivals (Before vs After 9:00 AM)</h1>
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
                                height={chartHeight + 100}
                            />
                        ) : (
                            <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
                                No arrival data available
                            </p>
                        )}
                    </div>
                )}

                <div className="bottom-wide-box">
                    <h1 className="chart-title">Total time of week</h1>
                    <div className="total-time-content">
                        <span className="total-time-number">{currentUser.role === 'employee' ? getTotalTimeOfWeekSingleUser().toFixed(0) : getTotalTimeOfWeekAllUsers().toFixed(0)}</span>
                        <span className="total-time-unit">hours</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BottomBox;