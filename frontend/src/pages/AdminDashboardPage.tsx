import { AnimatePresence, motion } from 'framer-motion';
import {
    AlertCircle,
    CheckCircle2,
    Clock,
    Eye,
    FolderKanban,
    Loader2,
    LogOut,
    Mail,
    MessageCircle,
    Phone,
    RefreshCw,
    Search,
    Sparkles,
    Trash2,
    X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { AnimatedBackground, PageTransition } from '../components/MotionPrimitives';
import { CLIENT_TYPE_OPTIONS, SERVICE_OPTIONS } from '../data/kravenetData';
import {
    clearAdminSession,
    deleteAdminEnquiry,
    ENQUIRY_STATUS_OPTIONS,
    fetchAdminEnquiries,
    getAdminEmail,
    getAdminToken,
    updateEnquiryStatus,
} from '../services/adminService';
import { ApiError } from '../services/apiClient';
import type {
    ClientType,
    EnquiryRecord,
    EnquiryStats,
    EnquiryStatus,
    ServiceOption,
} from '../types';

const STATUS_BADGE_STYLES: Record<EnquiryStatus, string> = {
    New: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
    Contacted: 'border-[#22D3EE]/40 bg-[#3B82F6]/15 text-[#F8FAFC]',
    'In Progress': 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    Completed: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
    Rejected: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
};

const EMPTY_STATS: EnquiryStats = {
    total: 0,
    new: 0,
    contacted: 0,
    in_progress: 0,
    completed: 0,
    rejected: 0,
};

export default function AdminDashboardPage() {
    const navigate = useNavigate();
    const adminEmail = getAdminEmail() ?? 'Admin';

    const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
    const [stats, setStats] = useState<EnquiryStats>(EMPTY_STATS);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filters
    const [search, setSearch] = useState('');
    const [serviceFilter, setServiceFilter] = useState<ServiceOption | ''>('');
    const [clientFilter, setClientFilter] = useState<ClientType | ''>('');
    const [statusFilter, setStatusFilter] = useState<EnquiryStatus | ''>('');

    // Modals & Row Actions
    const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<EnquiryRecord | null>(null);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleLogout = useCallback(() => {
        clearAdminSession();
        navigate('/admin/login', { replace: true });
    }, [navigate]);

    const loadEnquiries = useCallback(async () => {
        const token = getAdminToken();
        if (!token) {
            handleLogout();
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const data = await fetchAdminEnquiries(token, {
                search,
                serviceType: serviceFilter,
                clientType: clientFilter,
                enquiryStatus: statusFilter,
            });
            setStats(data.stats);
            setEnquiries(data.items);
        } catch (err) {
            if (err instanceof ApiError && err.status === 401) {
                handleLogout();
                return;
            }
            setError(
                err instanceof Error ? err.message : 'Failed to load enquiries.',
            );
        } finally {
            setIsLoading(false);
        }
    }, [search, serviceFilter, clientFilter, statusFilter, handleLogout]);

    useEffect(() => {
        const timer = setTimeout(() => {
            void loadEnquiries();
        }, 200);
        return () => clearTimeout(timer);
    }, [loadEnquiries]);

    async function handleStatusChange(enquiryId: string, newStatus: EnquiryStatus) {
        const token = getAdminToken();
        if (!token) {
            handleLogout();
            return;
        }

        setUpdatingId(enquiryId);
        setError(null);

        try {
            await updateEnquiryStatus(token, enquiryId, newStatus);
            await loadEnquiries();
            if (selectedEnquiry?.id === enquiryId) {
                setSelectedEnquiry((prev) =>
                    prev ? { ...prev, enquiry_status: newStatus } : null,
                );
            }
        } catch (err) {
            if (err instanceof ApiError && err.status === 401) {
                handleLogout();
                return;
            }
            setError(
                err instanceof Error ? err.message : 'Failed to update status.',
            );
        } finally {
            setUpdatingId(null);
        }
    }

    async function confirmDelete() {
        if (!deleteTarget) return;
        const token = getAdminToken();
        if (!token) {
            handleLogout();
            return;
        }

        setIsDeleting(true);
        setError(null);

        try {
            await deleteAdminEnquiry(token, deleteTarget.id);
            if (selectedEnquiry?.id === deleteTarget.id) {
                setSelectedEnquiry(null);
            }
            setDeleteTarget(null);
            await loadEnquiries();
        } catch (err) {
            if (err instanceof ApiError && err.status === 401) {
                handleLogout();
                return;
            }
            setError(
                err instanceof Error ? err.message : 'Failed to delete enquiry.',
            );
        } finally {
            setIsDeleting(false);
        }
    }

    function resetFilters() {
        setSearch('');
        setServiceFilter('');
        setClientFilter('');
        setStatusFilter('');
    }

    const statCards = [
        {
            label: 'Total Enquiries',
            value: stats.total,
            icon: FolderKanban,
            accent: 'from-[#2563EB]/20 to-blue-500/20 text-[#22D3EE]',
        },
        {
            label: 'New Enquiries',
            value: stats.new,
            icon: Sparkles,
            accent: 'from-cyan-500/20 to-blue-500/20 text-cyan-300',
        },
        {
            label: 'In Progress',
            value: stats.in_progress,
            icon: Clock,
            accent: 'from-amber-500/20 to-orange-500/20 text-amber-300',
        },
        {
            label: 'Completed',
            value: stats.completed,
            icon: CheckCircle2,
            accent: 'from-emerald-500/20 to-teal-500/20 text-emerald-300',
        },
    ];

    return (
        <PageTransition>
            <div className="relative min-h-screen pb-16">
                <AnimatedBackground />

                {/* Top Admin Bar */}
                <header className="glass-nav sticky top-0 z-40">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-3">
                            <BrandLogo />
                            <span className="rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#F8FAFC]">
                                ADMIN
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="hidden text-xs text-slate-400 sm:inline">
                                Signed in as <strong className="text-slate-200">{adminEmail}</strong>
                            </span>
                            <Link
                                to="/"
                                className="rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-900/70 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-cyan-400/40 hover:text-white"
                            >
                                Public Site
                            </Link>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
                            >
                                <LogOut className="h-3.5 w-3.5" />
                                Logout
                            </button>
                        </div>
                    </div>
                </header>

                <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
                    {/* Header & Refresh */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                                Project Enquiries Dashboard
                            </h1>
                            <p className="mt-1 text-sm text-slate-400">
                                Review incoming client briefs, filter projects, and update workflow statuses.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => void loadEnquiries()}
                            disabled={isLoading}
                            className="inline-flex items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#22D3EE]/50 hover:text-white disabled:opacity-50"
                        >
                            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                            Refresh Data
                        </button>
                    </div>

                    {/* Error Banner */}
                    {error && (
                        <div
                            role="alert"
                            className="mt-6 flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
                        >
                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Statistics Cards */}
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {statCards.map((card) => {
                            const Icon = card.icon;
                            return (
                                <div
                                    key={card.label}
                                    className="glass-card rounded-2xl p-5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            {card.label}
                                        </span>
                                        <div
                                            className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${card.accent}`}
                                        >
                                            <Icon className="h-4 w-4" />
                                        </div>
                                    </div>
                                    <p className="mt-3 font-display text-3xl font-bold text-white">
                                        {card.value}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Search & Filters */}
                    <div className="glass-card mt-8 rounded-2xl p-5">
                        <div className="grid gap-3 md:grid-cols-12">
                            <div className="relative md:col-span-4">
                                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search name, company, email, project..."
                                    className="w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-950/85 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none"
                                />
                            </div>

                            <select
                                value={serviceFilter}
                                onChange={(e) =>
                                    setServiceFilter(e.target.value as ServiceOption | '')
                                }
                                aria-label="Filter by Service"
                                className="rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-950/85 px-3 py-2.5 text-sm text-white focus:border-[#22D3EE] focus:outline-none md:col-span-3"
                            >
                                <option value="">All Services</option>
                                {SERVICE_OPTIONS.map((service) => (
                                    <option key={service} value={service} className="bg-navy-900">
                                        {service}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={clientFilter}
                                onChange={(e) =>
                                    setClientFilter(e.target.value as ClientType | '')
                                }
                                aria-label="Filter by Client Type"
                                className="rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-950/85 px-3 py-2.5 text-sm text-white focus:border-[#22D3EE] focus:outline-none md:col-span-2"
                            >
                                <option value="">All Clients</option>
                                {CLIENT_TYPE_OPTIONS.map((client) => (
                                    <option key={client} value={client} className="bg-navy-900">
                                        {client}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value as EnquiryStatus | '')
                                }
                                aria-label="Filter by Status"
                                className="rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-950/85 px-3 py-2.5 text-sm text-white focus:border-[#22D3EE] focus:outline-none md:col-span-2"
                            >
                                <option value="">All Statuses</option>
                                {ENQUIRY_STATUS_OPTIONS.map((st) => (
                                    <option key={st} value={st} className="bg-navy-900">
                                        {st}
                                    </option>
                                ))}
                            </select>

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="rounded-xl border border-[rgba(148,163,184,0.18)] bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white md:col-span-1"
                            >
                                Clear
                            </button>
                        </div>
                    </div>

                    {/* Enquiries List */}
                    <div className="glass-card mt-6 overflow-hidden rounded-2xl">
                        {isLoading && enquiries.length === 0 ? (
                            <div className="flex flex-col items-center justify-center gap-3 py-16">
                                <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
                                <p className="text-sm text-slate-400">Loading enquiries...</p>
                            </div>
                        ) : enquiries.length === 0 ? (
                            <div className="py-16 text-center">
                                <p className="font-display text-lg font-semibold text-white">
                                    No matching enquiries found
                                </p>
                                <p className="mt-1 text-sm text-slate-400">
                                    Try clearing your search filters or wait for new client submissions.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[820px] text-left text-sm">
                                    <thead className="border-b border-[rgba(148,163,184,0.18)] bg-navy-950/60 text-xs uppercase tracking-wider text-slate-400">
                                        <tr>
                                            <th className="px-5 py-4">Client</th>
                                            <th className="px-5 py-4">Project & Service</th>
                                            <th className="px-5 py-4">Budget</th>
                                            <th className="px-5 py-4">Status</th>
                                            <th className="px-5 py-4">Submitted</th>
                                            <th className="px-5 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {enquiries.map((item) => (
                                            <tr
                                                key={item.id}
                                                className="transition hover:bg-white/[0.03]"
                                            >
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-white">
                                                        {item.full_name}
                                                    </p>
                                                    <p className="text-xs text-slate-400">
                                                        {item.company_name || item.client_type} · {item.email}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <p className="font-medium text-slate-100">
                                                        {item.project_name}
                                                    </p>
                                                    <span className="mt-1 inline-block rounded-md border border-[rgba(148,163,184,0.18)] bg-[#0B1628] px-2 py-0.5 text-[11px] text-[#F8FAFC]">
                                                        {item.service_type}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-xs text-slate-300">
                                                    {item.estimated_budget}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <select
                                                        value={item.enquiry_status}
                                                        disabled={updatingId === item.id}
                                                        aria-label={`Update status for ${item.project_name}`}
                                                        onChange={(e) =>
                                                            void handleStatusChange(
                                                                item.id,
                                                                e.target.value as EnquiryStatus,
                                                            )
                                                        }
                                                        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold focus:outline-none ${STATUS_BADGE_STYLES[item.enquiry_status]}`}
                                                    >
                                                        {ENQUIRY_STATUS_OPTIONS.map((st) => (
                                                            <option key={st} value={st} className="bg-navy-900 text-white">
                                                                {st}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>

                                                <td className="px-5 py-4 text-xs text-slate-400">
                                                    {new Date(item.created_at).toLocaleDateString('en-IN', {
                                                        day: '2-digit',
                                                        month: 'short',
                                                        year: 'numeric',
                                                    })}
                                                </td>

                                                <td className="px-5 py-4 text-right">
                                                    <div className="inline-flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedEnquiry(item)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20"
                                                        >
                                                            <Eye className="h-3.5 w-3.5" />
                                                            View
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => setDeleteTarget(item)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
                                                        >
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                {/* Client & Project Details Modal */}
                <AnimatePresence>
                    {selectedEnquiry && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                        >
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                className="glass-card gradient-border-glow max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
                            >
                                <div className="flex items-start justify-between gap-4 border-b border-[rgba(148,163,184,0.18)] pb-4">
                                    <div>
                                        <span className="font-mono text-xs text-cyan-300">
                                            ID: {selectedEnquiry.id}
                                        </span>
                                        <h2 className="mt-1 font-display text-xl font-bold text-white">
                                            {selectedEnquiry.project_name}
                                        </h2>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedEnquiry(null)}
                                        className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Client Details
                                        </p>
                                        <p className="mt-2 font-semibold text-white">
                                            {selectedEnquiry.full_name}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            {selectedEnquiry.company_name || 'No company'} ·{' '}
                                            {selectedEnquiry.client_type}
                                        </p>
                                        <div className="mt-3 space-y-1.5 text-xs text-slate-300">
                                            <a
                                                href={`mailto:${selectedEnquiry.email}`}
                                                className="flex items-center gap-2 hover:text-cyan-300"
                                            >
                                                <Mail className="h-3.5 w-3.5 text-[#22D3EE]" />
                                                {selectedEnquiry.email}
                                            </a>
                                            <a
                                                href={`tel:${selectedEnquiry.phone_number}`}
                                                className="flex items-center gap-2 hover:text-cyan-300"
                                            >
                                                <Phone className="h-3.5 w-3.5 text-blue-400" />
                                                {selectedEnquiry.phone_number}
                                            </a>
                                            {selectedEnquiry.whatsapp_number && (
                                                <a
                                                    href={`https://wa.me/${selectedEnquiry.whatsapp_number.replace(/\D/g, '')}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 hover:text-emerald-300"
                                                >
                                                    <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                                                    {selectedEnquiry.whatsapp_number}
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Project Summary
                                        </p>
                                        <div className="mt-2 space-y-1.5 text-xs text-slate-300">
                                            <p>
                                                <strong className="text-slate-400">Service:</strong>{' '}
                                                {selectedEnquiry.service_type}
                                            </p>
                                            <p>
                                                <strong className="text-slate-400">Budget:</strong>{' '}
                                                {selectedEnquiry.estimated_budget}
                                            </p>
                                            <p>
                                                <strong className="text-slate-400">Deadline:</strong>{' '}
                                                {selectedEnquiry.expected_deadline || 'Not specified'}
                                            </p>
                                            <p>
                                                <strong className="text-slate-400">Status:</strong>{' '}
                                                {selectedEnquiry.enquiry_status}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-4 space-y-4">
                                    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Project Description
                                        </p>
                                        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-200">
                                            {selectedEnquiry.project_description}
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Project Requirements
                                        </p>
                                        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-200">
                                            {selectedEnquiry.project_requirements}
                                        </p>
                                    </div>

                                    {selectedEnquiry.additional_information && (
                                        <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 p-4">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                                Additional Information
                                            </p>
                                            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-200">
                                                {selectedEnquiry.additional_information}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Delete Confirmation Modal */}
                <AnimatePresence>
                    {deleteTarget && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                        >
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                className="glass-card w-full max-w-md rounded-2xl border border-rose-500/30 p-6"
                            >
                                <h3 className="font-display text-lg font-bold text-white">
                                    Delete Project Enquiry?
                                </h3>
                                <p className="mt-2 text-sm text-slate-300">
                                    Are you sure you want to permanently delete{' '}
                                    <strong>{deleteTarget.project_name}</strong> submitted by{' '}
                                    <strong>{deleteTarget.full_name}</strong>? This cannot be undone.
                                </p>

                                <div className="mt-6 flex justify-end gap-3">
                                    <button
                                        type="button"
                                        disabled={isDeleting}
                                        onClick={() => setDeleteTarget(null)}
                                        className="rounded-xl border border-[rgba(148,163,184,0.18)] px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="button"
                                        disabled={isDeleting}
                                        onClick={() => void confirmDelete()}
                                        className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-60"
                                    >
                                        {isDeleting ? (
                                            <>
                                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                                Deleting...
                                            </>
                                        ) : (
                                            'Delete Permanently'
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </PageTransition>
    );
}