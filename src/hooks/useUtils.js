// useUtils.js - Collection of utility hooks
import { useState, useEffect } from 'react';

// Hook to store and retrieve values from localStorage
function useLocalStorage(key, initialValue) {
    // Initialize state from localStorage or use initial value
    const [storedValue, setStoredValue] = useState(function () {
        try {
            const item = window.localStorage.getItem(key);
            if (item) {
                return JSON.parse(item);
            } else {
                return initialValue;
            }
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return initialValue;
        }
    });

    // Function to update the stored value
    function setValue(value) {
        try {
            // Check if value is a function
            let valueToStore = value;
            if (typeof value === 'function') {
                valueToStore = value(storedValue);
            }

            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error('Error writing to localStorage:', error);
        }
    }

    return [storedValue, setValue];
}

// Hook to debounce a value (delay updates)
function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(function () {
        // Set up a timeout to update the debounced value
        const timeoutId = setTimeout(function () {
            setDebouncedValue(value);
        }, delay);

        // Clean up the timeout if value changes before delay is over
        return function () {
            clearTimeout(timeoutId);
        };
    }, [value, delay]);

    return debouncedValue;
}

// Hook to check if a media query matches
function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);

    useEffect(function () {
        // Create media query
        const media = window.matchMedia(query);

        // Update matches if it's different
        if (media.matches !== matches) {
            setMatches(media.matches);
        }

        // Function to handle changes
        function handleChange() {
            setMatches(media.matches);
        }

        // Listen for changes
        media.addEventListener('change', handleChange);

        // Clean up listener
        return function () {
            media.removeEventListener('change', handleChange);
        };
    }, [matches, query]);

    return matches;
}

// Hook to detect clicks outside an element
function useOnClickOutside(ref, handler) {
    useEffect(function () {
        // Function to handle clicks
        function handleClick(event) {
            // Check if ref exists and click is outside
            if (!ref.current) {
                return;
            }
            if (ref.current.contains(event.target)) {
                return;
            }
            // Click was outside, call handler
            handler(event);
        }

        // Add event listeners
        document.addEventListener('mousedown', handleClick);
        document.addEventListener('touchstart', handleClick);

        // Clean up event listeners
        return function () {
            document.removeEventListener('mousedown', handleClick);
            document.removeEventListener('touchstart', handleClick);
        };
    }, [ref, handler]);
}

// Export all hooks
export { useLocalStorage, useDebounce, useMediaQuery, useOnClickOutside };
