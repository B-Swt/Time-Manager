import React from 'react';

interface SelectOption {
    id: string | number;
    label: string;
    value: string | number;
}

interface SelectProps {
    options: SelectOption[];
    placeholder?: string;
    onChange: (value: string) => void;
    value?: string;
    disabled?: boolean;
    className?: string;
    label?: string
    type?: string;
}

export const Select: React.FC<SelectProps> = ({
    options,
    placeholder = "Select an option",
    onChange,
    value = "",
    disabled = false,
    className = "",
    label,
    type
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onChange(e.target.value);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '10px' }}>
            {label && <label style={{ fontSize: '14px', fontWeight: '500', color: '#000000' }}>{label}</label>}
        <select
            className={`user-select ${className}`}
            onChange={handleChange}
            value={value}
            disabled={disabled}
            style={{
            ...style,
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.6 : 1
            }}
        >
            <option
            value=""
            disabled
            style={{ color: '#9ca3af' }}
            >
            {placeholder}
            </option>
            {options && options.map((option) => (
            <option
                key={option.id}
                value={option.value}
                style={{ color: '#000000' }}
            >
                {option.label}
            </option>
            ))}
        </select>
        </div>
    );
};

const style = {
    backgroundColor: '#fff',
    padding: '16px',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    width: '100%',
    fontSize: '14px',
    color: '#000000',
    fontWeight: '400',
    Height: '40px',
    appearance: 'none' as 'none',
    WebkitAppearance: 'none' as 'none',
    MozAppearance: 'none' as 'none',
    }

export default Select;