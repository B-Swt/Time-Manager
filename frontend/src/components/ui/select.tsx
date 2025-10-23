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
 type?: string
}

export const Select: React.FC<SelectProps> = ({
 options,
 placeholder = "Sélectionner une option",
 onChange,
 value = "",
 disabled = false,
 className = "",
 type
}) => {
 const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  onChange(e.target.value);
 };

 return (
  <select
   className={`user-select ${className}`}
   onChange={handleChange}
   value={value}
   disabled={disabled}
   style={{
    backgroundColor: '#fff',
    padding: '16px',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    width: '100%',
    fontSize: '14px',
    color: '#000000',
    fontFamily: 'inherit',
    fontWeight: '400',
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
     {type === "teams" && option.label + " Managed by : J Manager"}
     {type === "manager" && option.label}
    </option>
   ))}
  </select>
 );
};

export default Select;