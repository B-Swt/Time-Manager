import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { createNewUser, fetchDataToStores, getTeams, getUsers } from "../../api/requests";
import Button from "../../components/ui/button";
import { InputBasic } from "../../components/ui/inputBasic";
import Select from "../../components/ui/select";
import type { RootState } from "../../store/index";
import type { Manager, Team, User } from "../../types/types";
import "./index.css";

interface SignupProps {
    setShowSignupForm?: (val: boolean) => void;
}

export const Signup: React.FC<SignupProps> = ({ setShowSignupForm }) => {
    const [firstName, setFirstName] = useState("EREN");
    const [lastName, setLastName] = useState("VARLI");
    const [email, setEmail] = useState("erenvarli@test.com");
    const [phoneNumber, setPhoneNumber] = useState("0612345678");
    const [password, setPassword] = useState("Password123!");
    const [role, setRole] = useState("employee");
    const managers = useSelector((state: RootState) => state.loadedData.detail.managers);
    const teams = useSelector((state: RootState) => state.loadedData.detail.teams);
    const [manager, setManager] = useState("");
    const [team, setTeam] = useState("");
    const sessionUser = useSelector((state: RootState) => state.userData.user);
    let roleOptions = [] as any[];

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

    const handleCreateUserAccount = async () => {
        const payload = {
            firstName,
            lastName,
            email,
            phoneNumber,
            password,
            role: role,
            manager: manager,
            team: team
        }

        console.log("Creating user with payload:", payload);
        await createNewUser(payload as User);
        fetchDataToStores();

        if (setShowSignupForm) {
            setShowSignupForm(false);
        }
    }

    useEffect(() => {
        loadDisplay()
    }, []);

    const loadDisplay = () => {
        getUsers();
        getTeams();
    }

    return (
        <div className="signup-container">
            <div>
                <h3 className="signup-title">Create an Account</h3>
                <p className="signup-subtitle">Fill in the user information and confirm.</p>
            </div>

            <div className="signup-form">
                <div className="signup-input-box">
                    <InputBasic text="First Name" placeholder="Ex: Marie" value={firstName} setValue={setFirstName} />
                    <InputBasic text="Last Name" placeholder="Ex: Dupont" value={lastName} setValue={setLastName} />
                </div>
                <div className="signup-input-box">
                    <InputBasic text="Email" placeholder="Ex: marie.dupont@example.com" value={email} setValue={setEmail} />
                </div>
                <div className="signup-input-box">
                    <InputBasic maxLength={10} text="Phone" placeholder="Ex: +33 6 12 34 56 78" value={phoneNumber} setValue={setPhoneNumber} />
                    <InputBasic type="password" text="Password" placeholder="●●●●●" value={password} setValue={setPassword} />
                </div>
                <div className="signup-input-box">
                    <Select label="Choose a role" options={roleOptions} placeholder={role === "employee" ? "Employee" : "Manager"} value={role} onChange={(value) => setRole(value)} />
                </div>
                {role === "employee" &&
                    <div className="signup-input-box">
                        {managers && <Select type="manager" label="Choose a manager" options={managersOptions} placeholder={manager || "Select a manager"} value={manager} onChange={(value) => setManager(value)} />}
                    </div>
                }
                <div className="signup-input-box">
                    {teams && <Select type="team" label="Choose a team" options={teamsOptions} placeholder={team || "Select a team"} value={team} onChange={(value) => setTeam(value)} />}
                </div>
                <div className="signup-button-container">
                    <Button text="Create Account" onClick={handleCreateUserAccount} type="submit" />
                </div>
            </div>
        </div>
    )
}