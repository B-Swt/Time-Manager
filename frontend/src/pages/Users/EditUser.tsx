import { useState, type CSSProperties } from "react";
import { useSelector } from "react-redux";
import { updateUser } from "../../api/requests";
import Button from "../../components/ui/button";
import { InputBasic } from "../../components/ui/inputBasic";
import Select from "../../components/ui/select";
import type { RootState } from "../../store/";
import type { Employee, Manager, Team, User } from "../../types/types";

interface EditUserProps {
 user: Employee,
 setEditUserForm: (val: boolean) => void;
}

export const EditUser: React.FC<EditUserProps> = ({ user, setEditUserForm }) => {
 const [lastName, setLastName] = useState(user.lastName);
 const [firstName, setFirstName] = useState(user.firstName);
 const [email, setEmail] = useState(user.email);
 const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber);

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
   phoneNumber,
   role: "employee",
   manager: manager,
   team: team
  }
  const req = await updateUser(user._id, payload)
  if (req) {
   setEditUserForm(false);
  }
 }

 return (
  <>
   <div style={styles.form}>
    <h1 style={styles.title}>Editing {user.firstName} {user.lastName}...</h1>
    <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
     <div style={styles.item}>
      <InputBasic text="Lastname" placeholder="Ex: Dupont" value={lastName} setValue={setLastName} />
     </div>
     <div style={styles.item}>
      <InputBasic text="Firstname" placeholder="Ex: Marie" value={firstName} setValue={setFirstName} />
     </div>
    </div>
    <div style={styles.item}>
     <InputBasic text="Email" placeholder="Ex: marie.dupont@exemple.com" value={email} setValue={setEmail} xl />
    </div>
    <div style={styles.item}>
     <InputBasic text="Phone Number" placeholder="Ex: +33 6 12 34 56 78" value={phoneNumber} setValue={setPhoneNumber} />
    </div>
    <div style={styles.item}>
     <h6 style={styles.label}>Manager</h6>
     {managers && <Select type="manager" options={managersOptions} placeholder={user.manager ? user.manager : "Choose a manager"} value={user.manager ? user.manager : manager} onChange={(value) => setManager(value)} />}
    </div>

    <div style={styles.item}>
     <h6 style={styles.label}>Team</h6>
     {teams && <Select type="teams" options={teamsOptions} placeholder={user.team ? user.team : "Choose a team"} value={user.team ? user.team : team} onChange={(value) => setTeam(value)} />}
    </div>
    <div style={{ marginTop: 25 }}>
     <Button text="Save changes" onClick={() => handleUpdateUser(user)} />
    </div>
   </div>
  </>
 )
}


const styles: { form: CSSProperties; item: CSSProperties; label: CSSProperties; title: CSSProperties } = {
 form: {
  backgroundColor: "white",
  padding: 25,
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
  position: "relative",
  borderRadius: 12,
 },
 item: {
  marginBottom: 25
 },
 label: {
  color: '#000',
  textAlign: 'left' as const,
  fontWeight: '500',
  fontSize: '13px',
  fontStyle: 'italic' as const,
  marginBottom: '15px',
 },
 title: {
  color: '#000',
  fontSize: '28px',
  fontWeight: 'bold',
  textAlign: 'left' as const,
  marginBottom: 30,
  fontStyle: 'italic',
 }
}