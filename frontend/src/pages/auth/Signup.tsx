import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { createNewUser, fetchDataToStores, getUsers } from "../../api/requests";
import Button from "../../components/ui/button";
import { InputBasic } from "../../components/ui/inputBasic";
import Select from "../../components/ui/select";
import type { RootState } from "../../store/index";
import type { Manager, Team } from "../../types/types";

interface SignupProps {
 setShowSignupForm?: (val: boolean) => void;
}

export const Signup: React.FC<SignupProps> = ({ setShowSignupForm }) => {
 const [firstName, setFirstName] = useState("");
 const [lastName, setLastName] = useState("");
 const [email, setEmail] = useState("");
 const [phoneNumber, setPhoneNumber] = useState("");
 const [password, setPassword] = useState("");
 const [role, setRole] = useState("employee");

 const managers = useSelector((state: RootState) => state.loadedData.detail.managers);
 const teams = useSelector((state: RootState) => state.loadedData.detail.teams);

 const [manager, setManager] = useState("");
 const [team, setTeam] = useState("");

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

 const roleOptions = [
  { id: "employee", label: "Employee", value: "employee" },
  { id: "manager", label: "Manager", value: "manager" },
 ];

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

  await createNewUser(payload);
  fetchDataToStores();

  if (setShowSignupForm) {
   setShowSignupForm(false);
  }
 }

 useEffect(() => {
  getUsers();
 }, []);

 return (
  <div style={styles.container}>
   <div>
    <h3 style={styles.title}>Créer un compte</h3>
    <p style={styles.subTitle}>Renseignez les informations de l'utilisateur puis validez. </p>
   </div>

   <div style={styles.form}>
    <div style={styles.inputBox}>
     <InputBasic text="Prénom" placeholder="Ex: Marie" value={firstName} setValue={setFirstName} />
     <InputBasic text="Nom" placeholder="Ex: Dupont" value={lastName} setValue={setLastName} />
    </div>
    <div style={styles.inputBox}>
     <InputBasic text="Email" placeholder="Ex: marie.dupont@exemple.com" value={email} setValue={setEmail} xl />
    </div>
    <div style={styles.inputBox}>
     <InputBasic text="Téléphone" placeholder="Ex: +33 6 12 34 56 78" value={phoneNumber} setValue={setPhoneNumber} />
     <InputBasic text="Mot de passe" placeholder="●●●●●" value={password} setValue={setPassword} />
    </div>
    <div style={styles.inputBox}>
     <Select type="role" options={roleOptions} placeholder={role === "employee" ? "Employee" : "Manager"} value={role} onChange={(value) => setRole(value)} />
    </div>
    <div style={styles.inputBox}>
     {managers && <Select type="manager" options={managersOptions} placeholder={manager || "Sélectionnez un manager"} value={manager} onChange={(value) => setManager(value)} />}
     {teams && <Select type="teams" options={teamsOptions} placeholder={team || "Sélectionnez une équipe"} value={team} onChange={(value) => setTeam(value)} />}
    </div>
    <div style={styles.button}>
     <Button text="Créer le compte" onClick={handleCreateUserAccount} type="submit" />
    </div>
   </div>
  </div>
 )
}

const styles = {
 container: {
  border: '1px solid #e2e8f0',
  backgroundColor: '#fff',
  borderRadius: '20px',
  padding: '25px',
  width: '864px',
  height: '700px',
  display: 'flex',
  flexDirection: 'column' as const,
  margin: '0 auto',
 },
 form: {
  marginTop: 50
 },
 title: {
  color: '#000',
  fontSize: '28px',
  fontWeight: 'bold',
  textAlign: 'left' as const,
  marginBottom: 0,
  fontStyle: 'italic',
 },
 subTitle: {
  color: '#000',
  fontSize: '13px',
  fontWeight: '300',
  textAlign: 'left' as const,
 },
 inputBox: {
  display: 'flex',
  flexDirection: 'row' as const,
  justifyContent: 'space-between',
  gap: '50px',
  marginTop: '25px',
 },
 button: {
  marginTop: 50,
  marginBottom: 50,
  display: 'flex',
  justifyContent: 'flex-end',
 }
}
