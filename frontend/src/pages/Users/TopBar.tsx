import "./index.css";

interface TopBarProps {
 setShowSignupForm: (val: boolean) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ setShowSignupForm }) => {
 return (
  <div className="users-topbar">
   <div>
    <h1 className="users-topbar-title">
     Users
    </h1>
   </div>
   <div>
    <button className="users-topbar-button" onClick={() => setShowSignupForm(true)}>
     New User
    </button>
   </div>
  </div>
 )
}