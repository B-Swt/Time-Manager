import { use, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { updateUser } from "../../api/requests";
import Button from "../../components/ui/button";
import { InputBasic } from "../../components/ui/inputBasic";
import Select from "../../components/ui/select";
import type { RootState } from "../../store/";
import type { Employee, Manager, Team, User } from "../../types/types";
import "./index.css";

interface EditUserProps {
    user: Employee,
    setEditUserForm: (val: boolean) => void;
    setShowModal?: (val: boolean) => void;
}

export const EditUser: React.FC<EditUserProps> = ({ user, setEditUserForm, setShowModal }) => {
    const [lastName, setLastName] = useState(user.lastName);
    const [firstName, setFirstName] = useState(user.firstName);
    const [email, setEmail] = useState(user.email);
    const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber);
    const [password, setPassword] = useState("");
    const [role, setRole] = useState(user.role);
    const sessionUser = useSelector((state: RootState) => state.userData.user);

    const managers = useSelector((state: RootState) => state.loadedData.detail.managers);
    const teams = useSelector((state: RootState) => state.loadedData.detail.teams);

    const [manager, setManager] = useState(user.manager);
    const [team, setTeam] = useState(user.team);

    const [managerId, setManagerId] = useState(user.managerId);

    const managersOptions = managers.map((user: Manager) => ({
        id: user._id,
        label: `${user.firstName} ${user.lastName}`,
        value: `${user.firstName} ${user.lastName}`
    }));

    const teamsOptions = teams.map((team: Team) => ({
        id: team._id,
        label: `${team.name}`,
        value: team.name
    }));

    const handleUpdateUser = async (user: User) => {
        console.log("Role selected:", role);
        console.log("Manager selected:", manager);

        const payload = {
            firstName,
            lastName,
            email,
            password,
            phoneNumber,
            role: role,
            manager: role === "employee" ? manager : null,
            managerId: role === "employee" ? managerId : null,
            team: team
        }

        console.log("Update Payload:", payload);
        const req = await updateUser(user._id, payload as User)
        if (req) {
            setEditUserForm(false);
        }
    }

    const handleCloseForm = () => {
        setEditUserForm(false);
        setShowModal && setShowModal(false);
    }

    const defineRoleOptions = () => {
        let roleOptions = [] as any[];

        if (sessionUser && sessionUser.role === "admin") {
            roleOptions = [
                { id: "employee", label: "Employee", value: "employee" },
                { id: "manager", label: "Manager", value: "manager" },
            ];
        } else if (sessionUser && sessionUser.role === "manager") {
            roleOptions = [
                { id: "employee", label: "Employee", value: "employee" },
            ];
        }

        return roleOptions;
    }

    return (
        <>
            <div className="edit-user-form">
                <h1 className="edit-user-title">Editing {user.firstName} {user.lastName}</h1>
                <div className="edit-user-row">
                    <div className="edit-user-item">
                        <InputBasic text="Lastname" placeholder="Ex: Dupont" value={lastName} setValue={setLastName} />
                    </div>
                    <div className="edit-user-item">
                        <InputBasic text="Firstname" placeholder="Ex: Marie" value={firstName} setValue={setFirstName} />
                    </div>
                </div>
                <div className="edit-user-item">
                    <InputBasic text="Email" placeholder="Ex: marie.dupont@exemple.com" value={email} setValue={setEmail} />
                </div>
                <div className="edit-user-item">
                    <InputBasic type="password" text="Password" placeholder="•••••••" value={password} setValue={setPassword} />
                </div>
                <div className="edit-user-item">
                    <InputBasic type="numeric" maxLength={10} text="Phone Number" placeholder="Ex: +33 6 12 34 56 78" value={phoneNumber} setValue={setPhoneNumber} />
                </div>

                <div className="edit-user-item">
                    <Select label="Choose a role" options={defineRoleOptions()} placeholder={role === "employee" ? "Employee" : "Manager"} value={role} onChange={(value) => setRole(value)} />
                </div>

                {user.role === "employee" && role === "employee" &&
                    <div className="edit-user-item">
                        <h6 className="edit-user-label">Manager</h6>
                        {managers && <Select type="manager" options={managersOptions} placeholder={manager || "Choose a manager"} value={manager} onChange={(value) => {
                            setManager(value);
                            const selectedManager = managers.find((m: Manager) => `${m.firstName} ${m.lastName}` === value);
                            if (selectedManager) {
                                setManagerId(selectedManager._id);
                            }
                        }} />}
                    </div>
                }
                <div className="edit-user-item">
                    <h6 className="edit-user-label">Default Team</h6>
                    {teams && <Select type="teams" options={teamsOptions} placeholder={user.team ? user.team : "Choose a team"} value={user.team ? user.team : team} onChange={(value) => setTeam(value)} />}
                </div>
                <div className="edit-user-submit">
                    <Button hasMaxWidth={false} text="Save changes" onClick={() => handleUpdateUser(user)} />
                    <button className="edit-user-cancel" onClick={handleCloseForm}>Cancel</button>
                </div>
            </div>
        </>
    )
}