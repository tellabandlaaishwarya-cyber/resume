import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  LogIn, 
  LogOut, 
  Inbox, 
  Clock, 
  Mail, 
  Phone, 
  Trash2, 
  Check, 
  CheckCheck, 
  Download, 
  RefreshCw, 
  Search, 
  FileSpreadsheet, 
  FileJson, 
  Copy, 
  ExternalLink, 
  Sparkles, 
  Database, 
  PlusCircle, 
  AlertCircle,
  X,
  Send,
  CheckCircle2
} from 'lucide-react';
import { ContactResponse } from '../types';
import { 
  getStoredResponses, 
  toggleResponseRead, 
  deleteResponse, 
  clearAllResponses, 
  resetToSampleResponses,
  exportResponsesToCSV, 
  exportResponsesToJSON,
  getGoogleSheetsUrl,
  setGoogleSheetsUrl,
  syncToGoogleSheets,
  isAdminAuthenticated,
  setAdminAuthenticated,
  SAMPLE_APPS_SCRIPT_CODE,
  saveNewResponse
} from '../utils/storage';

interface AdminPortalSectionProps {
  responses: ContactResponse[];
  onResponsesUpdate: (updated: ContactResponse[]) => void;
}

export const AdminPortalSection: React.FC<AdminPortalSectionProps> = ({
  responses,
  onResponsesUpdate
}) => {
  const [isAuth, setIsAuth] = useState<boolean>(isAdminAuthenticated());
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  
  // Dashboard states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [selectedResponse, setSelectedResponse] = useState<ContactResponse | null>(null);
  
  // Google Sheets integration state
  const [sheetsUrl, setSheetsUrlState] = useState(getGoogleSheetsUrl());
  const [sheetsSavedMsg, setSheetsSavedMsg] = useState(false);
  const [isSyncingSheets, setIsSyncingSheets] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<'messages' | 'sheets'>('messages');

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAuthError('');

    // Flexible authentication allowing standard credentials or demo bypass
    const validUsername = username.trim().toLowerCase();
    const validPassword = password.trim();

    if (
      (validUsername === 'admin' && (validPassword === 'aishwarya2026' || validPassword === 'admin123' || validPassword === 'admin')) ||
      (validUsername === 'aishwarya' && (validPassword === 'aishwarya2026' || validPassword === 'admin123' || validPassword === 'admin'))
    ) {
      setIsAuth(true);
      setAdminAuthenticated(true);
      setPassword('');
    } else {
      setAuthError('Invalid credentials. Use username: "admin" and password: "admin123" or "aishwarya2026".');
    }
  };

  const handleQuickDemoLogin = () => {
    setUsername('admin');
    setPassword('admin123');
    setIsAuth(true);
    setAdminAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuth(false);
    setAdminAuthenticated(false);
    setSelectedResponse(null);
  };

  const handleToggleRead = (id: string) => {
    const updated = toggleResponseRead(id);
    onResponsesUpdate(updated);
    if (selectedResponse && selectedResponse.id === id) {
      setSelectedResponse(updated.find(r => r.id === id) || null);
    }
  };

  const handleDelete = (id: string) => {
    const updated = deleteResponse(id);
    onResponsesUpdate(updated);
    if (selectedResponse && selectedResponse.id === id) {
      setSelectedResponse(null);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all stored contact messages from localStorage?')) {
      clearAllResponses();
      onResponsesUpdate([]);
      setSelectedResponse(null);
    }
  };

  const handleResetSample = () => {
    const sample = resetToSampleResponses();
    onResponsesUpdate(sample);
  };

  const handleSaveSheetsUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setGoogleSheetsUrl(sheetsUrl);
    setSheetsSavedMsg(true);
    setTimeout(() => setSheetsSavedMsg(false), 3000);
  };

  const handleSyncAllToSheets = async () => {
    if (!sheetsUrl.trim()) {
      alert('Please enter and save your Google Apps Script Webhook URL first.');
      return;
    }

    setIsSyncingSheets(true);
    let successCount = 0;

    for (const r of responses) {
      const ok = await syncToGoogleSheets(r);
      if (ok) successCount++;
    }

    // Refresh stored state
    const current = getStoredResponses();
    onResponsesUpdate(current);
    setIsSyncingSheets(false);
    alert(`Sync process complete. Triggered requests for ${responses.length} responses.`);
  };

  const handleAddTestResponse = () => {
    const names = ['Ananya Rao', 'Vikram Malhotra', 'Sneha Reddy', 'Aditya Sen'];
    const subjects = ['Interview Call for AI Engineer', 'Frontend Developer Collaboration', 'Mentorship & DSA Inquiry', 'Campus Placement Invite'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
    
    const newResp = saveNewResponse(
      randomName,
      `${randomName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      randomSubject,
      `Hello Aishwarya, this is a live test message generated to demonstrate the real-time localStorage response engine and Google Sheets AppScript dispatching!`,
      '+91 99887 66554'
    );
    onResponsesUpdate(getStoredResponses());
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(SAMPLE_APPS_SCRIPT_CODE);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  // Filtered responses
  const filteredResponses = responses.filter((r) => {
    const matchesSearch = 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (statusFilter === 'unread') return !r.read;
    if (statusFilter === 'read') return r.read;
    return true;
  });

  const unreadTotal = responses.filter(r => !r.read).length;

  return (
    <section id="admin" className="py-16 lg:py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-200 dark:border-indigo-800">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Portal & Data Retrieval</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            User Responses & Storage Center
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-base">
            Secure admin authentication with dynamic response retrieval, timestamps, CSV/JSON export, and Google Sheets Apps Script integration.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* SCENARIO 1: ADMIN LOGIN VIEW (Show when logged out) */}
        {/* ========================================================================= */}
        {!isAuth ? (
          <div id="admin-login-container" className="max-w-md mx-auto animate-in fade-in zoom-in-95 duration-300">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center border border-indigo-200 dark:border-indigo-800 shadow-xs">
                  <Lock className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Admin Portal Login
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Authenticate to inspect submitted contact inquiries and sync with Google Sheets.
                </p>
              </div>

              {/* Error Message */}
              {authError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-4">
                
                {/* Username */}
                <div className="space-y-1.5">
                  <label htmlFor="admin-username-input" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Admin Username
                  </label>
                  <input
                    id="admin-username-input"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="admin"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="admin-password-input" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Password
                    </label>
                    <span className="text-[11px] text-slate-400 font-mono">Demo: admin123</span>
                  </div>
                  <div className="relative">
                    <input
                      id="admin-password-input"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password..."
                      className="w-full px-4 py-2.5 pr-11 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  id="admin-login-submit-btn"
                  type="submit"
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Log In to Admin Panel</span>
                </button>

                {/* Quick 1-Click Demo Login */}
                <button
                  id="admin-demo-quick-login-btn"
                  type="button"
                  onClick={handleQuickDemoLogin}
                  className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center justify-center gap-2 transition-colors border border-slate-200 dark:border-slate-700"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>One-Click Demo Access</span>
                </button>

              </form>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Protected Admin Area • Show/Hide scenario powered by JavaScript & CSS state
                </p>
              </div>

            </div>
          </div>
        ) : (
          /* ========================================================================= */
          /* SCENARIO 2: REPLACED WITH USER RESPONSES SECTION (When Authenticated) */
          /* ========================================================================= */
          <div id="admin-dashboard-container" className="space-y-8 animate-in fade-in duration-300">
            
            {/* Top Toolbar with Stats & Logout */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  <Unlock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span>Admin Workspace</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                      Online
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Logged in as <strong>{username}</strong> • Managing Chrome localStorage & Google Sheets DB
                  </p>
                </div>
              </div>

              {/* Navigation Tabs between Responses and Google Sheets AppScript */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setActiveAdminTab('messages')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                    activeAdminTab === 'messages'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Inbox className="w-4 h-4" />
                  <span>Received Messages ({responses.length})</span>
                  {unreadTotal > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px]">
                      {unreadTotal}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveAdminTab('sheets')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                    activeAdminTab === 'sheets'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Google Sheets AppScript DB</span>
                </button>

                <button
                  id="admin-logout-btn"
                  onClick={handleLogout}
                  className="px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 text-xs sm:text-sm font-semibold flex items-center gap-1.5 border border-rose-200 dark:border-rose-800 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>

            </div>

            {/* Content Tab 1: Messages Dashboard */}
            {activeAdminTab === 'messages' && (
              <div className="space-y-6">
                
                {/* Summary Metrics Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider block">Total Inquiries</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">{responses.length}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-rose-500 font-bold uppercase tracking-wider block">Unread Messages</span>
                    <span className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1 block">{unreadTotal}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-emerald-500 font-bold uppercase tracking-wider block">Google Sheets Sync</span>
                    <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">
                      {responses.filter(r => r.syncedToGoogleSheets).length} / {responses.length}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-indigo-500 font-bold uppercase tracking-wider block">Storage Format</span>
                    <span className="text-base font-bold text-slate-900 dark:text-white mt-1 block">JSON in LocalStorage</span>
                  </div>
                </div>

                {/* Control Actions & Search Bar */}
                <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                  
                  {/* Search Input */}
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search responses by name, email, subject..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setStatusFilter('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        statusFilter === 'all'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      All ({responses.length})
                    </button>
                    <button
                      onClick={() => setStatusFilter('unread')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        statusFilter === 'unread'
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Unread ({unreadTotal})
                    </button>
                    <button
                      onClick={() => setStatusFilter('read')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        statusFilter === 'read'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Read ({responses.length - unreadTotal})
                    </button>
                  </div>

                  {/* Actions: Export CSV/JSON, Add Test, Clear */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => exportResponsesToCSV(responses)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1 border border-slate-200 dark:border-slate-700"
                      title="Export CSV"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
                      <span>CSV</span>
                    </button>

                    <button
                      onClick={() => exportResponsesToJSON(responses)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1 border border-slate-200 dark:border-slate-700"
                      title="Export JSON"
                    >
                      <FileJson className="w-3.5 h-3.5 text-indigo-500" />
                      <span>JSON</span>
                    </button>

                    <button
                      onClick={handleAddTestResponse}
                      className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-xs font-semibold flex items-center gap-1 border border-indigo-200 dark:border-indigo-800"
                      title="Generate Mock Message"
                    >
                      <PlusCircle className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Add Demo</span>
                    </button>

                    <button
                      onClick={handleResetSample}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 text-xs font-medium"
                      title="Reset Sample Data"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={handleClearAll}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-600 text-xs font-medium"
                      title="Clear Storage"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

                {/* Responses List / Cards */}
                {filteredResponses.length === 0 ? (
                  <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                    <Inbox className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">No Responses Found</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                      There are no inquiries matching your query. Submit a message through the contact form or click "Add Demo".
                    </p>
                    <button
                      onClick={handleAddTestResponse}
                      className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-2"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Add Test Response</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {filteredResponses.map((item) => (
                      <div
                        key={item.id}
                        id={`response-item-${item.id}`}
                        className={`p-5 sm:p-6 rounded-2xl border transition-all ${
                          !item.read
                            ? 'bg-white dark:bg-slate-900 border-indigo-300 dark:border-indigo-700/80 shadow-md ring-1 ring-indigo-500/20'
                            : 'bg-white/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-90'
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                          
                          {/* Sender Details */}
                          <div className="space-y-2 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              {!item.read && (
                                <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                                  NEW
                                </span>
                              )}
                              <span className="text-base font-bold text-slate-900 dark:text-white">
                                {item.name}
                              </span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                &lt;{item.email}&gt;
                              </span>
                              {item.phone && (
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                  • {item.phone}
                                </span>
                              )}
                            </div>

                            <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                              Subject: {item.subject}
                            </div>

                            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 line-clamp-2 leading-relaxed">
                              {item.message}
                            </p>

                            {/* Timestamp & Sync Status */}
                            <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 dark:text-slate-500 pt-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-slate-400" />
                                <span>{item.dateString}</span>
                              </span>

                              <span className="flex items-center gap-1">
                                <Database className="w-3.5 h-3.5 text-indigo-400" />
                                <span>Chrome-localStorage (JSON)</span>
                              </span>

                              {item.syncedToGoogleSheets && (
                                <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                                  <CheckCheck className="w-3.5 h-3.5" />
                                  <span>Google Sheets Synced</span>
                                </span>
                              )}
                            </div>

                          </div>

                          {/* Response Action Controls */}
                          <div className="flex items-center gap-2 shrink-0 lg:self-center">
                            <button
                              onClick={() => setSelectedResponse(item)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
                            >
                              Read Full
                            </button>

                            <a
                              href={`mailto:${item.email}?subject=Re: ${encodeURIComponent(item.subject)}&body=Hi ${encodeURIComponent(item.name)},\n\nThank you for reaching out through my portfolio...`}
                              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>Reply</span>
                            </a>

                            <button
                              onClick={() => handleToggleRead(item.id)}
                              className="p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                              title={item.read ? 'Mark as Unread' : 'Mark as Read'}
                            >
                              {item.read ? <Check className="w-4 h-4 text-slate-400" /> : <CheckCheck className="w-4 h-4 text-emerald-500" />}
                            </button>

                            <button
                              onClick={() => handleDelete(item.id)}
                              className="p-2 text-rose-500 hover:text-rose-700 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40"
                              title="Delete Message"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            )}

            {/* Content Tab 2: Google Sheets as a Database Integration */}
            {activeAdminTab === 'sheets' && (
              <div className="space-y-6 animate-in fade-in">
                
                {/* Integration Info Banner */}
                <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-500/30 text-white space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400">
                      <FileSpreadsheet className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">Google Sheets as a Live Database via AppScript</h4>
                      <p className="text-xs text-emerald-200">
                        Replace or synchronize the localStorage mock storage directly with Google Sheets spreadsheets.
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    This setup allows any contact submission to append a new row into your live Google Sheet in real-time. Follow the simple steps below to connect your personal or organization spreadsheet!
                  </p>
                </div>

                {/* Configuration URL Form */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-emerald-500" />
                    <span>Google Apps Script Webhook Endpoint</span>
                  </h4>

                  <form onSubmit={handleSaveSheetsUrl} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                        Google Apps Script Web App URL
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="url"
                          placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
                          value={sheetsUrl}
                          onChange={(e) => setSheetsUrlState(e.target.value)}
                          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-500/25 shrink-0 cursor-pointer"
                        >
                          Save Webhook URL
                        </button>
                      </div>
                    </div>

                    {sheetsSavedMsg && (
                      <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>Webhook URL saved successfully! Contact submissions will now dispatch to Google Sheets.</span>
                      </div>
                    )}
                  </form>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={handleSyncAllToSheets}
                      disabled={isSyncingSheets}
                      className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-2 border border-slate-200 dark:border-slate-700"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSheets ? 'animate-spin' : ''}`} />
                      <span>Sync All {responses.length} Responses to Google Sheets</span>
                    </button>
                  </div>
                </div>

                {/* Step-by-Step AppScript Instructions & Code */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      Google Apps Script (Code.gs) Copy & Deploy Guide
                    </h4>
                    <button
                      onClick={handleCopyScript}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100"
                    >
                      {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedScript ? 'Copied Code!' : 'Copy Script Code'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <span className="font-bold text-indigo-600 block">Step 1</span>
                      <span className="text-slate-600 dark:text-slate-400">Open a new Google Sheet at <code>sheets.new</code></span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <span className="font-bold text-indigo-600 block">Step 2</span>
                      <span className="text-slate-600 dark:text-slate-400">Extensions &gt; Apps Script</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <span className="font-bold text-indigo-600 block">Step 3</span>
                      <span className="text-slate-600 dark:text-slate-400">Paste code below &amp; click Save</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <span className="font-bold text-indigo-600 block">Step 4</span>
                      <span className="text-slate-600 dark:text-slate-400">Deploy as Web App (Anyone can access)</span>
                    </div>
                  </div>

                  {/* Code snippet block */}
                  <div className="relative rounded-2xl bg-slate-950 text-slate-100 p-4 font-mono text-xs overflow-x-auto max-h-72 border border-slate-800">
                    <pre>{SAMPLE_APPS_SCRIPT_CODE}</pre>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </div>

      {/* Message Reader Modal */}
      {selectedResponse && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl animate-in zoom-in-95">
            
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                  Contact Inquiry Detail
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedResponse.subject}
                </h3>
              </div>
              <button
                onClick={() => setSelectedResponse(null)}
                className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-900 dark:text-white">From:</span>
                <span>{selectedResponse.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-slate-900 dark:text-white">Email:</span>
                <a href={`mailto:${selectedResponse.email}`} className="text-indigo-600 dark:text-indigo-400 hover:underline">
                  {selectedResponse.email}
                </a>
              </div>
              {selectedResponse.phone && (
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-900 dark:text-white">Phone:</span>
                  <span>{selectedResponse.phone}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="font-semibold text-slate-900 dark:text-white">Timestamp:</span>
                <span>{selectedResponse.dateString}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                Message Body
              </span>
              <p className="p-4 rounded-2xl bg-slate-100/70 dark:bg-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                {selectedResponse.message}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={`mailto:${selectedResponse.email}?subject=Re: ${encodeURIComponent(selectedResponse.subject)}`}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs text-center flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Reply via Email</span>
              </a>

              <button
                onClick={() => handleToggleRead(selectedResponse.id)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold"
              >
                {selectedResponse.read ? 'Mark Unread' : 'Mark Read'}
              </button>

              <button
                onClick={() => setSelectedResponse(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
