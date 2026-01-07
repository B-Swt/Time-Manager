import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { ManagerDashboard } from "./ManagerDashboard";
import { EmployeeDashboard } from "./EmployeeDashboard";
import { useEffect } from "react";
import { getTeams, getUsers } from "../../api/requests";
import "./index.css";

const Dashboard = () => {
    const sessionUser = useSelector((state: RootState) => state.userData.user);

    useEffect(() => {
        getTeams();
        getUsers();
    }, [sessionUser]);

    return (
        <div>
            <div className="dashboard-header">
                <div>
                    {sessionUser?.role === "manager" ? (
                        <h3 className="dashboard-role">Manager</h3>
                    ) : (
                        <h3 className="dashboard-role">Employee</h3>
                    )}
                </div>
                <div className="dashboard-name-container">
                    <h3 className="dashboard-user-name">{sessionUser?.firstName} {sessionUser?.lastName}</h3>
                </div>
            </div>
            <div>
                {sessionUser?.role === "manager" || sessionUser?.role === "admin" ? (
                    <ManagerDashboard />
                ) : (
                    <EmployeeDashboard />
                )}
            </div>
        </div>
    );
};

export default Dashboard;