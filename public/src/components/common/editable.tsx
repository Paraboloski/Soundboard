import React, { useState, useEffect, useRef } from 'react';

interface EditableProps {
  value: string;
  onSave: (val: string) => void;
  className?: string;
}

export const Editable: React.FC<EditableProps> = ({ value, onSave, className = '' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentVal, setCurrentVal] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setCurrentVal(value); }, [value]);
  useEffect(() => { if (isEditing) inputRef.current?.focus(); }, [isEditing]);

  const handleSave = () => {
    setIsEditing(false);
    if (currentVal.trim() !== '' && currentVal !== value) onSave(currentVal);
    else setCurrentVal(value); // reset
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        value={currentVal}
        onChange={(e) => setCurrentVal(e.target.value)}
        onBlur={handleSave}
        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        className={`bg-slate-900 text-white px-2 py-1 rounded outline-none border border-blue-500 w-full text-center ${className}`}
      />
    );
  }

  return (
    <div 
      onClick={() => setIsEditing(true)} 
      className={`cursor-pointer hover:bg-slate-700 px-2 py-1 rounded truncate w-full text-center font-bold text-slate-200 ${className}`}
      title="Click to edit"
    >
      {value}
    </div>
  );
};