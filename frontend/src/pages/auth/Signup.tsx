import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { createNewUser, getTeams, getUsers } from "../../api/requests";
import type { RootState } from "../../store/index";
import Button from "../../components/ui/button";
import { InputBasic } from "../../components/ui/inputBasic";
import Select from "../../components/ui/select";

interface Manager {
 _id: string;
 firstName: string;
 lastName: string;
}

interface Team {
 _id: string;
 name: string;
}

export const Signup = () => {
 const [firstName, setFirstName] = useState("Eren");
 const [lastName, setLastName] = useState("Varli");
 const [email, setEmail] = useState("erenvarli@test.com");
 const [phoneNumber, setPhoneNumber] = useState("0612345678");
 const [password, setPassword] = useState("Pass123@");

 const managers = useSelector((state: RootState) => state.loadedData.detail.managers);
 const teams = useSelector((state: RootState) => state.loadedData.detail.teams);

 const [managerId, setManagerId] = useState("");
 const [teamsId, setTeamsId] = useState("");

 const managersOptions = managers.map((user: Manager) => ({
  id: user._id,
  label: `${user.firstName} ${user.lastName}`,
  value: user._id
 }));

 const teamsOptions = teams.map((team: Team) => ({
  id: team._id,
  label: `${team.name}`,
  value: team._id
 }));

 useEffect(() => {
  fetchData()
 }, []);

 const fetchData = async () => {
  await getUsers();
  await getTeams();
 }

 const handleCreateUserAccount = () => {
  const payload = {
   firstName,
   lastName,
   email,
   phoneNumber,
   password,
   role: "employee",
   manager_id: managerId,
   team_id: teamsId
  }

  const req = createNewUser(payload);
  alert(req);
 }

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
     {managers && <Select options={managersOptions} placeholder="Sélectionnez un manager" value={managerId} onChange={(value) => setManagerId(value)} />}
     {teams && <Select options={teamsOptions} placeholder="Sélectionnez une équipe" value={teamsId} onChange={(value) => setTeamsId(value)} />}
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
