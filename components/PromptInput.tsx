
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  disabled: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, disabled }) => (
  <div>
    <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
      Your Vision
    </label>
    <textarea
      id="prompt"
      rows={15}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed"
      placeholder="Describe the art you want to create..."
    />
  </div>
);

export default PromptInput;
