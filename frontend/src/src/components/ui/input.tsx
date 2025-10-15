import React from 'react';
import "../../../ui.css";

interface InputBasicProps {
 text: string;
 value: any;
 setValue: React.Dispatch<React.SetStateAction<any>>;
 placeholder?: string;
 xl?: boolean;
}

export const InputBasic: React.FC<InputBasicProps> = ({ text, value, setValue, placeholder, xl }) => {
 return (
  <div>
   <div className='flex-column'>
    <label className='label'>{text}</label>
    <input
     className={xl ? 'input-basic input-basic-xl' : 'input-basic'}
     type="text"
     value={value}
     onChange={(e) => setValue(e.target.value)}
     placeholder={placeholder}
    />
   </div>
  </div>
 );
}