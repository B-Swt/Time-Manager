import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { ManagerDashboard } from "./ManagerDashboard";
import { EmployeeDashboard } from "./EmployeeDashboard";
import { useEffect, useState } from "react";
import { getTeams, getUsers } from "../../api/requests";
import "./index.css";
import { EditUser } from "../Users/EditUser";

const Dashboard = () => {
    const sessionUser = useSelector((state: RootState) => state.userData.user);
    const [showModal, setShowModal] = useState<boolean>(false);
    const [editUserForm, setEditUserForm] = useState<boolean>(false);

    useEffect(() => {
        getTeams();
        getUsers();
    }, [sessionUser]);

    useEffect(() => {
        console.log("Edit User Form State:", editUserForm);
    }, [editUserForm]);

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
                    <h3 className="dashboard-user-name" onClick={() => setShowModal(!showModal)}>{sessionUser?.firstName} {sessionUser?.lastName}</h3>
                </div>

                {showModal && (
                    <div className="user-modal">
                        <p><strong>Email:</strong> {sessionUser?.email}</p>
                        <p><strong>Phone:</strong> {sessionUser?.phoneNumber}</p>
                        <p><strong>Role:</strong> {sessionUser?.role}</p>
                        <button className="edit-button" onClick={() => setEditUserForm(true)}>Edit</button>
                    </div>
                )}
            </div>
            {editUserForm && (
                <div className="edit-modal">
                    <EditUser user={sessionUser} setEditUserForm={setEditUserForm} setShowModal={setShowModal}/>
                </div>
            )}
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