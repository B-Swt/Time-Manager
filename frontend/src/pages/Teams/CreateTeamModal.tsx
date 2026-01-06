import { useState } from "react";
import type { User } from "../../types/types";

interface CreateTeamModalProps {
  users: User[];
  currentUser: User | null;
  onClose: () => void;
  onCreateTeam: (teamName: string, selectedMembers: string[]) => void;
}

export const CreateTeamModal = ({ users, currentUser, onClose, onCreateTeam }: CreateTeamModalProps) => {
  const [teamName, setTeamName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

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
      onCreateTeam(teamName, selectedMembers);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <h2 className="modal-title">Create New Team</h2>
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
            <label className="form-label">Select Members</label>
            <div className="members-list">
              {users
                .filter(user => user._id !== currentUser?._id)
                .map((user) => (
                  <div key={user._id} style={{ padding: '8px', borderRadius: '4px', transition: 'background-color 0.2s' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px' }}>
                      <input
                        type="checkbox"
                        checked={selectedMembers.includes(user._id)}
                        onChange={() => handleMemberToggle(user._id)}
                        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                      />
                      <span>{user.firstName} {user.lastName}</span>
                      <span style={{ fontSize: '12px', color: '#999', marginLeft: 'auto' }}>({user.role})</span>
                    </label>
                  </div>
                ))}
            </div>
          </div>

          <div className="modal-button-group" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Create Team
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
