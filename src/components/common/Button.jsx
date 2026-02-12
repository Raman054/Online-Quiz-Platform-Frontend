// Button.jsx - Reusable button component
import { Loader2 } from 'lucide-react';

// Button component
function Button(props) {
    // Get props with defaults
    const children = props.children;
    const variant = props.variant || 'primary';
    const size = props.size || 'md';
    const isLoading = props.isLoading || false;
    const disabled = props.disabled || false;
    const fullWidth = props.fullWidth || false;
    const leftIcon = props.leftIcon;
    const rightIcon = props.rightIcon;
    const className = props.className || '';
    const type = props.type || 'button';
    const onClick = props.onClick;

    // Variant styles
    let variantClass = 'btn-primary';
    if (variant === 'secondary') {
        variantClass = 'btn-secondary';
    } else if (variant === 'ghost') {
        variantClass = 'btn-ghost';
    } else if (variant === 'danger') {
        variantClass = 'btn-danger';
    } else if (variant === 'success') {
        variantClass = 'btn-success';
    } else if (variant === 'outline') {
        variantClass = 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white focus:ring-primary-500';
    }

    // Size styles
    let sizeClass = 'px-4 py-2.5 text-base';
    if (size === 'sm') {
        sizeClass = 'px-3 py-1.5 text-sm';
    } else if (size === 'lg') {
        sizeClass = 'px-6 py-3 text-lg';
    } else if (size === 'xl') {
        sizeClass = 'px-8 py-4 text-xl';
    }

    // Full width style
    let widthClass = '';
    if (fullWidth) {
        widthClass = 'w-full';
    }

    // Combine all classes
    const buttonClass = 'btn ' + variantClass + ' ' + sizeClass + ' ' + widthClass + ' ' + className;

    // Check if button should be disabled
    const isDisabled = disabled || isLoading;

    return (
        <button
            type={type}
            disabled={isDisabled}
            className={buttonClass}
            onClick={onClick}
        >
            {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
                <>
                    {leftIcon && <span className="mr-0">{leftIcon}</span>}
                    {children}
                    {rightIcon && <span className="ml-0">{rightIcon}</span>}
                </>
            )}
        </button>
    );
}

export default Button;
