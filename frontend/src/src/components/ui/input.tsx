import React from 'react';

interface InputBasicProps {
 text: string;
 value: string | number;
 setValue: React.Dispatch<React.SetStateAction<string | number>>;
 placeholder?: string;
 xl?: boolean;
}

export const InputBasic = ({ text, value, setValue, placeholder, xl }: InputBasicProps) => {
 return (
  <div>
   <div style={styles.flexColumn}>
    <label style={styles.label}>{text}</label>
    <input
     style={xl ? { ...styles.inputBasic, ...styles.inputBasicXl } : styles.inputBasic}
     type="text"
     value={value}
     onChange={(e) => setValue(e.target.value)}
     placeholder={placeholder}
    />
   </div>
  </div>
 );
}

const styles = {
 flexColumn: {
  display: 'flex',
  flexDirection: 'column' as const,
 },
 inputBasic: {
  backgroundColor: '#fff',
  padding: '12px',
  border: '1px solid #e2e8f0',
  borderRadius: '10px',
  lineHeight: '25px',
  width: '400px',
  boxSizing: 'border-box' as const,
  fontSize: '13px',
 },
 inputBasicXl: {
  width: '864px',
 },
 label: {
  color: '#000',
  textAlign: 'left' as const,
  fontWeight: '500',
  fontSize: '13px',
  fontStyle: 'italic' as const,
  marginBottom: '15px',
 }
}