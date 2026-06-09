import { useState, useRef, useEffect } from 'react';

type SelectOption = string | { label: string; value: string };

interface AutocompleteSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder: string;
  required?: boolean;
}

const getOptionLabel = (option: SelectOption) =>
  typeof option === 'string' ? option : option.label;

const getOptionValue = (option: SelectOption) =>
  typeof option === 'string' ? option : option.value;

export function AutocompleteSelect({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  required = false,
}: AutocompleteSelectProps) {
  const [inputValue, setInputValue] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState(options);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const filtered = options.filter((option) =>
      getOptionLabel(option).toLowerCase().includes(inputValue.toLowerCase())
    );
    setFilteredOptions(filtered);
  }, [inputValue, options]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
    setIsOpen(true);
  };

  const handleSelectOption = (option: SelectOption) => {
    const label = getOptionLabel(option);
    setInputValue(label);
    onChange(label);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={id} className="block text-sm mb-3 text-blue-100">
        {label}
      </label>
      <input
        type="text"
        id={id}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => setIsOpen(true)}
        className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
        placeholder={placeholder}
        required={required}
        autoComplete="off"
      />

      {isOpen && filteredOptions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 max-h-48 bg-gradient-to-br from-purple-900/95 to-blue-900/95 backdrop-blur-md border border-purple-500/30 rounded-lg shadow-2xl overflow-y-auto z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {filteredOptions.map((option) => {
            const label = getOptionLabel(option);
            const value = getOptionValue(option);
            return (
              <button
                key={value}
                type="button"
                onClick={() => handleSelectOption(option)}
                className="w-full text-left px-4 py-3 text-blue-100 hover:bg-purple-600/40 hover:text-white transition-all duration-200"
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {isOpen && filteredOptions.length === 0 && inputValue && (
        <div className="absolute top-full left-0 right-0 mt-2 px-4 py-3 bg-gradient-to-br from-purple-900/95 to-blue-900/95 backdrop-blur-md border border-purple-500/30 rounded-lg shadow-2xl z-50">
          <p className="text-blue-300/70 text-sm">Nenhum resultado encontrado</p>
        </div>
      )}
    </div>
  );
}
