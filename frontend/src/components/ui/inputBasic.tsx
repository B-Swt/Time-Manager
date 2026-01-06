import React, { useState } from 'react';

interface InputBasicProps {
    text: string;
    value: string;
    setValue: React.Dispatch<React.SetStateAction<string>>;
    placeholder?: string;
    type?: string;
    maxLength?: number;
}

export const InputBasic = ({ text, value, setValue, placeholder, type = "text", maxLength }: InputBasicProps) => {
    const [displayPassword, setDisplayPassword] = useState<boolean>(false);

    return (
        <div>
            <div style={styles.flexColumn}>
                <label style={styles.label}>{text}</label>
                <div style={styles.inputContainer}>
                    <input
                        style={{ ...styles.inputBasic }}
                        type={displayPassword ? "text" : type}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder={placeholder}
                        maxLength={maxLength}
                    />
                    {type === "password" && <p style={styles.displayPasswordText} onClick={() => setDisplayPassword(!displayPassword)}>{displayPassword ? 'hide' : 'show'}</p>}
                </div>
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
    inputContainer: {
        position: 'relative' as const,
        display: 'flex',
        alignItems: 'center',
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
    },
    displayPasswordText: {
        position: 'absolute' as const,
        right: '10px',
        fontSize: '12px',
        marginTop: '15px',
        color: '#1a1a2e',
        fontWeight: '500',
        cursor: 'pointer',
        userSelect: 'none' as const,
    }
}