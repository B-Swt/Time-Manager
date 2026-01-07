import { useEffect } from "react";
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
    <div className="team-card">
      <div className="team-card-header">
        <h3 className="team-name">{team.name}</h3>
        <p className="team-manager-name">
          {!manager ? `Managed by ${team.manager}` : "No manager assigned"}
        </p>
      </div>

      <div className="team-members-container">
        {members.length > 0 ? (
          members.slice(0, 5).map((member) => (
            <div key={member._id} className="team-member-chip">
              <span className="team-member-avatar">
                {member.firstName?.[0]}{member.lastName?.[0]}
              </span>
              <span className="team-member-name">
                {member.firstName} {member.lastName}
              </span>
            </div>
          ))
        ) : (
          <p style={{ fontSize: '13px', color: '#999', margin: 0 }}>No members yet</p>
        )}
        {members.length > 5 && (
          <div className="team-more-members">
            +{members.length - 5} more
          </div>
        )}
      </div>

      <button className="team-view-button" onClick={handleViewDetails}>
        View details
      </button>
    </div>
  );
};
