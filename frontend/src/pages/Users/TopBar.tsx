import type { CSSProperties } from "react";

interface TopBarProps {
 setShowSignupForm: (val: boolean) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ setShowSignupForm }) => {
 return (
  <div style={styles.topBar}>
   <div>
    <h1 style={styles.title}>
     Users
    </h1>
   </div>
   <div>
    <button style={styles.button} onClick={() => setShowSignupForm(true)}>
     New User
    </button>
   </div>
  </div>
 )
}

const styles: { topBar: CSSProperties; button: CSSProperties; title: CSSProperties } = {
 topBar: {
  backgroundColor: "#fff",
  borderRadius: 12,
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: 20,
  border: "solid 1px #E4E7EC"
 },
 button:
 {
  backgroundColor: "#111827",
  padding: "12px 48px",
  color: "#ffffffff",
  border: "none",
  borderRadius: 12,
  fontSize: 14,
  cursor: "pointer"
 },
 title: {
  color: "black",
  fontSize: 18,
  fontWeight: 600

 }
}