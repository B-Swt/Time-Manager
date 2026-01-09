import { Gauge } from '@mui/x-charts';
import React from 'react';

interface BoxProps {
    title: string;
    content: number | string;
    noGauge?: boolean;
    addPercentSign?: boolean;
}

const Box: React.FC<BoxProps> = ({ title, content, noGauge }) => {
    return (
        <div className="stats-box">
            <h4 className="stats-box-title">{title}</h4>
            <div className="stats-box-separator"></div>
            <div className="stats-box-content">
                {noGauge ? (
                    <span className="stats-box-text-content">{content}</span>
                ) : (
                    <Gauge width={100} height={100} value={typeof content === 'number' ? content : 0} />
                )}
            </div>
        </div>
    );
}

export default Box;