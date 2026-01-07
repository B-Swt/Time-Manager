import React from 'react';
import type { Clock } from '../../../types/types';

interface MiddleBoxProps {
    clocks?: Clock[];
}

const MiddleBox: React.FC<MiddleBoxProps> = ({ clocks = [] }) => {
    return (
        <div className="middle-box">
            <h1 className="middle-box-title">Recent Activities</h1>
            <div className="middle-box-content">
                {clocks.length > 0 ? (
                    clocks.map((clock, index) => (
                        <div key={index}>
                            {clock.arrival_time && (
                                <h1 className="activity-arrive">
                                    {clock.userFirstName} {clock.userLastName} arrived {new Date(clock.arrival_time).toLocaleTimeString()}
                                </h1>
                            )}
                            {clock.departure_time && (
                                <h1 className="activity-depart">
                                    {clock.userFirstName} {clock.userLastName} pointed {new Date(clock.departure_time).toLocaleTimeString()}
                                </h1>
                            )}
                        </div>
                    ))
                ) : (
                    <p style={{ color: '#666', fontSize: '14px' }}>No recent activities</p>
                )}
            </div>
        </div>
    );
};

export default MiddleBox;