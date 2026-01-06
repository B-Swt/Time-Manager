import React from 'react';

interface InputBasicProps {
 text: string;
 value: string;
 setValue: React.Dispatch<React.SetStateAction<string>>;
 placeholder?: string;
}

export const InputBasic = ({ text, value, setValue, placeholder }: InputBasicProps) => {
 return (
  <div>
   <div style={styles.flexColumn}>
    <label style={styles.label}>{text}</label>
    <input
     style={{ ...styles.inputBasic} }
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
  marginTop: '10px',
 },
 inputBasic: {
  backgroundColor: '#fff',
  padding: '12px',
  border: '1px solid #e7eaeeff',
  borderRadius: '10px',
  lineHeight: '25px',
  minWidth: '100%',
  fontSize: '13px',
 },
 label: {
  color: '#000',
  textAlign: 'left' as const,
  fontWeight: '500',
  fontSize: '13px',
  fontStyle: 'italic' as const,
  marginBottom: '3px',
 }
}