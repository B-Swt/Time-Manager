import { useEffect, useState, type CSSProperties } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchDataToStores, createTeam, updateTeam, deleteTeam, getTeams } from "../../api/requests";
import type { RootState } from "../../store/index";
import type { Teams as TeamType, User } from "../../types/types";
import { TeamCard } from "./TeamCard";
import { CreateTeamModal } from "./CreateTeamModal";
import { TeamDetailsModal } from "./TeamDetailsModal";
import { ManagerLayout } from "../../components/Layout/ManagerLayout";

export const Teams = () => {
  const navigate = useNavigate();
  const teams = useSelector((state: RootState) => state.loadedData.detail.teams);
  const users = useSelector((state: RootState) => state.loadedData.detail.users);
  const currentUser = useSelector((state: RootState) => state.userData.user);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<TeamType | null>(null);

  useEffect(() => {
    fetchDataToStores();
  }, []);

  // DEBUG: Log current state
  console.log("=== DEBUG TEAMS ===");
  console.log("currentUser:", currentUser);
  console.log("currentUser._id:", currentUser?._id);
  console.log("teams:", teams);
  console.log("teams managers:", teams.map((t: TeamType) => ({ name: t.name, manager: t.manager, manager_id: t.manager_id })));

  // Check if user is authenticated and is a manager
  if (!currentUser) {
    return (
      <div style={styles.container}>
        <div style={styles.notAuthenticatedCard}>
          <h2 style={styles.notAuthTitle}>Authentication Required</h2>
          <p style={styles.notAuthText}>
            You need to be logged in to view teams.
          </p>
          <p style={styles.notAuthText}>
            Please <a href="/signin" style={styles.link}>sign in</a> or{" "}
            <a href="/signup" style={styles.link}>sign up</a> to continue.
          </p>
        </div>
      </div>
    );
  }

  // Check if user is a manager
  if (currentUser.role !== "manager") {
    return (
      <ManagerLayout>
        <div style={styles.container}>
          <div style={styles.notAuthenticatedCard}>
            <h2 style={styles.notAuthTitle}>Access Denied</h2>
            <p style={styles.notAuthText}>
              You need to be a manager to access this page.
            </p>
            <button 
              onClick={() => navigate("/dashboard/employee")} 
              style={styles.backButton}
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </ManagerLayout>
    );
  }

  // Filter teams managed by current user
  const managedTeams = teams.filter((team: TeamType) => 
    (team.manager || team.manager_id) === currentUser?._id
  );

  // Filter teams by search query
  const filteredTeams = managedTeams.filter((team: TeamType) =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get team members for each team - using members array from team
  const getTeamMembers = (team: TeamType): User[] => {
    if (!team.members || team.members.length === 0) return [];
    return users.filter((user: User) => team.members.includes(user._id));
  };

  // Get manager info
  const getManager = (managerId: string): User | undefined => {
    return users.find((user: User) => user._id === managerId);
  };

  // Handle team creation
  const handleCreateTeam = async (teamName: string, selectedMembers: string[]) => {
    if (!currentUser || !currentUser._id) {
      return;
    }

    const payload = {
      name: teamName,
      description: `Team managed by ${currentUser.firstName} ${currentUser.lastName}`,
      manager: currentUser._id,
      members: selectedMembers,
    };

    try {
      await createTeam(payload);
      await fetchDataToStores();
      setShowCreateModal(false);
    } catch {
      alert("Failed to create team.");
    }
  };

  // Handle team update
  const handleUpdateTeam = async (teamId: string, teamName: string, description: string, selectedMembers: string[]) => {
    const payload = {
      name: teamName,
      description: description,
      members: selectedMembers,
    };

    try {
      await updateTeam(teamId, payload);
      setSelectedTeam(null);
    } catch {
      alert("Failed to update team.");
    }
  };

  // Handle team delete
  const handleDeleteTeam = async (teamId: string) => {
    try {
      await deleteTeam(teamId);
      setSelectedTeam(null);
    } catch {
      alert("Failed to delete team.");
    }
  };

  return (
    <ManagerLayout>
      <div style={styles.container}>
        {/* Header with Search and Create Button */}
        <div style={styles.header}>
          <input
            type="text"
            placeholder="Search teams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <button style={styles.createButton} onClick={() => setShowCreateModal(true)}>
            Create team
          </button>
        </div>

        {/* Teams Grid */}
        <div style={styles.teamsGrid}>
          {filteredTeams.map((team: TeamType) => {
            const manager = getManager(team.manager || team.manager_id || "");
            const members = getTeamMembers(team);
            
            return (
              <TeamCard
                key={team._id}
                team={team}
                manager={manager}
                members={members}
                onViewDetails={setSelectedTeam}
              />
            );
          })}
        </div>

        {/* Empty state */}
        {console.log("Filtered Teams:", filteredTeams, "Managed Teams:", managedTeams)}
        {filteredTeams.length === 0 && managedTeams.length > 0 && (
          <div style={styles.emptyState}>
            <p>No teams found matching "{searchQuery}"</p>
          </div>
        )}

        {managedTeams.length === 0 && (
          <div style={styles.emptyState}>
            <p>You don't have any teams yet. Create your first team!</p>
          </div>
        )}

        {/* Create Team Modal */}
        {showCreateModal && (
          <CreateTeamModal
            users={users}
            currentUser={currentUser}
            onClose={() => setShowCreateModal(false)}
            onCreateTeam={handleCreateTeam}
          />
        )}

        {/* Team Details Modal */}
        {selectedTeam && (
          <TeamDetailsModal
            team={selectedTeam}
            users={users}
            currentMembers={getTeamMembers(selectedTeam)}
            onClose={() => setSelectedTeam(null)}
            onUpdateTeam={handleUpdateTeam}
            onDeleteTeam={handleDeleteTeam}
          />
        )}
      </div>
    </ManagerLayout>
  );
};

const styles: { [key: string]: CSSProperties } = {
  container: {
    padding: "40px",
    minHeight: "100vh",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    marginBottom: "30px",
  },
  createButton: {
    backgroundColor: "#1a1a2e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "12px 24px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "background-color 0.2s",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  searchInput: {
    flex: 1,
    padding: "12px 16px",
    fontSize: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    outline: "none",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
  },
  teamsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "24px",
    marginTop: "20px",
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#999",
    fontSize: "16px",
  },
  notAuthenticatedCard: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "40px",
    maxWidth: "600px",
    margin: "60px auto",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  },
  notAuthTitle: {
    fontSize: "24px",
    fontWeight: "600",
    color: "#ff6b6b",
    marginBottom: "20px",
  },
  notAuthText: {
    fontSize: "16px",
    color: "#666",
    marginBottom: "12px",
    lineHeight: "1.6",
  },
  notAuthHint: {
    backgroundColor: "#fff3cd",
    border: "1px solid #ffc107",
    borderRadius: "8px",
    padding: "16px",
    marginTop: "24px",
    fontSize: "14px",
    color: "#856404",
    textAlign: "left",
  },
  link: {
    color: "#1a1a2e",
    fontWeight: "600",
    textDecoration: "underline",
  },
  backButton: {
    backgroundColor: "#1a1a2e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "12px 24px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "20px",
    transition: "background-color 0.2s",
  },
};
