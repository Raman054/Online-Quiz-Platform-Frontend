// Input.jsx - Reusable input component
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// Input component
function Input(props) {
    // Get props with defaults
    const label = props.label;
    const error = props.error;
    const helperText = props.helperText;
    const leftIcon = props.leftIcon;
    const rightIcon = props.rightIcon;
    const type = props.type || 'text';
    const className = props.className || '';
    const containerClassName = props.containerClassName || '';
    const required = props.required || false;
    const placeholder = props.placeholder || '';
    const name = props.name || '';
    const value = props.value;
    const onChange = props.onChange;
    const hidePasswordToggle = props.hidePasswordToggle || false;

    // State for showing/hiding password
    const [showPassword, setShowPassword] = useState(false);

    // Check if this is a password input (and should show toggle)
    const isPasswordInput = type === 'password' && !hidePasswordToggle;

    // Determine the actual input type
    let inputType = type;
    if (isPasswordInput) {
        if (showPassword) {
            inputType = 'text';
        } else {
            inputType = 'password';
        }
    }

    // Function to toggle password visibility
    function togglePasswordVisibility() {
        setShowPassword(!showPassword);
    }

    // Build input class
    let inputClass = 'input';
    if (leftIcon) {
        inputClass = inputClass + ' pl-10';
    }
    if (rightIcon || isPasswordInput) {
        inputClass = inputClass + ' pr-10';
    }
    if (error) {
        inputClass = inputClass + ' input-error';
    }
    inputClass = inputClass + ' ' + className;

    // Build message class
    let messageClass = 'text-sm';
    if (error) {
        messageClass = messageClass + ' text-danger-500';
    } else {
        messageClass = messageClass + ' text-slate-500 dark:text-slate-400';
    }

    return (
        <div className={'space-y-1.5 ' + containerClassName}>
            {/* Label */}
            {label && (
                <label className="label">
                    {label}
                    {required && <span className="text-danger-500 ml-1">*</span>}
                </label>
            )}

            {/* Input wrapper */}
            <div className="relative">
                {/* Left icon */}
                {leftIcon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {leftIcon}
                    </div>
                )}

                {/* Input field */}
                <input
                    type={inputType}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className={inputClass}
                />

                {/* Password toggle button */}
                {isPasswordInput && (
                    <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                    >
                        {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                        ) : (
                            <Eye className="w-5 h-5" />
                        )}
                    </button>
                )}

                {/* Right icon (for non-password inputs) */}
                {rightIcon && !isPasswordInput && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {rightIcon}
                    </div>
                )}
            </div>

            {/* Error or helper text */}
            {(error || helperText) && (
                <p className={messageClass}>
                    {error || helperText}
                </p>
            )}
        </div>
    );
}

export default Input;
