import { motion } from 'framer-motion';
import {
    AlertCircle,
    ArrowLeft,
    Eye,
    EyeOff,
    Loader2,
    Lock,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { AnimatedBackground, PageTransition } from '../components/MotionPrimitives';
import {
    adminLogin,
    getAdminToken,
    saveAdminSession,
} from '../services/adminService';

export default function AdminLoginPage() {
    const navigate = useNavigate();
    const existingToken = getAdminToken();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (existingToken) {
        return <Navigate to="/admin/dashboard" replace />;
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (isLoading) return;

        if (!email.trim() || !password) {
            setError('Please enter both your admin email and password.');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const res = await adminLogin(email, password);
            saveAdminSession(res.access_token, res.admin_email);
            navigate('/admin/dashboard', { replace: true });
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Invalid admin credentials.',
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <PageTransition>
            <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12">
                <AnimatedBackground />

                <div className="w-full max-w-md">
                    <div className="mb-8 flex items-center justify-between">
                        <BrandLogo />
                        <Link
                            to="/"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-cyan-300"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Public Site
                        </Link>
                    </div>

                    <div className="glass-card gradient-border-glow rounded-3xl p-7 sm:p-9">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#22D3EE]">
                                <Lock className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                                    Restricted Portal
                                </p>
                                <h1 className="font-display text-2xl font-bold text-white">
                                    Admin Sign In
                                </h1>
                            </div>
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-slate-400">
                            Sign in with your authorized KraveNet Supabase administrator
                            account. Public registration is disabled.
                        </p>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                role="alert"
                                className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200"
                            >
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                                <span>{error}</span>
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                            <div>
                                <label
                                    htmlFor="adminEmail"
                                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                                >
                                    Admin Email
                                </label>
                                <input
                                    id="adminEmail"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@kravenet.com"
                                    className="w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-950/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="adminPassword"
                                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="adminPassword"
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        autoComplete="current-password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter admin password"
                                        className="w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-950/85 px-4 py-3 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <motion.button
                                whileHover={isLoading ? undefined : { scale: 1.01 }}
                                whileTap={isLoading ? undefined : { scale: 0.99 }}
                                type="submit"
                                disabled={isLoading}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#2563EB]/25 transition hover:brightness-110 disabled:opacity-60"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Authenticating...
                                    </>
                                ) : (
                                    <>
                                        <ShieldCheck className="h-4 w-4" />
                                        Sign In to Dashboard
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}