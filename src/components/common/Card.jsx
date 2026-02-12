// Card.jsx - Reusable card component

// Main Card component
function Card(props) {
    // Get props with defaults
    const children = props.children;
    const variant = props.variant || 'default';
    const padding = props.padding || 'md';
    const hover = props.hover || false;
    const className = props.className || '';
    const onClick = props.onClick;

    // Variant styles
    let variantClass = 'card';
    if (variant === 'glass') {
        variantClass = 'card-glass';
    } else if (variant === 'gradient') {
        variantClass = 'gradient-bg text-white';
    } else if (variant === 'outline') {
        variantClass = 'bg-transparent border-2 border-slate-200 dark:border-slate-700 rounded-2xl';
    }

    // Padding styles
    let paddingClass = 'p-6';
    if (padding === 'none') {
        paddingClass = '';
    } else if (padding === 'sm') {
        paddingClass = 'p-4';
    } else if (padding === 'lg') {
        paddingClass = 'p-8';
    }

    // Hover styles
    let hoverClass = '';
    if (hover) {
        hoverClass = 'cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300';
    }

    // Combine all classes
    const cardClass = variantClass + ' ' + paddingClass + ' ' + hoverClass + ' ' + className;

    return (
        <div className={cardClass} onClick={onClick}>
            {children}
        </div>
    );
}

// Card Header component
function CardHeader(props) {
    const children = props.children;
    const className = props.className || '';

    return (
        <div className={'mb-4 ' + className}>
            {children}
        </div>
    );
}

// Card Title component
function CardTitle(props) {
    const children = props.children;
    const className = props.className || '';

    return (
        <h3 className={'text-xl font-bold text-slate-900 dark:text-white ' + className}>
            {children}
        </h3>
    );
}

// Card Description component
function CardDescription(props) {
    const children = props.children;
    const className = props.className || '';

    return (
        <p className={'text-slate-600 dark:text-slate-400 mt-1 ' + className}>
            {children}
        </p>
    );
}

// Card Content component
function CardContent(props) {
    const children = props.children;
    const className = props.className || '';

    return (
        <div className={className}>
            {children}
        </div>
    );
}

// Card Footer component
function CardFooter(props) {
    const children = props.children;
    const className = props.className || '';

    return (
        <div className={'mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 ' + className}>
            {children}
        </div>
    );
}

// Export all components
export default Card;
export { CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
