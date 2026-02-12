// useTimer.js - A custom hook for countdown timer functionality
import { useState, useEffect } from 'react';

// Custom hook to manage a countdown timer
function useTimer(initialTime, onComplete) {
    // State for the current time remaining
    const [time, setTime] = useState(initialTime);
    // State to track if timer is running
    const [isRunning, setIsRunning] = useState(false);

    // Update time when initialTime changes
    useEffect(function () {
        setTime(initialTime);
    }, [initialTime]);

    // Timer logic - runs every second when timer is running
    useEffect(function () {
        // Only run if timer is running and time > 0
        if (isRunning && time > 0) {
            // Set up interval to decrease time every second
            const intervalId = setInterval(function () {
                setTime(function (previousTime) {
                    // Check if time is about to run out
                    if (previousTime <= 1) {
                        setIsRunning(false);
                        // Call the onComplete callback if provided
                        if (onComplete) {
                            onComplete();
                        }
                        return 0;
                    }
                    // Decrease time by 1 second
                    return previousTime - 1;
                });
            }, 1000);

            // Clean up interval when component unmounts or dependencies change
            return function () {
                clearInterval(intervalId);
            };
        }
    }, [isRunning, time, onComplete]);

    // Function to start the timer
    function start() {
        setIsRunning(true);
    }

    // Function to pause the timer
    function pause() {
        setIsRunning(false);
    }

    // Function to reset the timer
    function reset(newTime) {
        setIsRunning(false);
        if (newTime !== undefined) {
            setTime(newTime);
        } else {
            setTime(initialTime);
        }
    }

    // Function to format time as MM:SS
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        // Add leading zero if needed
        let minuteString = minutes.toString();
        if (minutes < 10) {
            minuteString = '0' + minutes;
        }

        let secondString = remainingSeconds.toString();
        if (remainingSeconds < 10) {
            secondString = '0' + remainingSeconds;
        }

        return minuteString + ':' + secondString;
    }

    // Calculate percentage of time remaining
    let percentage = 0;
    if (initialTime > 0) {
        percentage = (time / initialTime) * 100;
    }

    // Return the timer state and functions
    return {
        time: time,
        formattedTime: formatTime(time),
        isRunning: isRunning,
        percentage: percentage,
        start: start,
        pause: pause,
        reset: reset
    };
}

export default useTimer;
