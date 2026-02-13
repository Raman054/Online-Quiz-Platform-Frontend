import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserPlus, Check } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import axios from 'axios';

function Signup() {
    const navigate = useNavigate();

    // Form state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Error states
    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [apiError, setApiError] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);

    /* ---------------- VALIDATION ---------------- */

    function validateForm() {
        let valid = true;
        setNameError('');
        setEmailError('');
        setPasswordError('');
        setConfirmPasswordError('');
        setApiError('');

        if (!name.trim()) {
            setNameError('Name is required');
            valid = false;
        }

        if (!email || !email.includes('@')) {
            setEmailError('Valid email required');
            valid = false;
        }

        if (password.length < 8) {
            setPasswordError('Minimum 8 characters');
            valid = false;
        }

        if (password !== confirmPassword) {
            setConfirmPasswordError('Passwords do not match');
            valid = false;
        }

        return valid;
    }

    /* ---------------- SUBMIT ---------------- */

    async function handleSubmit(e) {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);

        try {
            await axios.post('http://localhost:8080/api/users/register', {
                username: name,
                email: email,
                password: password
            });

            navigate('/dashboard', { replace: true });
        } catch (error) {
            const data = error.response?.data;
            const msg = data?.message || (typeof data === 'string' ? data : 'Something went wrong. Please try again.');
            setApiError(msg);
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    }

    /* ---------------- PASSWORD CHECK ---------------- */

    function hasMinLength(p) {
        return p.length >= 8;
    }

    function hasUppercase(p) {
        return /[A-Z]/.test(p);
    }

    function hasLowercase(p) {
        return /[a-z]/.test(p);
    }

    function hasNumber(p) {
        return /\d/.test(p);
    }

    function getPasswordStrength() {
        let score = 0;
        if (hasMinLength(password)) score++;
        if (hasUppercase(password)) score++;
        if (hasLowercase(password)) score++;
        if (hasNumber(password)) score++;

        const map = [
            { label: '', color: '', width: '0%' },
            { label: 'Weak', color: 'bg-danger-500', width: '25%' },
            { label: 'Fair', color: 'bg-amber-500', width: '50%' },
            { label: 'Good', color: 'bg-primary-500', width: '75%' },
            { label: 'Strong', color: 'bg-success-500', width: '100%' }
        ];

        return map[score];
    }

    const strength = getPasswordStrength();

    /* ---------------- UI ---------------- */

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 flex items-center justify-center p-4">
            <div className="relative w-full max-w-md">
                <Card className="p-8">
                    <h1 className="text-2xl font-bold text-center mb-6">Create Account</h1>

                    {apiError && (
                        <div className="mb-4 text-danger-500 text-sm text-center">
                            {apiError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            error={nameError}
                            leftIcon={<User />}
                        />

                        <Input
                            label="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            error={emailError}
                            leftIcon={<Mail />}
                        />

                        <Input
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            error={passwordError}
                            leftIcon={<Lock />}
                        />

                        <div className="h-1 bg-slate-300 rounded">
                            <div
                                className={`h-full ${strength.color}`}
                                style={{ width: strength.width }}
                            />
                        </div>

                        <Input
                            label="Confirm Password"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            error={confirmPasswordError}
                            leftIcon={<Lock />}
                            hidePasswordToggle
                        />

                        <Button
                            type="submit"
                            fullWidth
                            isLoading={isSubmitting}
                            leftIcon={<UserPlus />}
                        >
                            Create Account
                        </Button>
                    </form>

                    <p className="text-center mt-4">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary-500">
                            Login
                        </Link>
                    </p>
                </Card>
            </div>
        </div>
    );
}

export default Signup;
