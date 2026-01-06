import { useEffect, useState } from "react";
import type { Manager, User } from "../../types/types";
import Select from "../../components/ui/select";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { createTeam } from "../../api/requests";

interface CreateTeamModalProps {
  users: User[];
  currentUser: User | null;
  onClose: () => void;
}

export const CreateTeamModal = ({ users, currentUser, onClose }: CreateTeamModalProps) => {
  const [teamName, setTeamName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const managers = useSelector((state: RootState) => state.loadedData.detail.managers);
  const [manager, setManager] = useState("");
  const [managerId, setManagerId] = useState("");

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
      const pl = {
        name: teamName,
        description: "Team managed by " + manager,
        manager: manager,
        managerId: managerId,
        members: selectedMembers
      };
      createTeam(pl);
      onClose();
    }
  };

  const managersOptions = managers.map((user: Manager) => ({
    id: user._id,
    label: `${user.firstName} ${user.lastName}`,
    value: user._id
  }));

  useEffect(() => {
    setManager(managers.find((m) => m._id === managerId) ? `${managers.find((m) => m._id === managerId)?.firstName} ${managers.find((m) => m._id === managerId)?.lastName}` : "");
  }, [managerId]);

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
            <label className="form-label">Select Manager</label>
            <Select type="manager" label="Choose a manager" options={managersOptions} placeholder={manager || "Select a manager"} value={managerId} onChange={(value) => setManagerId(value)} />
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
