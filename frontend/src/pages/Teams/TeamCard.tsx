import type { CSSProperties } from "react";
import type { Teams, User } from "../../types/types";

interface TeamCardProps {
  team: Teams;
  manager?: User;
  members: User[];
  onViewDetails: (team: Teams) => void;
}

export const TeamCard = ({ team, manager, members, onViewDetails }: TeamCardProps) => {
  const handleViewDetails = () => {
    onViewDetails(team);
  };

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h3 style={styles.teamName}>{team.name}</h3>
        <p style={styles.managerName}>
          Manager: {manager ? `${manager.firstName} ${manager.lastName}` : "Unknown"}
        </p>
      </div>

      <div style={styles.membersContainer}>
        {members.length > 0 ? (
          members.slice(0, 5).map((member) => (
            <div key={member._id} style={styles.memberChip}>
              <span style={styles.memberAvatar}>
                {member.firstName?.[0]}{member.lastName?.[0]}
              </span>
              <span style={styles.memberName}>
                {member.firstName} {member.lastName}
              </span>
            </div>
          ))
        ) : (
          <p style={styles.noMembers}>No members yet</p>
        )}
        {members.length > 5 && (
          <div style={styles.moreMembersChip}>
            +{members.length - 5} more
          </div>
        )}
      </div>

      <button style={styles.viewButton} onClick={handleViewDetails}>
        View details
      </button>
    </div>
  );
};

const styles: { [key: string]: CSSProperties } = {
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    transition: "box-shadow 0.2s",
    cursor: "default",
  },
  cardHeader: {
    borderBottom: "1px solid #f0f0f0",
    paddingBottom: "12px",
  },
  teamName: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1a1a2e",
    margin: "0 0 8px 0",
  },
  managerName: {
    fontSize: "14px",
    color: "#666",
    margin: 0,
  },
  membersContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    minHeight: "40px",
    alignItems: "flex-start",
  },
  memberChip: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: "#f8f9fa",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    border: "1px solid #e9ecef",
  },
  memberAvatar: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    backgroundColor: "#000000",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "10px",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  memberName: {
    color: "#333",
    fontWeight: "500",
  },
  moreMembersChip: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#e8e8ff",
    color: "#5555ff",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "500",
  },
  noMembers: {
    fontSize: "13px",
    color: "#999",
    margin: 0,
  },
  viewButton: {
    backgroundColor: "transparent",
    color: "#666",
    border: "1px solid #ddd",
    borderRadius: "6px",
    padding: "8px 16px",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.2s",
    marginTop: "auto",
  },
};
