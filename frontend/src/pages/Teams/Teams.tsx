import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchDataToStores, createTeam, updateTeam, deleteTeam } from "../../api/requests";
import type { RootState } from "../../store/index";
import type { Teams as TeamType, User } from "../../types/types";
import { TeamCard } from "./TeamCard";
import { CreateTeamModal } from "./CreateTeamModal";
import { TeamDetailsModal } from "./TeamDetailsModal";
import { ManagerLayout } from "../../components/Layout/ManagerLayout";
import "./index.css";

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

  if (!currentUser) {
    return (
      <div className="teams-container">
        <div className="teams-empty-state" style={{ backgroundColor: 'white', borderRadius: '12px', padding: '40px', maxWidth: '600px', margin: '60px auto', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#ff6b6b', marginBottom: '20px' }}>Authentication Required</h2>
          <p style={{ fontSize: '16px', color: '#666', marginBottom: '12px', lineHeight: '1.6' }}>
            You need to be logged in to view teams.
          </p>
          <p style={{ fontSize: '16px', color: '#666', marginBottom: '12px', lineHeight: '1.6' }}>
            Please <a href="/signin" style={{ color: '#1a1a2e', fontWeight: '600', textDecoration: 'underline' }}>sign in</a> or{" "}
            <a href="/signup" style={{ color: '#1a1a2e', fontWeight: '600', textDecoration: 'underline' }}>sign up</a> to continue.
          </p>
        </div>
      </div>
    );
  }

  // Check if user is a manager
  if (currentUser.role !== "manager") {
    return (
      <ManagerLayout>
        <div className="teams-container">
          <div className="teams-empty-state" style={{ backgroundColor: 'white', borderRadius: '12px', padding: '40px', maxWidth: '600px', margin: '60px auto', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#ff6b6b', marginBottom: '20px' }}>Access Denied</h2>
            <p style={{ fontSize: '16px', color: '#666', marginBottom: '12px', lineHeight: '1.6' }}>
              You need to be a manager to access this page.
            </p>
            <button 
              onClick={() => navigate("/dashboard/employee")} 
              className="teams-create-button"
              style={{ marginTop: '20px' }}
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
      <div className="teams-container">
        {/* Header with Search and Create Button */}
        <div className="teams-header">
          <input
            type="text"
            placeholder="Search teams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="teams-search-input"
          />
          <button className="teams-create-button" onClick={() => setShowCreateModal(true)}>
            Create team
          </button>
        </div>

        {/* Teams Grid */}
        <div className="teams-grid">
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

        {filteredTeams.length === 0 && managedTeams.length > 0 && (
          <div className="teams-empty-state">
            <p>No teams found matching "{searchQuery}"</p>
          </div>
        )}

        {managedTeams.length === 0 && (
          <div className="teams-empty-state">
            <p>You don't have any teams yet. Create your first team!</p>
          </div>
        )}

        {/* Create Team Modal */}
        {showCreateModal && (
          <CreateTeamModal
            users={users}
            currentUser={currentUser as User}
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
