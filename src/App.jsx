import React, { useState, useEffect } from 'react';
import {
    Users,
    Brain,
    Dumbbell,
    Apple,
    LayoutDashboard,
    Timer,
    Settings,
    Target,
    Zap,
    LogIn,
    UserPlus,
    LogOut,
    Trash2
} from 'lucide-react';
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer
} from 'recharts';
import { GoalModal, CyberCard, CyberButton } from './components/CyberComponents';

// --- Cyber-Tech Components ---
import WakeUpSection from './pages/WakeUpSection';
import ExerciseSection from './pages/ExerciseSection';
import StudySection from './pages/StudySection';
import NutritionSection from './pages/NutritionSection';
import { generateReport } from './utils/reportGenerator';

const getRank = (s) => {
    if (s === 0) return 'UNINITIALIZED';
    if (s <= 3) return 'CARBON UNIT';
    if (s <= 7) return 'CIRCUIT INITIATE';
    if (s <= 15) return 'DATA DRIVER';
    if (s <= 30) return 'SYSTEM ARCHITECT';
    if (s <= 50) return 'QUANTUM OPERATOR';
    if (s <= 75) return 'NEXUS CORE';
    if (s <= 100) return 'VOID RUNNER';
    return 'OMNISCIENT ENTITY';
};

const ReportModal = ({ isOpen, onClose, onDownload }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md">
            <CyberCard className="w-80 border-purple-500 shadow-[0_0_50px_rgba(168,85,247,0.2)]">
                <h3 className="text-xl font-bold text-purple-400 mb-6 text-center tracking-widest uppercase font-display">Select Vectors</h3>
                <div className="space-y-3">
                    {['DAY', 'WEEK', 'MONTH'].map(type => (
                        <button
                            key={type}
                            onClick={() => { onDownload(type); onClose(); }}
                            className="w-full py-3 border border-purple-500/30 text-purple-300 font-bold tracking-widest hover:bg-purple-500/20 transition-all uppercase text-xs"
                        >
                            Generate {type} Report
                        </button>
                    ))}
                    <button onClick={onClose} className="w-full py-2 text-gray-600 text-[10px] uppercase font-bold mt-4 hover:text-gray-400">Abort Protocol</button>
                </div>
            </CyberCard>
        </div>
    );
};

