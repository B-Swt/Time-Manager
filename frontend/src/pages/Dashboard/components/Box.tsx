import React from 'react';

interface BoxProps {
    title: string;
    content: string;
}

const Box: React.FC<BoxProps> = ({ title, content }) => {
    return (
        <div style={styles.box}>
            <h4 style={styles.boxTitle}>{title}</h4>
            <div style={styles.separator}></div>
            <p style={styles.content}>{content}</p>
        </div>
    );
}

const styles = {
box: {
    backgroundColor: "#f5f5f5",
    padding: "20px",
    borderRadius: "12px",
    flex: 1,
  },
  boxTitle: {
    margin: 0,
    fontSize: "16px",
    color: "#333",
    fontWeight: "500",
  },
  separator: {
    height: "1px",
    backgroundColor: "#ccc",
    margin: "10px 0",
  },
  content: {
    fontSize: "24px",
    fontWeight: "300",
    color: "#343434ff",
  },
};

export default Box;