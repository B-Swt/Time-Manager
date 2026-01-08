import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchDataToStores, updateTeam, deleteTeam } from "../../api/requests";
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
  const employees = useSelector((state: RootState) => state.loadedData.detail.employees);
  const managers = useSelector((state: RootState) => state.loadedData.detail.managers);
  const currentUser = useSelector((state: RootState) => state.userData.user);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<TeamType | null>(null);

  useEffect(() => {
    fetchDataToStores();
  }, []);

  useEffect(() => {
    console.log("Fetched teams", teams);
  }, [teams]);

  const users = (currentUser && currentUser.role === "admin")
    ? [...employees, ...managers]
    : employees;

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

  if (currentUser.role !== "manager" && currentUser.role !== "admin") {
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

  const handleDefineManagedTeams = () => {
    let managedTeams = [] as TeamType[]; 

    if (currentUser?.role === "admin") {
      managedTeams = teams;
    } else if (currentUser?.role === "manager") {
      managedTeams = teams.filter((team: TeamType) =>
        (team.managerId) === currentUser?._id
      );
    }

    return managedTeams;
  }

  const filteredTeams = handleDefineManagedTeams().filter((team: TeamType) =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTeamMembers = (team: TeamType): User[] => {
    if (!team.members || team.members.length === 0) return [];
    return users.filter((user: User) => team.members.includes(user._id));
  };

  const getManager = (managerId: string): User | undefined => {
    return users.find((user: User) => user._id === managerId);
  };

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

        <div className="teams-grid">
          {filteredTeams.map((team: TeamType) => {
            const manager = getManager(team.manager || team.managerId || "");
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

        {filteredTeams.length === 0 && handleDefineManagedTeams().length > 0 && (
          <div className="teams-empty-state">
            <p>No teams found matching "{searchQuery}"</p>
          </div>
        )}

        {handleDefineManagedTeams().length === 0 && (
          <div className="teams-empty-state">
            <p>You don't have any teams yet. Create your first team!</p>
          </div>
        )}

        {showCreateModal && (
          <CreateTeamModal
            users={users}
            currentUser={currentUser as User}
            onClose={() => setShowCreateModal(false)}
          />
        )}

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
