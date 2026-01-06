import { useState } from "react";
import type { Manager, Teams, User } from "../../types/types";
import { Select } from "../../components/ui/select";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { updateTeam } from "../../api/requests";

interface TeamDetailsModalProps {
  team: Teams;
  users: User[];
  currentMembers: User[];
  onClose: () => void;
  onUpdateTeam: (teamId: string, teamName: string, description: string, selectedMembers: string[]) => void;
  onDeleteTeam: (teamId: string) => void;
}

export const TeamDetailsModal = ({
  team,
  users,
  currentMembers,
  onClose,
  onUpdateTeam,
  onDeleteTeam
}: TeamDetailsModalProps) => {
  const [teamName, setTeamName] = useState(team.name);
  const [description, setDescription] = useState(team.description || "");
  const [selectedMembers, setSelectedMembers] = useState<string[]>(currentMembers.map(member => member._id));
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const managers = useSelector((state: RootState) => state.loadedData.detail.managers);
  const [manager, setManager] = useState("");

  const managersOptions = managers.map((user: Manager) => ({
    id: user._id,
    label: `${user.firstName} ${user.lastName}`,
    value: `${user.firstName} ${user.lastName}`
  }));

  const handleMemberToggle = (userId: string) => {
    setSelectedMembers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamName.trim()) {
      onUpdateTeam(team._id, teamName, description, selectedMembers);
      onClose();
    }
  };

  const handleDelete = () => {
    onDeleteTeam(team._id);
    onClose();
  };

  const handleUpdateTeam = (pl: any) => {
    console.log("Updating team with payload:", pl);
      updateTeam(team._id, pl)
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Team Details</h2>
          <button className="modal-close-button" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label className="form-label">Team Name</label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter team name..."
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter team description..."
              className="form-textarea"
              rows={3}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Team Manager</label>
            <Select type="manager" label="Choose a manager" options={managersOptions} placeholder={manager || "Select a manager"} value={manager} onChange={(value) => setManager(value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Team Members ({selectedMembers.length})</label>
            <div className="members-list">
              {users.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#999', fontSize: '14px', padding: '20px' }}>No users available</p>
              ) : (
                users.map((user) => {
                  const isSelected = selectedMembers.includes(user._id);
                  return (
                    <div
                      key={user._id}
                      style={{
                        padding: '10px',
                        borderRadius: '6px',
                        transition: 'background-color 0.2s',
                        backgroundColor: isSelected ? "#f0f0ff" : "transparent"
                      }}
                    >
                      <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', fontSize: '14px' }}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleMemberToggle(user._id)}
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                        />
                        <span style={{ fontWeight: '500', color: '#333' }}>
                          {user.firstName} {user.lastName}
                        </span>
                        <span style={{ fontSize: '12px', color: '#999', marginLeft: 'auto' }}>({user.role})</span>
                      </label>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="modal-button-group">
            <button
              type="button"
              className="btn-delete"
              onClick={() => setShowDeleteConfirm(true)}
            >
              Delete Team
            </button>
            <div className="modal-right-buttons">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-submit" onClick={() => handleUpdateTeam({ teamName, description, manager, selectedMembers })}>
                Save Changes
              </button>
            </div>
          </div>
        </form>

        {showDeleteConfirm && (
          <div className="confirm-overlay" onClick={() => setShowDeleteConfirm(false)}>
            <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
              <h3 className="confirm-title">Delete Team?</h3>
              <p className="confirm-text">
                Are you sure you want to delete "{team.name}"? This action cannot be undone.
              </p>
              <div className="confirm-buttons">
                <button
                  className="btn-cancel"
                  onClick={() => setShowDeleteConfirm(false)}
                  style={{ padding: '8px 16px' }}
                >
                  Cancel
                </button>
                <button
                  style={{
                    padding: '8px 16px',
                    fontSize: '14px',
                    border: 'none',
                    borderRadius: '6px',
                    backgroundColor: '#ff4444',
                    color: 'white',
                    cursor: 'pointer'
                  }}
                  onClick={handleDelete}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
