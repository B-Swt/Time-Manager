import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { ManagerDashboard } from "./ManagerDashboard";
import { EmployeeDashboard } from "./EmployeeDashboard";
import { useEffect } from "react";

const Dashboard = () => {
    const sessionUser = useSelector((state: RootState) => state.userData.user);

    useEffect(() => {
        console.log("Session User:", sessionUser);
    }, [sessionUser]);

    return (
        <div>
            <div style={styles.header}>
                <div>
                    {sessionUser?.role === "manager" ? (
                        <h3 style={styles.role}>Manager</h3>
                    ) : (
                        <h3 style={styles.role}>Employee</h3>
                    )}
                </div>
                <div style={styles.nameContainer}>
                    <h3 style={styles.userName}>{sessionUser?.firstname} {sessionUser?.lastname}</h3>
                </div>
            </div>
            <div>
                {sessionUser?.role === "manager" ? (
                    <ManagerDashboard />
                ) : (
                    <EmployeeDashboard />
                )}
            </div>
        </div>
    );
};

const styles = {
    header: {
        height: 60,
        marginBottom: 20,
        borderRadius: 12,
        padding: "0 20px",
        backgroundColor: "#efefefff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
    },
    nameContainer: {
        padding: "3px 26px",
        backgroundColor: "#3830a315",
        borderRadius: 20,
        border: "1px solid #3730A3",
        alignSelf: "center",
    },
    userName: {
        margin: 0,
        fontSize: 18,
        color: "#3730A3",
        fontWeight: "400",
    },
    role: {
        margin: 0,
        fontSize: 16,
        color: "#6b7280",
        fontWeight: "400",
    },
};

export default Dashboard;