import type { ChangeEvent, FocusEvent } from 'react';

interface SelectFieldProps {
    label: string;
    id: string;
    name: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
    onBlur?: (e: FocusEvent<HTMLSelectElement>) => void;
    options: string[];
    error?: string;
    emptyLabel?: string;
}

const SelectField = ({
    label,
    id,
    name,
    value,
    onChange,
    onBlur,
    options,
    error,
    emptyLabel = 'No options available',
}: SelectFieldProps) => {
    const noOptions = options.length === 0;
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}:</label>
            <select
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                required
                disabled={noOptions}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? `${id}-error` : undefined}
            >
                {noOptions ? (
                    <option value="">{emptyLabel}</option>
                ) : (
                    options.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))
                )}
            </select>
            {error && (
                <p id={`${id}-error`} className="error-message" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

export default SelectField;
