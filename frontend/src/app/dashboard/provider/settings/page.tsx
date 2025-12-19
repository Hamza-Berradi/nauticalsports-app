'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import api from '@/lib/api';

export default function ProviderSettingsPage() {
    const [activeTab, setActiveTab] = useState<'profile' | 'instructors' | 'documents'>('profile');
    const [profile, setProfile] = useState<any>(null);
    const [instructors, setInstructors] = useState<any[]>([]);
    const [documents, setDocuments] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    // Form states
    const [newInstructor, setNewInstructor] = useState({ name: '', bio: '', certifications: '' });
    const [newDocUrl, setNewDocUrl] = useState('');
    const [newDocType, setNewDocType] = useState('insurance');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await api.get('/providers/profile');
            setProfile(res.data);
            setInstructors(res.data.instructors || []);
            setDocuments(res.data.documents || []);
        } catch (e: any) {
            console.error(e);
        }
    };

    const handleAddInstructor = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/providers/instructors', {
                ...newInstructor,
                certifications: newInstructor.certifications.split(',').map(s => s.trim())
            });
            setNewInstructor({ name: '', bio: '', certifications: '' });
            fetchData();
        } catch (e: any) { console.error(e); }
        finally { setLoading(false); }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/providers/profile', profile);
            alert('Settings saved!');
        } catch (err: any) {
            console.error(err);
            alert('Failed to save settings');
        } finally {
            setSaving(false);
        }
    };

    const handleUploadDocument = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/providers/documents', {
                type: newDocType,
                url: newDocUrl
            });
            setNewDocUrl('');
            fetchData();
        } catch (e: any) { console.error(e); }
        finally { setLoading(false); }
    };

    return (
        <DashboardLayout role="provider">
            <div className="mb-8">
                <h1 className="text-3xl font-black text-navy-900 dark:text-white mb-2">Settings & Compliance</h1>
                <p className="text-slate-500">Manage your profile, team, and legal documents.</p>
            </div>

            <div className="flex gap-4 mb-8 border-b border-slate-200 dark:border-white/10">
                {['profile', 'instructors', 'documents'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === tab
                            ? 'text-cyan-500 border-b-2 border-cyan-500'
                            : 'text-slate-400 hover:text-slate-300'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'profile' && profile && (
                <div className="bg-white dark:bg-[#0f172a]/80 p-8 rounded-3xl border border-slate-200 dark:border-white/5">
                    <h3 className="text-xl font-bold text-white mb-6">Company Profile</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Company Name</label>
                            <input disabled value={profile.companyName || ''} className="w-full bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-400" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Verification Level</label>
                            <div className="px-4 py-3 bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl text-slate-400 uppercase font-bold text-xs">
                                {profile.verificationLevel}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'instructors' && (
                <div className="space-y-6">
                    <div className="bg-white dark:bg-[#0f172a]/80 p-8 rounded-3xl border border-slate-200 dark:border-white/5">
                        <h3 className="text-xl font-bold text-white mb-6">Add New Instructor</h3>
                        <form onSubmit={handleAddInstructor} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    placeholder="Full Name"
                                    value={newInstructor.name}
                                    onChange={e => setNewInstructor({ ...newInstructor, name: e.target.value })}
                                    className="bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-white"
                                    required
                                />
                                <input
                                    placeholder="Certifications (comma separated)"
                                    value={newInstructor.certifications}
                                    onChange={e => setNewInstructor({ ...newInstructor, certifications: e.target.value })}
                                    className="bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-white"
                                />
                            </div>
                            <textarea
                                placeholder="Bio"
                                value={newInstructor.bio}
                                onChange={e => setNewInstructor({ ...newInstructor, bio: e.target.value })}
                                className="w-full bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-white h-24"
                            />
                            <button disabled={loading} className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-3 px-6 rounded-xl transition-colors">
                                {loading ? 'Adding...' : 'Add Instructor'}
                            </button>
                        </form>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {instructors.map((inst: any) => (
                            <div key={inst.id} className="bg-white dark:bg-[#0f172a]/80 p-6 rounded-2xl border border-slate-200 dark:border-white/5 flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-xl font-bold text-white">
                                    {inst.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">{inst.name}</h4>
                                    <p className="text-xs text-slate-400 mb-2">{inst.certifications.join(', ')}</p>
                                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md ${inst.isVerified ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'}`}>
                                        {inst.isVerified ? 'Verified' : 'Pending Verification'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'documents' && (
                <div className="space-y-6">
                    <div className="bg-white dark:bg-[#0f172a]/80 p-8 rounded-3xl border border-slate-200 dark:border-white/5">
                        <h3 className="text-xl font-bold text-white mb-6">Upload Document</h3>
                        <form onSubmit={handleUploadDocument} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <select
                                    value={newDocType}
                                    onChange={e => setNewDocType(e.target.value)}
                                    className="bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-white"
                                >
                                    <option value="insurance">Insurance Policy</option>
                                    <option value="business_license">Business License</option>
                                    <option value="certification">Certification</option>
                                    <option value="identity">Identity Proof</option>
                                </select>
                                <input
                                    placeholder="Document URL (e.g. S3 link)"
                                    value={newDocUrl}
                                    onChange={e => setNewDocUrl(e.target.value)}
                                    className="bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-white"
                                    required
                                />
                            </div>
                            <button disabled={loading} className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-3 px-6 rounded-xl transition-colors">
                                {loading ? 'Uploading...' : 'Upload Document'}
                            </button>
                        </form>
                    </div>

                    <div className="space-y-2">
                        {documents.map((doc: any) => (
                            <div key={doc.id} className="bg-white dark:bg-[#0f172a]/80 p-4 rounded-xl border border-slate-200 dark:border-white/5 flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="text-2xl">📄</div>
                                    <div>
                                        <h4 className="font-bold text-white capitalize">{doc.type.replace('_', ' ')}</h4>
                                        <a href={doc.url} target="_blank" className="text-xs text-cyan-500 hover:underline">View Document</a>
                                    </div>
                                </div>
                                <span className={`text-[10px] uppercase font-bold px-3 py-1 rounded-full ${doc.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                                    doc.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                                        'bg-orange-500/20 text-orange-400'
                                    }`}>
                                    {doc.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}

