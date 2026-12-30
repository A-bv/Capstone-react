import type { ChangeEvent, FocusEvent } from 'react';

interface InputFieldProps {
    label: string;
    id: string;
    name: string;
    type: string;
    value: string | number;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
    required?: boolean;
    min?: string | number;
    max?: string | number;
    autoComplete?: string;
    hint?: string;
    error?: string;
}

const InputField = ({
    label,
    id,
    name,
    type,
    value,
    onChange,
    onBlur,
    required,
    min,
    max,
    autoComplete,
    hint,
    error,
}: InputFieldProps) => {
    const describedBy =
        [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') ||
        undefined;
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}:</label>
            {hint && (
                <span id={`${id}-hint`} className="field-hint">
                    {hint}
                </span>
            )}
            <input
                type={type}
                id={id}
                name={name}
                autoComplete={autoComplete}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                required={required}
                min={min}
                max={max}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={describedBy}
            />
            {error && (
                <p id={`${id}-error`} className="error-message" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

export default InputField;
