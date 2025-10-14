import { useEffect, useState } from "react";
import { createNewUser, getTeams, getUsers } from "../../../api/requests";
import Button from "../../components/ui/button";
import { InputBasic } from "../../components/ui/input";
import Select from "../../components/ui/select";
import "./signup.css";

export const Signup = () => {
 const [firstName, setFirstName] = useState("Eren");
 const [lastName, setLastName] = useState("Varli");
 const [email, setEmail] = useState("erenvarli@test.com");
 const [phoneNumber, setPhoneNumber] = useState("0612345678");
 const [password, setPassword] = useState("Pass123@");
 const [users, setUsers] = useState([]);
 const [teams, setTeams] = useState([]);
 const [managerId, setManagerId] = useState("");
 const [teamsId, setTeamsId] = useState("");

 const userOptions = users.map((user: any) => ({
  id: user._id,
  label: `${user.firstName} ${user.lastName}`,
  value: user._id
 }));

 const teamsOptions = teams.map((teams: any) => ({
  id: teams._id,
  label: `${teams.name}`,
  value: teams._id
 }));

 useEffect(() => {
  console.log("Manager selected value => ", managerId)
  console.log("Teams selected value => ", teamsId)
 }, [managerId, teamsId]);

 useEffect(() => {
  fetchUsers();
  fetchTeams();
 }, []);

 const fetchUsers = async () => {
  const data = await getUsers();
  setUsers(data);
 }

 const fetchTeams = async () => {
  const data = await getTeams();
  setTeams(data);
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

  console.log("payload : ", payload)
  const req = createNewUser(payload);
  alert(req);

 }

 return (
  <div className="container">
   <div>
    <h3 className="title italic">Créer un compte</h3>
    <p className="subtitle">Renseignez les informations de l'utilisateur puis validez. </p>
   </div>

   <div className="form">
    <div className="flex-row input-box">
     <InputBasic text="Prénom" placeholder="Ex: Marie" value={firstName} setValue={setFirstName} />
     <InputBasic text="Nom" placeholder="Ex: Dupont" value={lastName} setValue={setLastName} />
    </div>
    <div className="flex-row input-box">
     <InputBasic text="Email" placeholder="Ex: marie.dupont@exemple.com" value={email} setValue={setEmail} xl />
    </div>
    <div className="flex-row input-box">
     <InputBasic text="Téléphone" placeholder="Ex: +33 6 12 34 56 78" value={phoneNumber} setValue={setPhoneNumber} />
     <InputBasic text="Mot de passe" placeholder="●●●●●" value={password} setValue={setPassword} />
    </div>
    <div className="flex-row input-box">
     {users && <Select options={userOptions} placeholder="Sélectionnez un manager" value={managerId} onChange={(value) => setManagerId(value)} />}
     {teams && <Select options={teamsOptions} placeholder="Sélectionnez un manager" value={teamsId} onChange={(value) => setTeamsId(value)} />}
    </div>
    <div className="flex-row right margin-top">
     <Button text="Créer le compte" onClick={handleCreateUserAccount} type="submit" />
    </div>
   </div>
  </div>
 )
}