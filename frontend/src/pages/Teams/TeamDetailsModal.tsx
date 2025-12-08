import { useState, type CSSProperties } from "react";
import type { Teams, User } from "../../types/types";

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
  const [selectedMembers, setSelectedMembers] = useState<string[]>(
    currentMembers.map(member => member._id)
  );
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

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

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>Team Details</h2>
          <button style={styles.closeButton} onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Team Name</label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter team name..."
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter team description..."
              style={styles.textarea}
              rows={3}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Team Members ({selectedMembers.length})</label>
            <div style={styles.membersList}>
              {users.length === 0 ? (
                <p style={styles.noUsers}>No users available</p>
              ) : (
                users.map((user) => {
                  const isSelected = selectedMembers.includes(user._id);
                  return (
                    <div 
                      key={user._id} 
                      style={{
                        ...styles.memberItem,
                        backgroundColor: isSelected ? "#f0f0ff" : "transparent"
                      }}
                    >
                      <label style={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleMemberToggle(user._id)}
                          style={styles.checkbox}
                        />
                        <span style={styles.memberName}>
                          {user.firstName} {user.lastName}
                        </span>
                        <span style={styles.memberRole}>({user.role})</span>
                      </label>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div style={styles.buttonGroup}>
            <button 
              type="button" 
              style={styles.deleteButton} 
              onClick={() => setShowDeleteConfirm(true)}
            >
              Delete Team
            </button>
            <div style={styles.rightButtons}>
              <button type="button" style={styles.cancelButton} onClick={onClose}>
                Cancel
              </button>
              <button type="submit" style={styles.submitButton}>
                Save Changes
              </button>
            </div>
          </div>
        </form>

        {/* Delete Confirmation */}
        {showDeleteConfirm && (
          <div style={styles.confirmOverlay} onClick={() => setShowDeleteConfirm(false)}>
            <div style={styles.confirmBox} onClick={(e) => e.stopPropagation()}>
              <h3 style={styles.confirmTitle}>Delete Team?</h3>
              <p style={styles.confirmText}>
                Are you sure you want to delete "{team.name}"? This action cannot be undone.
              </p>
              <div style={styles.confirmButtons}>
                <button 
                  style={styles.confirmCancel} 
                  onClick={() => setShowDeleteConfirm(false)}
                >
                  Cancel
                </button>
                <button 
                  style={styles.confirmDelete} 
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

const styles: { [key: string]: CSSProperties } = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    width: "90%",
    maxWidth: "600px",
    maxHeight: "85vh",
    overflow: "auto",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    borderBottom: "1px solid #f0f0f0",
    paddingBottom: "12px",
  },
  modalTitle: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#1a1a2e",
    margin: 0,
  },
  closeButton: {
    background: "none",
    border: "none",
    fontSize: "28px",
    color: "#999",
    cursor: "pointer",
    padding: 0,
    width: "30px",
    height: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
  },
  input: {
    padding: "10px 12px",
    fontSize: "14px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    outline: "none",
  },
  textarea: {
    padding: "10px 12px",
    fontSize: "14px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    outline: "none",
    fontFamily: "inherit",
    resize: "vertical",
  },
  membersList: {
    border: "1px solid #ddd",
    borderRadius: "6px",
    padding: "12px",
    maxHeight: "300px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  memberItem: {
    padding: "10px",
    borderRadius: "6px",
    transition: "background-color 0.2s",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    fontSize: "14px",
  },
  checkbox: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
  },
  memberName: {
    fontWeight: "500",
    color: "#333",
  },
  memberRole: {
    fontSize: "12px",
    color: "#999",
    marginLeft: "auto",
  },
  noUsers: {
    textAlign: "center",
    color: "#999",
    fontSize: "14px",
    padding: "20px",
  },
  infoBox: {
    backgroundColor: "#f8f8f8",
    borderRadius: "6px",
    padding: "12px",
    fontSize: "13px",
    color: "#666",
  },
  infoText: {
    margin: "4px 0",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "10px",
  },
  rightButtons: {
    display: "flex",
    gap: "12px",
  },
  deleteButton: {
    padding: "10px 20px",
    fontSize: "14px",
    border: "1px solid #ff4444",
    borderRadius: "6px",
    backgroundColor: "white",
    color: "#ff4444",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  cancelButton: {
    padding: "10px 20px",
    fontSize: "14px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    backgroundColor: "white",
    color: "#666",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  submitButton: {
    padding: "10px 20px",
    fontSize: "14px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#1a1a2e",
    color: "white",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  // Delete confirmation styles
  confirmOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  },
  confirmBox: {
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "24px",
    maxWidth: "400px",
    width: "90%",
  },
  confirmTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#ff4444",
    margin: "0 0 12px 0",
  },
  confirmText: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "20px",
  },
  confirmButtons: {
    display: "flex",
    gap: "12px",
    justifyContent: "flex-end",
  },
  confirmCancel: {
    padding: "8px 16px",
    fontSize: "14px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    backgroundColor: "white",
    color: "#666",
    cursor: "pointer",
  },
  confirmDelete: {
    padding: "8px 16px",
    fontSize: "14px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#ff4444",
    color: "white",
    cursor: "pointer",
  },
};
