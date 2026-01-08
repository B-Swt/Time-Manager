import { useState } from "react";
import { useSelector } from "react-redux";
import { updateUser } from "../../api/requests";
import Button from "../../components/ui/button";
import { InputBasic } from "../../components/ui/inputBasic";
import Select from "../../components/ui/select";
import type { RootState } from "../../store/";
import type { Employee, Manager, Team, User } from "../../types/types";
import "./index.css";

interface EditUserProps {
    user: Employee | any,
    setEditUserForm: (val: boolean) => void;
    setShowModal?: (val: boolean) => void;    
}

export const EditUser: React.FC<EditUserProps> = ({ user, setEditUserForm, setShowModal }) => {
    const [lastName, setLastName] = useState(user.lastName);
    const [firstName, setFirstName] = useState(user.firstName);
    const [email, setEmail] = useState(user.email);
    const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber);
    const [password, setPassword] = useState("");

    const managers = useSelector((state: RootState) => state.loadedData.detail.managers);
    const teams = useSelector((state: RootState) => state.loadedData.detail.teams);

    const [manager, setManager] = useState(user.manager);
    const [team, setTeam] = useState(user.team);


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
        const payload = {
            firstName,
            lastName,
            email,
            password,
            phoneNumber,
            role: "employee",
            manager: manager,
            team: team
        }
        const req = await updateUser(user._id, payload as User)
        if (req) {
            setEditUserForm(false);
        }
    }

    const handleCloseModal = () => {
        setEditUserForm(false);
        if (setShowModal) setShowModal(false);
    }

    return (
        <>
            <div className="edit-user-form">
                <h1 className="edit-user-title">Edit {user.firstName} {user.lastName}</h1>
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
                    <InputBasic type="password" text="Password" placeholder="●●●●●" value={password} setValue={setPassword} />
                </div>
                <div className="edit-user-item">
                    <InputBasic text="Phone Number" placeholder="Ex: +33 6 12 34 56 78" value={phoneNumber} setValue={setPhoneNumber} />
                </div>
                <div className="edit-user-item">
                    <h6 className="edit-user-label">Manager</h6>
                    {managers && <Select type="manager" options={managersOptions} placeholder={user.manager ? user.manager : "Choose a manager"} value={user.manager ? user.manager : manager} onChange={(value) => setManager(value)} />}
                </div>

                <div className="edit-user-item">
                    <h6 className="edit-user-label">Team</h6>
                    {teams && <Select type="teams" options={teamsOptions} placeholder={user.team ? user.team : "Choose a team"} value={user.team ? user.team : team} onChange={(value) => setTeam(value)} />}
                </div>
                <div className="edit-user-buttons-container">
                    <Button hasMaxWidth={false} text="Save changes" onClick={() => handleUpdateUser(user)} />
                    <button className="edit-user-cancel-button" onClick={() => handleCloseModal()}>Cancel</button>
                </div>
            </div>
        </>
    )
}