const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-4 px-6 py-4 text-left transition-all duration-500 relative overflow-hidden group mb-1 ${active
            ? 'text-cyan-400 bg-cyan-500/10'
            : 'text-gray-500 hover:text-white hover:bg-white/5'
            }`}
    >
        {active && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-cyan-500 rounded-r-full shadow-[0_0_15px_rgba(6,182,212,0.8)]"></div>
        )}
        <Icon size={20} className={active ? 'drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] text-cyan-400' : 'group-hover:text-white transition-colors'} />
        <span className="font-display tracking-[0.2em] text-[11px] font-bold uppercase">{label}</span>
        {active && (
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent pointer-events-none"></div>
        )}
    </button>
);

const TimerWidget = () => {
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval = null;
        if (isActive) {
            interval = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive]);

    const formatTime = (totalSecs) => {
        const hrs = Math.floor(totalSecs / 3600);
        const mins = Math.floor((totalSecs % 3600) / 60);
        const secs = totalSecs % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="p-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl relative overflow-hidden group">
            <div className="text-[9px] font-mono text-cyan-500/50 mb-2 tracking-[0.3em] uppercase flex items-center gap-2">
                <Timer size={10} className="animate-pulse" /> Sync.Timer
            </div>
            <div className="text-2xl font-display font-bold text-white mb-4 tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                {formatTime(seconds)}
            </div>
            <div className="grid grid-cols-2 gap-2 relative z-10">
                {!isActive ? (
                    <button
                        onClick={() => setIsActive(true)}
                        className="bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-[8px] font-bold py-2 rounded-lg hover:bg-cyan-500 hover:text-black transition-all uppercase tracking-widest"
                    >
                        Start
                    </button>
                ) : (
                    <button
                        onClick={() => setIsActive(false)}
                        className="bg-yellow-500/20 border border-yellow-500/30 text-yellow-500 text-[8px] font-bold py-2 rounded-lg hover:bg-yellow-500 hover:text-black transition-all uppercase tracking-widest"
                    >
                        Pause
                    </button>
                )}
                <button
                    onClick={() => { setIsActive(false); setSeconds(0); }}
                    className="bg-red-500/20 border border-red-500/30 text-red-500 text-[8px] font-bold py-2 rounded-lg hover:bg-red-500 hover:text-black transition-all uppercase tracking-widest"
                >
                    Reset
                </button>
            </div>
            {/* Background decoration */}
            <div className="absolute top-0 right-0 p-2 opacity-5 pointer-events-none">
                <Zap size={30} />
            </div>
        </div>
    );
};

// --- Initial Data ---
const INITIAL_WAKE = [
    { day: 'MON', time: 0, goal: 6.5 },
    { day: 'TUE', time: 0, goal: 6.5 },
    { day: 'WED', time: 0, goal: 6.5 },
    { day: 'THU', time: 0, goal: 6.5 },
    { day: 'FRI', time: 0, goal: 6.5 },
    { day: 'SAT', time: 0, goal: 7.0 },
    { day: 'SUN', time: 0, goal: 7.0 },
];

const INITIAL_WORKOUT = [
    { name: 'Mon', cal: 0, mins: 0 },
    { name: 'Tue', cal: 0, mins: 0 },
    { name: 'Wed', cal: 0, mins: 0 },
    { name: 'Thu', cal: 0, mins: 0 },
    { name: 'Fri', cal: 0, mins: 0 },
    { name: 'Sat', cal: 0, mins: 0 },
    { name: 'Sun', cal: 0, mins: 0 },
];

const INITIAL_STUDY = [
    { day: 'Mon', sem: 0, gate: 0, proj: 0 },
    { day: 'Tue', sem: 0, gate: 0, proj: 0 },
    { day: 'Wed', sem: 0, gate: 0, proj: 0 },
    { day: 'Thu', sem: 0, gate: 0, proj: 0 },
    { day: 'Fri', sem: 0, gate: 0, proj: 0 },
    { day: 'Sat', sem: 0, gate: 0, proj: 0 },
    { day: 'Sun', sem: 0, gate: 0, proj: 0 },
];

const INITIAL_DIET = [
    { day: 'Mon', score: 0, water: 0 },
    { day: 'Tue', score: 0, water: 0 },
    { day: 'Wed', score: 0, water: 0 },
    { day: 'Thu', score: 0, water: 0 },
    { day: 'Fri', score: 0, water: 0 },
    { day: 'Sat', score: 0, water: 0 },
    { day: 'Sun', score: 0, water: 0 },
];

function App() {
    const [user, setUser] = useState(null);
    const [isSignup, setIsSignup] = useState(false);
    const [authError, setAuthError] = useState('');

    const [activeSection, setActiveSection] = useState('dashboard');
    const [globalStreak, setGlobalStreak] = useState(0);
    const [lastConfirmedDay, setLastConfirmedDay] = useState(-1);
    const [showApprovalModal, setShowApprovalModal] = useState(false);
    const [pendingDay, setPendingDay] = useState(-1);
    const [showXpToast, setShowXpToast] = useState(false);
    const [isStreakModalOpen, setIsStreakModalOpen] = useState(false);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);

    // --- State: Data ---
    const [wakeData, setWakeData] = useState(INITIAL_WAKE);
    const [workoutData, setWorkoutData] = useState(INITIAL_WORKOUT);
    const [exerciseTarget, setExerciseTarget] = useState(500);
    const [studyData, setStudyData] = useState(INITIAL_STUDY);
    const [studyTarget, setStudyTarget] = useState(6);
    const [dietData, setDietData] = useState(INITIAL_DIET);
    const [dietTargetScore, setDietTargetScore] = useState(80);
    const [waterTarget, setWaterTarget] = useState(3.0);

    // --- State: Profile ---
    const [userProfile, setUserProfile] = useState({
        avatar: null,
        bio: "IDENTITY NOT INITIALIZED // NEURAL LINK PENDING",
        joinedDate: new Date().toLocaleDateString('en-GB')
    });
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

    // --- Authentication Persistence ---
    useEffect(() => {
        const loggedInUser = localStorage.getItem('nexus_current_user');
        if (loggedInUser) {
            const userData = JSON.parse(localStorage.getItem(`nexus_user_${loggedInUser}`));
            if (userData) {
                setUser(loggedInUser);
                loadUserData(loggedInUser);
            }
        }
    }, []);

    const loadUserData = (username) => {
        const data = JSON.parse(localStorage.getItem(`nexus_data_${username}`));
        if (data) {
            setWakeData(data.wake || INITIAL_WAKE);
            setWorkoutData(data.workout || INITIAL_WORKOUT);
            setExerciseTarget(data.exerciseTarget || 500);
            setStudyData(data.study || INITIAL_STUDY);
            setStudyTarget(data.studyTarget || 6);
            setDietData(data.diet || INITIAL_DIET);
            setDietTargetScore(data.dietTarget || 80);
            setWaterTarget(data.waterTarget || 3.0);
            setGlobalStreak(data.streak || 0);
            setUserProfile(data.profile || {
                avatar: null,
                bio: "IDENTITY NOT INITIALIZED // NEURAL LINK PENDING",
                joinedDate: new Date().toLocaleDateString('en-GB')
            });
        }
    };

    const saveUserData = () => {
        if (!user) return;
        const data = {
            wake: wakeData,
            workout: workoutData,
            exerciseTarget,
            study: studyData,
            studyTarget,
            diet: dietData,
            dietTarget: dietTargetScore,
            waterTarget,
            streak: globalStreak,
            profile: userProfile
        };
        localStorage.setItem(`nexus_data_${user}`, JSON.stringify(data));
    };

    useEffect(() => {
        if (user) saveUserData();
    }, [wakeData, workoutData, exerciseTarget, studyData, studyTarget, dietData, dietTargetScore, waterTarget, globalStreak, user, userProfile]);

    // --- Auth Handlers ---
    const handleAuth = (e) => {
        e.preventDefault();
        const username = e.target.username.value.trim();
        const password = e.target.password.value;

        if (!username || !password) {
            setAuthError('INVALID CREDENTIALS');
            return;
        }

        if (isSignup) {
            if (localStorage.getItem(`nexus_user_${username}`)) {
                setAuthError('IDENTITY ALREADY EXISTS');
            } else {
                localStorage.setItem(`nexus_user_${username}`, JSON.stringify({ username, password }));
                setUser(username);
                localStorage.setItem('nexus_current_user', username);
                setAuthError('');
            }
        } else {
            const stored = JSON.parse(localStorage.getItem(`nexus_user_${username}`));
            if (stored && stored.password === password) {
                setUser(username);
                localStorage.setItem('nexus_current_user', username);
                loadUserData(username);
                setAuthError('');
            } else {
                setAuthError('AUTHENTICATION FAILED');
            }
        }
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('nexus_current_user');
    };

    // --- Reset Logic ---
    const handleResetSection = (section) => {
        if (window.confirm(`Protocol Clear Initiated: Reset ${section.toUpperCase()} Modules?`)) {
            switch (section) {
                case 'wake': setWakeData([...INITIAL_WAKE]); break;
                case 'exercise': setWorkoutData([...INITIAL_WORKOUT]); break;
                case 'study': setStudyData([...INITIAL_STUDY]); break;
                case 'nutrition': setDietData([...INITIAL_DIET]); break;
                default: break;
            }
        }
    };

    // --- Dynamic Radar Data ---
    const calculateStats = () => {
        const wakeScore = (wakeData.filter(d => d.time > 0 && d.time <= d.goal).length / 7) * 100;
        const gymScore = (workoutData.reduce((acc, curr) => acc + curr.cal, 0) / (exerciseTarget * 7)) * 100;
        const studyTotal = studyData.reduce((acc, curr) => acc + curr.gate + curr.sem + curr.proj, 0);
        const studyScore = (studyTotal / (studyTarget * 7)) * 100;
        const bioScore = (dietData.reduce((acc, curr) => acc + curr.score, 0) / (700)) * 100; // 700 is max score (100 * 7)

        return [
            { subject: 'WAKE', A: 100, B: Math.min(Math.round(wakeScore), 120) || 10, fullMark: 100 },
            { subject: 'GYM', A: 100, B: Math.min(Math.round(gymScore), 120) || 10, fullMark: 100 },
            { subject: 'GATE', A: 100, B: Math.min(Math.round(studyScore), 120) || 10, fullMark: 100 },
            { subject: 'SEM', A: 100, B: Math.min(Math.round(studyScore * 0.8), 120) || 10, fullMark: 100 },
            { subject: 'BIO', A: 100, B: Math.min(Math.round(bioScore), 120) || 10, fullMark: 100 },
            { subject: 'INTEL', A: 100, B: 50, fullMark: 100 },
        ];
    };

    const radarData = calculateStats();

    const calculateLiveStreak = () => {
        let count = 0;
        for (let i = 0; i < 7; i++) {
            const dayWake = wakeData[i];
            const dayWork = workoutData[i];
            const dayDiet = dietData[i];
            const dayStudy = studyData[i];

            const wakeMet = dayWake.time > 0 && dayWake.time <= dayWake.goal;
            const gymMet = dayWork.cal >= exerciseTarget;
            const studyMet = (dayStudy.gate + dayStudy.sem + dayStudy.proj) >= studyTarget;
            const bioMet = dayDiet.score >= dietTargetScore && dayDiet.water >= waterTarget;

            if (wakeMet && gymMet && studyMet && bioMet) count++;
        }
        return count;
    };

    const liveStreak = calculateLiveStreak();
    const totalStreak = globalStreak + liveStreak;

    const handleGlobalDownload = (type) => {
        const allData = {
            wakeData,
            workoutData,
            studyData,
            dietData,
            streak: totalStreak,
            rank: getRank(totalStreak)
        };
        generateReport(type, allData);
    };

    const handleConfirmStreak = () => {
        setGlobalStreak(prev => prev + 1);
        setLastConfirmedDay(pendingDay);
        setShowApprovalModal(false);
        setShowXpToast(true);
        setTimeout(() => setShowXpToast(false), 3000);
    };

    const handleUpdateGlobalStreak = (formData) => {
        setGlobalStreak(parseInt(formData.new_streak) || 0);
        setIsStreakModalOpen(false);
    };

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        const bio = e.target.bio.value;
        const file = e.target.avatar.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUserProfile(prev => ({ ...prev, bio, avatar: reader.result }));
                setIsProfileModalOpen(false);
            };
            reader.readAsDataURL(file);
        } else {
            setUserProfile(prev => ({ ...prev, bio }));
            setIsProfileModalOpen(false);
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-[#050510] flex items-center justify-center p-4 relative overflow-hidden font-display">
                {/* Cinematic Background */}
                <div className="fixed inset-0 z-0">
                    <img
                        src="/login-bg.png"
                        alt="Background"
                        className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-cyan-900/20 backdrop-blur-[2px]"></div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] animate-blob"></div>
                <div className="absolute bottom-20 right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>

                <div className="relative z-10 w-full max-w-lg animate-in fade-in zoom-in duration-700">
                    <div className="bg-black/40 backdrop-blur-2xl border border-white/10 p-10 rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                        {/* Internal Glow */}
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-400/20 rounded-full blur-3xl group-hover:bg-cyan-400/30 transition-all duration-700"></div>

                        <div className="text-center mb-10">
                            <h1 className="text-6xl font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-500 mb-4 animate-gradient-x">
                                NEXUS<span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">OS</span>
                            </h1>
                            <div className="flex items-center justify-center gap-4">
                                <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-cyan-500/50"></div>
                                <p className="text-[10px] text-cyan-400 tracking-[0.5em] uppercase font-mono">Neural Interface Terminal</p>
                                <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-500/50"></div>
                            </div>
                        </div>

                        <form onSubmit={handleAuth} className="space-y-8">
                            <div className="space-y-6">
                                <div className="relative group">
                                    <label className="absolute -top-2.5 left-4 bg-black/60 px-2 text-[10px] font-mono text-cyan-500 uppercase tracking-[0.2em] z-20">Identity Code</label>
                                    <div className="relative flex items-center">
                                        <Users className="absolute left-4 text-cyan-500/50 group-hover:text-cyan-400 transition-colors" size={18} />
                                        <input
                                            name="username"
                                            type="text"
                                            required
                                            className="w-full bg-white/5 border border-white/10 focus:border-cyan-400/50 p-4 pl-12 text-white font-mono text-sm outline-none transition-all rounded-xl hover:bg-white/10 focus:bg-black/40"
                                            placeholder="USER_ID_EX_01"
                                        />
                                    </div>
                                </div>
                                <div className="relative group">
                                    <label className="absolute -top-2.5 left-4 bg-black/60 px-2 text-[10px] font-mono text-cyan-500 uppercase tracking-[0.2em] z-20">Security Key</label>
                                    <div className="relative flex items-center">
                                        <Target className="absolute left-4 text-cyan-500/50 group-hover:text-cyan-400 transition-colors" size={18} />
                                        <input
                                            name="password"
                                            type="password"
                                            required
                                            className="w-full bg-white/5 border border-white/10 focus:border-cyan-400/50 p-4 pl-12 text-white font-mono text-sm outline-none transition-all rounded-xl hover:bg-white/10 focus:bg-black/40"
                                            placeholder="••••••••••••"
                                        />
                                    </div>
                                </div>
                            </div>

                            {authError && (
                                <div className="text-red-400 text-[10px] font-mono animate-shake text-center tracking-widest border border-red-500/20 py-3 bg-red-500/5 rounded-lg flex items-center justify-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                    SYSTEM_ERROR: {authError}
                                </div>
                            )}

                            <div className="flex flex-col gap-4">
                                <button className="w-full py-4 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 hover:from-cyan-500 hover:to-purple-500 border border-cyan-500/30 text-white font-bold tracking-[0.3em] uppercase text-xs rounded-xl transition-all duration-500 flex items-center justify-center gap-3 group relative overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:text-black">
                                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 transform skew-x-12"></div>
                                    {isSignup ? <UserPlus size={18} /> : <LogIn size={18} />}
                                    <span className="relative z-10">{isSignup ? 'CREATE IDENTITY' : 'STABLISH CONNECTION'}</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => { setIsSignup(!isSignup); setAuthError(''); }}
                                    className="text-[10px] text-gray-500 hover:text-white uppercase tracking-[0.2em] transition-all font-mono py-2 flex items-center justify-center gap-2 group"
                                >
                                    <span className="w-8 h-[1px] bg-white/10 group-hover:w-12 transition-all"></span>
                                    {isSignup ? 'LOGIN EXISTING ENTITY' : 'INITIALIZE NEW ENTITY'}
                                    <span className="w-8 h-[1px] bg-white/10 group-hover:w-12 transition-all"></span>
                                </button>
                            </div>
                        </form>

                        {/* Bottom Decoration */}
                        <div className="mt-8 flex justify-between items-center opacity-20 group-hover:opacity-40 transition-opacity">
                            <div className="text-[8px] font-mono text-cyan-400 tracking-tighter uppercase">Nexus_Core_v4.2 // Subsystem_Active</div>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1 h-3 bg-cyan-500"></div>)}
                            </div>
                        </div>
                    </div>

                    <p className="text-center mt-6 text-[9px] text-gray-600 font-mono tracking-widest uppercase">
                        Authorized Personnel Only • Encrypted Neural Link Active
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050510] text-gray-200 font-body overflow-hidden selection:bg-cyan-500/30">
            {/* Cinematic Background */}
            <div className="fixed inset-0 z-0">
                <img
                    src="/login-bg.png"
                    alt="Background"
                    className="w-full h-full object-cover opacity-30 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/60 to-cyan-900/10 backdrop-blur-[1px]"></div>

                {/* Background Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(0,240,255,0.03)_2%,transparent_3%),linear-gradient(90deg,transparent_0%,rgba(0,240,255,0.03)_2%,transparent_3%)] bg-[length:60px_60px] opacity-40"></div>
            </div>

            {/* Ambient Blooms */}
            <div className="fixed top-[-10%] left-[-5%] w-[40%] h-[40%] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none"></div>

            {/* XP Toast */}
            {showXpToast && (
                <div className="fixed top-10 right-10 z-[60] animate-bounce">
                    <div className="bg-cyan-500 text-black px-6 py-3 font-display font-bold rounded shadow-[0_0_20px_rgba(6,182,212,0.6)] flex items-center gap-3">
                        <Zap size={20} /> +100 XP GAINED
                    </div>
                </div>
            )}

            {/* Modal for Streak */}
            {showApprovalModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
                    <CyberCard className="w-96 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                        <h3 className="text-xl font-bold text-green-400 mb-2">DAILY PROTOCOLS COMPLETE</h3>
                        <p className="text-gray-300 text-sm mb-6">
                            All module targets achieved for day <span className="text-cyan-400 font-bold uppercase">{pendingDay !== -1 ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][pendingDay] : ''}</span>.
                            Initiate streak increment?
                        </p>
                        <div className="flex gap-2">
                            <button onClick={() => setShowApprovalModal(false)} className="flex-1 py-2 border border-gray-600 text-gray-400 font-bold text-xs hover:bg-white/10">DISMISS</button>
                            <button onClick={handleConfirmStreak} className="flex-1 py-2 bg-green-600/20 border border-green-500 text-green-400 font-bold text-xs hover:bg-green-500/30 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all">CONFIRM INCREASE</button>
                        </div>
                    </CyberCard>
                </div>
            )}

            <div className="relative z-10 flex h-screen max-w-[1920px] mx-auto">
                {/* Left Sidebar */}
                <aside className="w-72 bg-black/40 border-r border-white/5 backdrop-blur-3xl flex flex-col justify-between hidden lg:flex shadow-2xl">
                    <div>
                        <div className="p-8 border-b border-white/5">
                            <h1 className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-500 tracking-[0.2em]">
                                NEXUS<span className="text-white">OS</span>
                            </h1>
                            <div className="flex items-center gap-2 mt-2">
                                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></div>
                                <p className="text-[8px] text-cyan-600 tracking-[0.3em] uppercase font-mono">Kernel_Active v4.2.0</p>
                            </div>
                        </div>
                        <nav className="mt-6 px-3">
                            <NavItem icon={LayoutDashboard} label="Dashboard" active={activeSection === 'dashboard'} onClick={() => setActiveSection('dashboard')} />
                            <div className="py-3 px-6 text-[8px] text-gray-600 font-bold tracking-[0.4em] uppercase mt-4 border-b border-white/5 mb-2">Core Modules</div>
                            <NavItem icon={Timer} label="Wake Protocol" active={activeSection === 'wake'} onClick={() => setActiveSection('wake')} />
                            <NavItem icon={Dumbbell} label="Hardware Maint" active={activeSection === 'exercise'} onClick={() => setActiveSection('exercise')} />
                            <NavItem icon={Brain} label="Data Ingestion" active={activeSection === 'study'} onClick={() => setActiveSection('study')} />
                            <NavItem icon={Apple} label="Bio Status" active={activeSection === 'nutrition'} onClick={() => setActiveSection('nutrition')} />
                        </nav>
                    </div>
                    <div className="p-4 space-y-3">
                        <TimerWidget />
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center gap-3 px-4 py-3 text-[9px] font-bold text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-all uppercase tracking-[0.3em] border border-red-500/10 rounded-xl group"
                        >
                            <LogOut size={12} className="group-hover:rotate-12 transition-transform" /> System Exit
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto p-6 lg:p-12 relative scroll-smooth">
                    {/* Header */}
                    <header className="flex flex-col lg:flex-row justify-between lg:items-center mb-12 border-b border-white/10 pb-8 gap-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[9px] font-mono text-cyan-500 uppercase tracking-[0.4em] opacity-60">System // Root</span>
                                <div className="h-[1px] w-8 bg-cyan-500/30"></div>
                            </div>
                            <h2 className="text-5xl font-display font-bold text-white tracking-widest uppercase mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                                {activeSection === 'dashboard' ? 'Command Center' : activeSection === 'wake' ? 'Wake Protocol' : activeSection === 'exercise' ? 'Hardware Maint' : activeSection.replace('-', ' ')}
                            </h2>
                            <div className="flex items-center gap-4">
                                <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                    <span className="text-[9px] text-green-500 font-mono tracking-widest uppercase">Encryption_Secure</span>
                                </div>
                                <div className="h-4 w-[1px] bg-white/10"></div>
                                <span className="text-[9px] text-gray-500 font-mono tracking-[0.2em] uppercase">Cycles_Processed: {totalStreak * 24}H</span>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <CyberButton variant="secondary" onClick={() => setIsProfileModalOpen(true)} className="px-6 rounded-2xl group">
                                <Settings size={14} className="group-hover:rotate-90 transition-transform duration-500" />
                                <span className="text-[9px] tracking-[0.2em]">Config</span>
                            </CyberButton>
                            <div className="h-10 w-[1px] bg-white/10 mx-1"></div>
                            <button
                                onClick={() => setIsProfileModalOpen(true)}
                                className="flex items-center gap-4 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-2xl hover:bg-white/10 transition-all group overflow-hidden relative shadow-xl"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/20 group-hover:border-cyan-500 transition-all">
                                    {userProfile.avatar ? (
                                        <img src={userProfile.avatar} alt="User" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                                            <Users size={20} />
                                        </div>
                                    )}
                                </div>
                                <div className="text-left">
                                    <div className="text-[8px] text-cyan-400 font-mono uppercase tracking-widest">Operator_Linked</div>
                                    <div className="text-sm font-bold tracking-widest font-display">{user}</div>
                                </div>
                            </button>
                        </div>
                    </header>

                    {/* Content Logic */}
                    {activeSection === 'dashboard' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in-95 duration-500">
                            <div className="lg:col-span-2 space-y-6">
                                {/* Quick Stats Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {[
                                        { label: 'System Streak', value: `${totalStreak} DAYS`, color: 'text-cyan-400', icon: Target, onClick: () => setIsStreakModalOpen(true) },
                                        { label: 'Neural XP', value: `${totalStreak * 125}`, color: 'text-purple-400', icon: Zap },
                                        { label: 'Focus Index', value: '98%', color: 'text-green-400', icon: Brain },
                                        { label: 'Evolution Rank', value: getRank(totalStreak), color: 'text-pink-400', icon: Users }
                                    ].map((item, i) => (
                                        <CyberCard
                                            key={i}
                                            className={`flex flex-col items-center justify-center py-8 relative group overflow-hidden cursor-pointer hover:scale-[1.02] active:scale-95 transition-all duration-500`}
                                            onClick={item.onClick}
                                        >
                                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                                <item.icon size={48} />
                                            </div>
                                            <div className="text-gray-500 text-[9px] tracking-[0.4em] font-bold uppercase mb-4 opacity-60">{item.label}</div>
                                            <div className={`text-2xl font-display font-bold ${item.color} tracking-widest drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]`}>
                                                {item.value}
                                            </div>
                                            {item.onClick && (
                                                <div className="mt-4 flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 group-hover:border-cyan-500/50 transition-all">
                                                    <Settings size={10} className="text-cyan-600 animate-spin-slow" />
                                                    <span className="text-[8px] font-mono text-cyan-400">CONFIG_REQUIRED</span>
                                                </div>
                                            )}
                                        </CyberCard>
                                    ))}
                                </div>
                                <CyberCard className="min-h-[400px] flex flex-col">
                                    <h3 className="text-sm font-display font-bold text-cyan-400 tracking-widest uppercase mb-4 flex items-center gap-2">
                                        <Target size={16} /> Progress Vector
                                    </h3>
                                    <div className="flex-1 bg-black/20 border border-white/5 rounded-lg flex items-center justify-center relative overflow-hidden">
                                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_3s_infinite_linear]"></div>
                                        <div className="text-center">
                                            <div className="text-xs text-gray-500 font-mono mb-2">REACT FLOW RENDER ZONE</div>
                                            <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-600 mx-auto animate-spin-slow"></div>
                                        </div>
                                    </div>
                                </CyberCard>
                            </div>
                            <div className="space-y-6">
                                <CyberCard className="h-[300px] flex flex-col items-center justify-center">
                                    <h3 className="text-sm font-display font-bold text-purple-400 tracking-widest uppercase mb-4 w-full text-left">
                                        METRICS RADAR
                                    </h3>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                            <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Orbitron' }} />
                                            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                            <Radar name="My Data" dataKey="B" stroke="#00f0ff" strokeWidth={2} fill="#00f0ff" fillOpacity={0.2} />
                                            <Radar name="Target" dataKey="fullMark" stroke="#7000ff" strokeWidth={1} fill="transparent" strokeDasharray="3 3" />
                                        </RadarChart>
                                    </ResponsiveContainer>
                                </CyberCard>
                            </div>
                        </div>
                    )}

                    {activeSection === 'wake' && (
                        <WakeUpSection
                            data={wakeData}
                            setData={setWakeData}
                            onOpenReport={() => setIsReportModalOpen(true)}
                            onReset={() => handleResetSection('wake')}
                        />
                    )}
                    {activeSection === 'exercise' && (
                        <ExerciseSection
                            data={workoutData}
                            setData={setWorkoutData}
                            target={exerciseTarget}
                            setTarget={setExerciseTarget}
                            onOpenReport={() => setIsReportModalOpen(true)}
                            onReset={() => handleResetSection('exercise')}
                        />
                    )}
                    {activeSection === 'study' && (
                        <StudySection
                            data={studyData}
                            setData={setStudyData}
                            target={studyTarget}
                            setTarget={setStudyTarget}
                            onOpenReport={() => setIsReportModalOpen(true)}
                            onReset={() => handleResetSection('study')}
                        />
                    )}
                    {activeSection === 'nutrition' && (
                        <NutritionSection
                            data={dietData}
                            setData={setDietData}
                            dietTarget={dietTargetScore}
                            setDietTarget={setDietTargetScore}
                            waterTarget={waterTarget}
                            setWaterTarget={setWaterTarget}
                            onOpenReport={() => setIsReportModalOpen(true)}
                            onReset={() => handleResetSection('nutrition')}
                        />
                    )}
                </main>
            </div>

            <GoalModal
                isOpen={isStreakModalOpen}
                onClose={() => setIsStreakModalOpen(false)}
                title="STREAK ENGINE CONFIG"
                fields={[
                    { id: 'new_streak', label: 'BASE STREAK (PAST WEEKS)', type: 'number', defaultValue: globalStreak.toString() }
                ]}
                onSave={handleUpdateGlobalStreak}
            />
            <ReportModal
                isOpen={isReportModalOpen}
                onClose={() => setIsReportModalOpen(false)}
                onDownload={handleGlobalDownload}
            />

            {/* Profile Management Modal */}
            {isProfileModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
                    <CyberCard className="w-full max-w-2xl border-cyan-500 shadow-[0_0_100px_rgba(0,240,255,0.2)]">
                        <div className="flex justify-between items-start mb-8">
                            <h2 className="text-2xl font-display font-bold text-white tracking-[0.2em] uppercase">OPERATOR IDENTITY MANAGEMENT</h2>
                            <button onClick={() => setIsProfileModalOpen(false)} className="text-gray-500 hover:text-white transition-colors">Abort</button>
                        </div>

                        <form onSubmit={handleUpdateProfile} className="space-y-8">
                            <div className="flex flex-col md:flex-row gap-10">
                                {/* Avatar Upload Section */}
                                <div className="flex flex-col items-center gap-6">
                                    <div className="relative group w-48 h-48">
                                        <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/30 animate-spin-slow scale-110"></div>
                                        <div className="w-full h-full rounded-full overflow-hidden border-2 border-cyan-500 shadow-[0_0_30px_rgba(0,240,255,0.3)] bg-black/40 relative">
                                            {userProfile.avatar ? (
                                                <img src={userProfile.avatar} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-cyan-400 opacity-20">
                                                    <Users size={80} />
                                                </div>
                                            )}
                                        </div>
                                        <label htmlFor="avatar-upload" className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-full backdrop-blur-sm">
                                            <div className="text-center">
                                                <Target size={24} className="text-cyan-400 mx-auto mb-2" />
                                                <span className="text-[10px] text-white font-bold tracking-widest uppercase">Upload_Img</span>
                                            </div>
                                        </label>
                                        <input id="avatar-upload" name="avatar" type="file" accept="image/*" className="hidden" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-[10px] text-cyan-500 font-mono tracking-widest uppercase">Operator_SID: {user.toUpperCase()}</p>
                                        <p className="text-[8px] text-gray-600 font-mono mt-1">Status: Identity_Sync_Active</p>
                                    </div>
                                </div>

                                {/* Bio Description Section */}
                                <div className="flex-1 space-y-6">
                                    <div className="relative">
                                        <label className="text-[10px] font-mono text-cyan-600 uppercase tracking-[0.3em] mb-3 block">Neural_Signature (Bio)</label>
                                        <textarea
                                            name="bio"
                                            defaultValue={userProfile.bio}
                                            rows="6"
                                            className="w-full bg-black/60 border border-white/10 rounded-2xl p-6 text-sm text-cyan-100 font-mono outline-none focus:border-cyan-500/50 focus:shadow-[0_0_20px_rgba(0,240,255,0.1)] transition-all resize-none"
                                            placeholder="Introduce your identity to the Nexus system..."
                                        ></textarea>
                                        <div className="absolute bottom-4 right-4 text-[8px] font-mono text-gray-700">MODIFIER_STATE_LOCKED</div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                            <div className="text-[8px] text-gray-500 uppercase mb-1">Last_Access</div>
                                            <div className="text-xs font-bold text-white">{new Date().toLocaleTimeString()}</div>
                                        </div>
                                        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                            <div className="text-[8px] text-gray-500 uppercase mb-1">Initialization</div>
                                            <div className="text-xs font-bold text-white">{userProfile.joinedDate}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4 border-t border-white/10">
                                <CyberButton variant="secondary" onClick={() => setIsProfileModalOpen(false)} className="flex-1 rounded-2xl">Abort Protocol</CyberButton>
                                <CyberButton variant="primary" className="flex-1 rounded-2xl shadow-[0_0_30px_rgba(0,240,255,0.2)]">Update Identity</CyberButton>
                            </div>
                        </form>
                    </CyberCard>
                </div>
            )}

            <div className="fixed bottom-4 left-4 text-[10px] text-gray-700 font-mono pointer-events-none">
                {`DEBUG: BASE(${globalStreak}) + LIVE(${liveStreak}) = TOTAL(${totalStreak})`}
            </div>
        </div>
    );
}

export default App;
