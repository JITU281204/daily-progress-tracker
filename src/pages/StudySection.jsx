import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { CyberCard, CyberButton, GoalModal, ReportSelector } from '../components/CyberComponents';
import { BookOpen, Code, GraduationCap, CheckCircle, Circle, ChevronDown, ChevronRight, Play, TestTube, History, Plus, Clock, Cpu, Database, Network, Binary, BrainCircuit, Activity, Layers, Terminal, Calculator, MessageSquare, ListTree, Trash2 } from 'lucide-react';

const SubjectAccordion = ({ subject, topics, onToggleTopic, onToggleMeta }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-white/5 bg-black/20 rounded-lg overflow-hidden mb-2">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
            >
                <span className="font-bold font-display text-cyan-100 uppercase tracking-tight text-sm">{subject}</span>
                <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-gray-500">
                        {topics.filter(t => t.status === 'completed').length} / {topics.length} TOPICS
                    </span>
                    {isOpen ? <ChevronDown size={14} className="text-cyan-500" /> : <ChevronRight size={14} className="text-gray-500" />}
                </div>
            </button>

            {isOpen && (
                <div className="p-4 border-t border-white/5 space-y-3 bg-black/40">
                    {topics.map(topic => (
                        <div key={topic.id} className="flex flex-col gap-2 p-2 rounded border border-white/5 bg-black/20 transition-all hover:border-cyan-500/30">
                            <div className="flex items-center justify-between">
                                <button
                                    onClick={() => onToggleTopic(subject, topic.id)}
                                    className={`flex items-center gap-2 text-xs font-bold transition-colors text-left ${topic.status === 'completed' ? 'text-green-400' : topic.status === 'in-progress' ? 'text-yellow-400' : 'text-gray-500'}`}
                                >
                                    {topic.status === 'completed' ? <CheckCircle size={14} className="drop-shadow-[0_0_5px_rgba(74,222,128,0.5)]" /> : topic.status === 'in-progress' ? <Play size={14} className="animate-pulse" /> : <Circle size={14} />}
                                    {topic.name}
                                </button>
                                <span className="text-[9px] text-gray-600 uppercase font-mono tracking-widest">{topic.status}</span>
                            </div>
                            <div className="flex gap-4 pl-6 border-l border-white/5 ml-1.5">
                                <button
                                    onClick={() => onToggleMeta(subject, topic.id, 'testDone')}
                                    className={`flex items-center gap-1 text-[9px] font-bold tracking-widest transition-all ${topic.testDone ? 'text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded shadow-[0_0_10px_rgba(168,85,247,0.2)]' : 'text-gray-700 hover:text-gray-500'}`}
                                >
                                    <TestTube size={10} /> {topic.testDone ? 'TEST SECURED' : 'INITIATE TEST'}
                                </button>
                                <button
                                    onClick={() => onToggleMeta(subject, topic.id, 'pyqDone')}
                                    className={`flex items-center gap-1 text-[9px] font-bold tracking-widest transition-all ${topic.pyqDone ? 'text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded shadow-[0_0_10px_rgba(249,115,22,0.2)]' : 'text-gray-700 hover:text-gray-500'}`}
                                >
                                    <History size={10} /> {topic.pyqDone ? 'PYQ LOGGED' : 'SOLVE PYQ'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const StudySection = ({ data, setData, target, setTarget, onOpenReport, onReset }) => {
    const [activeTab, setActiveTab] = useState('GATE');
    const [isGoalOpen, setIsGoalOpen] = useState(false);
    const [isLogOpen, setIsLogOpen] = useState(false);
    const [isAddProjOpen, setIsAddProjOpen] = useState(false);
    const [range, setRange] = useState('WEEK');

    // Simulate Month Data if range is MONTH
    const displayData = range === 'MONTH'
        ? [...Array(30)].map((_, i) => {
            const dayData = data[i % 7];
            return { ...dayData, day: `${i + 1}` };
        })
        : data;

    const [syllabus, setSyllabus] = useState([
        {
            subject: "General Aptitude",
            topics: [
                { id: 101, name: "Numerical Ability", status: "pending", testDone: false, pyqDone: false },
                { id: 102, name: "Verbal Reasoning", status: "pending", testDone: false, pyqDone: false },
                { id: 103, name: "Data Interpretation", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Discrete Mathematics",
            topics: [
                { id: 201, name: "Propositional & First Order Logic", status: "pending", testDone: false, pyqDone: false },
                { id: 202, name: "Set Theory, Relations & Functions", status: "pending", testDone: false, pyqDone: false },
                { id: 203, name: "Graph Theory & Combinatorics", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Digital Logic",
            topics: [
                { id: 301, name: "Number Systems & Boolean Algebra", status: "pending", testDone: false, pyqDone: false },
                { id: 302, name: "Combinational Circuits", status: "pending", testDone: false, pyqDone: false },
                { id: 303, name: "Sequential Circuits", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Programming in C",
            topics: [
                { id: 401, name: "Flow Control & Functions", status: "pending", testDone: false, pyqDone: false },
                { id: 402, name: "Pointers & Recursion", status: "pending", testDone: false, pyqDone: false },
                { id: 403, name: "Dynamic Memory Allocation", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Data Structures",
            topics: [
                { id: 501, name: "Arrays, Stacks & Queues", status: "pending", testDone: false, pyqDone: false },
                { id: 502, name: "Binary Trees & BST", status: "pending", testDone: false, pyqDone: false },
                { id: 503, name: "Hashing & Searching Algorithms", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Theory of Computation",
            topics: [
                { id: 1, name: "Finite Automata & Regular Lang", status: "pending", testDone: false, pyqDone: false },
                { id: 2, name: "Context Free & Pushdown", status: "pending", testDone: false, pyqDone: false },
                { id: 3, name: "Decidability & Complexity", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Compiler Design",
            topics: [
                { id: 4, name: "Lexical & Syntax Analysis", status: "pending", testDone: false, pyqDone: false },
                { id: 5, name: "Runtime Environments", status: "pending", testDone: false, pyqDone: false },
                { id: 6, name: "Code Optimization", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Operating Systems",
            topics: [
                { id: 7, name: "Processes & Scheduling", status: "pending", testDone: false, pyqDone: false },
                { id: 8, name: "Memory Mgmt & Virtual Memory", status: "pending", testDone: false, pyqDone: false },
                { id: 9, name: "File Systems & Deadlocks", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "DBMS",
            topics: [
                { id: 10, name: "ER Model & Normalization", status: "pending", testDone: false, pyqDone: false },
                { id: 11, name: "SQL & Relational Algebra", status: "pending", testDone: false, pyqDone: false },
                { id: 12, name: "Transactions & Recovery", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Computer Networks",
            topics: [
                { id: 13, name: "Flow & Error Control (DLL)", status: "pending", testDone: false, pyqDone: false },
                { id: 14, name: "IPv4 & IPv6 Subnetting", status: "pending", testDone: false, pyqDone: false },
                { id: 15, name: "TCP/UDP & DNS Flow", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Algorithms",
            topics: [
                { id: 16, name: "Complexity Analysis", status: "pending", testDone: false, pyqDone: false },
                { id: 17, name: "Greedy, DP & D&C", status: "pending", testDone: false, pyqDone: false },
                { id: 18, name: "Graph & Sorting Algos", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "COA",
            topics: [
                { id: 19, name: "Pipeline & Hazards", status: "pending", testDone: false, pyqDone: false },
                { id: 20, name: "Cache & Virtual Memory", status: "pending", testDone: false, pyqDone: false },
                { id: 21, name: "I/O Interface & DMA", status: "pending", testDone: false, pyqDone: false }
            ]
        },
        {
            subject: "Engineering Mathematics",
            topics: [
                { id: 22, name: "Linear Algebra", status: "pending", testDone: false, pyqDone: false },
                { id: 23, name: "Calculus", status: "pending", testDone: false, pyqDone: false },
                { id: 24, name: "Probability & Statistics", status: "pending", testDone: false, pyqDone: false }
            ]
        }
    ]);

    const [projects, setProjects] = useState([]);

    // Semester Subjects
    const semSubjects = [
        { name: "Computer Networks (CN)", credits: 4, progress: 0, icon: Network, id: 'cn' },
        { name: "DBMS", credits: 4, progress: 0, icon: Database, id: 'dbms' },
        { name: "Image Processing", credits: 3, progress: 0, icon: Cpu, id: 'ip' },
        { name: "Research Methodology", credits: 2, progress: 0, icon: BookOpen, id: 'rm' },
        { name: "Data Mining", credits: 3, progress: 0, icon: Binary, id: 'dm' },
        { name: "Human Resource Dev (HRD)", credits: 2, progress: 0, icon: GraduationCap, id: 'hrd' }
    ];

    // Derived Stats
    const totalWeeklyHours = displayData.reduce((acc, curr) => acc + curr.gate + curr.sem + curr.proj, 0);
    const totalGateHours = displayData.reduce((acc, curr) => acc + curr.gate, 0);
    const totalSemHours = displayData.reduce((acc, curr) => acc + curr.sem, 0);
    const totalProjHours = displayData.reduce((acc, curr) => acc + curr.proj, 0);

    const handleToggleTopic = (subjectName, topicId) => {
        const nextStatus = { 'pending': 'in-progress', 'in-progress': 'completed', 'completed': 'pending' };
        setSyllabus(prev => prev.map(sub => {
            if (sub.subject !== subjectName) return sub;
            return {
                ...sub,
                topics: sub.topics.map(t => t.id === topicId ? { ...t, status: nextStatus[t.status] } : t)
            };
        }));
    };

    const onToggleMeta = (subjectName, topicId, key) => {
        setSyllabus(prev => prev.map(sub => {
            if (sub.subject !== subjectName) return sub;
            return {
                ...sub,
                topics: sub.topics.map(t => t.id === topicId ? { ...t, [key]: !t[key] } : t)
            };
        }));
    };

    const handleUpdateLogs = (newData) => {
        const updated = data.map(d => {
            const gateVal = newData[`gate_${d.day}`];
            const semVal = newData[`sem_${d.day}`];
            const projVal = newData[`proj_${d.day}`];
            return {
                ...d,
                gate: gateVal !== undefined && gateVal !== "" ? parseInt(gateVal) : d.gate,
                sem: semVal !== undefined && semVal !== "" ? parseInt(semVal) : d.sem,
                proj: projVal !== undefined && projVal !== "" ? parseInt(projVal) : d.proj
            };
        });
        setData(updated);
        setIsLogOpen(false);
    };

    const handleUpdateGoal = (formData) => {
        const val = formData.gate_target;
        if (val !== undefined && val !== "") {
            setTarget(parseInt(val));
        }
        setIsGoalOpen(false);
    };

    const handleAddProject = (formData) => {
        if (formData.proj_name) {
            setProjects(prev => [...prev, {
                id: Date.now(),
                name: formData.proj_name,
                targetTime: parseInt(formData.proj_time) || 10,
                status: 'INITIATED',
                progress: 5
            }]);
        }
        setIsAddProjOpen(false);
    };

    const handleDeleteProject = (id) => {
        setProjects(prev => prev.filter(p => p.id !== id));
    };

    const logFields = data.flatMap(day => [
        { id: `gate_${day.day}`, label: `${day.day} GATE HRS`, type: 'number', defaultValue: day.gate.toString() },
        { id: `sem_${day.day}`, label: `${day.day} SEM HRS`, type: 'number', defaultValue: day.sem.toString() },
        { id: `proj_${day.day}`, label: `${day.day} PROJ HRS`, type: 'number', defaultValue: day.proj.toString() }
    ]);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header & Controls */}
            <div className="flex flex-col lg:flex-row justify-between lg:items-center bg-black/40 backdrop-blur-3xl p-6 rounded-3xl border border-white/5 mb-8">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></div>
                        <span className="text-[9px] font-mono text-purple-500 uppercase tracking-[0.4em]">Subsystem // Learn</span>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white tracking-[0.2em] uppercase">Data Ingestion</h2>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <ReportSelector currentRange={range} onRangeChange={setRange} onDownload={onOpenReport} />
                    <div className="h-10 w-[1px] bg-white/10 hidden md:block mx-1"></div>
                    <div className="flex gap-2">
                        <CyberButton onClick={() => setIsLogOpen(true)} variant="secondary">Log Data</CyberButton>
                        <CyberButton onClick={onReset} variant="danger">Reset</CyberButton>
                        <CyberButton onClick={() => setIsGoalOpen(true)}>Config Module</CyberButton>
                    </div>
                </div>
            </div>

            <div className="flex space-x-1 bg-black/40 p-1 border border-white/10 rounded-lg inline-flex">
                {['SEMESTER', 'GATE', 'PROJECT'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 text-xs font-bold font-display tracking-widest transition-all rounded ${activeTab === tab
                            ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2 space-y-6 md:max-h-[85vh] md:overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-cyan-500/20">
                    <CyberCard title={`${range} RESOURCE ALLOCATION (TARGET: ${target}H/DAY)`}>
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={displayData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="day" stroke="#94a3b8" fontSize={range === 'MONTH' ? 8 : 10} tickLine={false} interval={range === 'MONTH' ? 2 : 0} />
                                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }} />
                                <Bar dataKey="sem" stackId="a" fill="#06b6d4" name="Semester" />
                                <Bar dataKey="gate" stackId="a" fill="#8b5cf6" name="GATE" />
                                <Bar dataKey="proj" stackId="a" fill="#ec4899" name="Project" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CyberCard>

                    {activeTab === 'GATE' && (
                        <div className="space-y-4">
                            <h3 className="text-cyan-400 font-bold font-display tracking-widest uppercase mb-4 flex items-center gap-2">
                                <GraduationCap size={18} /> GATE Hierarchy Module
                            </h3>
                            {syllabus.map((subject, idx) => (
                                <SubjectAccordion key={idx} subject={subject.subject} topics={subject.topics} onToggleTopic={handleToggleTopic} onToggleMeta={onToggleMeta} />
                            ))}
                        </div>
                    )}

                    {activeTab === 'SEMESTER' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {semSubjects.map((sub, i) => (
                                <CyberCard key={i} className="min-h-[120px] flex flex-col justify-between hover:border-cyan-400/50 group">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-2">
                                            <sub.icon size={16} className="text-cyan-500 group-hover:animate-pulse" />
                                            <h4 className="font-bold text-white text-sm tracking-tight">{sub.name}</h4>
                                        </div>
                                        <span className="text-[9px] bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20">{sub.credits} CRT</span>
                                    </div>
                                    <div className="mt-4">
                                        <div className="flex justify-between text-[10px] text-gray-500 mb-1 font-mono uppercase tracking-tighter">
                                            <span>Completeness Vector</span>
                                            <span className="text-cyan-400">{sub.progress}%</span>
                                        </div>
                                        <div className="w-full bg-black/40 h-1.5 rounded-full border border-white/5 overflow-hidden">
                                            <div className="bg-cyan-500 h-full transition-all duration-1000 shadow-[0_0_10px_rgba(6,182,212,0.5)]" style={{ width: `${sub.progress}%` }}></div>
                                        </div>
                                    </div>
                                </CyberCard>
                            ))}
                        </div>
                    )}

                    {activeTab === 'PROJECT' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center bg-cyan-950/20 p-4 border border-cyan-500/10 rounded-lg">
                                <div>
                                    <h3 className="text-pink-400 font-bold font-display tracking-widest uppercase text-sm flex items-center gap-2">
                                        <Terminal size={16} /> Development Lab
                                    </h3>
                                    <p className="text-[10px] text-gray-500 font-mono mt-1 uppercase tracking-tighter">ELAPSED PROJECTS: {projects.length}</p>
                                </div>
                                <CyberButton onClick={() => setIsAddProjOpen(true)} className="text-[10px] py-1 px-4">
                                    <Plus size={12} /> INIT PROJECT
                                </CyberButton>
                            </div>

                            {projects.length === 0 ? (
                                <div className="flex items-center justify-center min-h-[300px] border border-dashed border-gray-800 rounded-lg relative overflow-hidden bg-black/20 group hover:border-pink-500/30 transition-all">
                                    <div className="text-center relative z-10 transition-transform group-hover:scale-105 duration-500">
                                        <div className="w-16 h-16 border-2 border-dashed border-pink-500/20 group-hover:border-pink-500/50 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin-slow">
                                            <Code size={32} className="text-pink-500/50 group-hover:text-pink-500 transition-colors" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-600 tracking-widest uppercase font-display">No Active Projects</h3>
                                        <p className="text-[10px] text-gray-700 font-mono mt-2 uppercase tracking-widest">Awaiting Repository Initialization</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {projects.map(proj => (
                                        <CyberCard key={proj.id} className="relative overflow-hidden border-pink-500/20 hover:border-pink-500/50 transition-all group">
                                            <div className="flex flex-col md:flex-row gap-6 md:items-center">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_8px_#ec4899] animate-pulse"></div>
                                                        <h4 className="text-white font-bold font-display text-lg tracking-wider uppercase">{proj.name}</h4>
                                                    </div>
                                                    <div className="flex gap-4 text-[10px] font-mono text-gray-500">
                                                        <span className="flex items-center gap-1 uppercase bg-pink-500/5 px-2 py-0.5 border border-pink-500/10"><Clock size={12} /> Time Limit: {proj.targetTime}H</span>
                                                        <span className="flex items-center gap-1 uppercase bg-cyan-500/5 px-2 py-0.5 border border-cyan-500/10 text-cyan-400/80"><Layers size={12} /> Status: {proj.status}</span>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <button
                                                        onClick={() => handleDeleteProject(proj.id)}
                                                        className="p-2 text-gray-700 hover:text-red-500 hover:bg-red-500/10 rounded transition-all"
                                                        title="Delete Project"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                    <div className="flex items-center justify-center p-2 bg-black/40 border border-white/5 rounded-md relative group-hover:bg-black/60 transition-all">
                                                        {['DESIGN', 'ARCH', 'BUILD', 'PROD'].map((step, idx) => (
                                                            <React.Fragment key={step}>
                                                                <div className={`px-2 py-1 text-[8px] font-bold border transition-all duration-700 ${idx === 0 ? 'border-pink-500 text-pink-400 bg-pink-500/5 shadow-[0_0_10px_rgba(236,72,153,0.3)]' : 'border-gray-800 text-gray-700'}`}>
                                                                    {step}
                                                                </div>
                                                                {idx < 3 && <div className="w-4 h-[1px] bg-gray-900 mx-0.5"></div>}
                                                            </React.Fragment>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-6">
                                                <div className="flex-1">
                                                    <div className="flex justify-between text-[9px] font-mono mb-1 uppercase tracking-tighter">
                                                        <span className="text-pink-500 flex items-center gap-1"><Activity size={10} className="animate-pulse" /> Project Completion Velocity</span>
                                                        <span className="text-white bg-pink-500 px-1 rounded">{proj.progress}%</span>
                                                    </div>
                                                    <div className="w-full bg-black/60 h-1.5 rounded-full overflow-hidden border border-white/5">
                                                        <div className="bg-gradient-to-r from-pink-600 to-pink-400 h-full shadow-[0_0_15px_#ec4899]" style={{ width: `${proj.progress}%` }}></div>
                                                    </div>
                                                </div>
                                                <CyberButton className="text-[9px] py-1 px-4 border-pink-500/30 text-pink-400 hover:bg-pink-500/10">SYSTEM LOGS</CyberButton>
                                            </div>
                                        </CyberCard>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <CyberCard title={`${range} LOGGED CAPACITY`}>
                        <div className="flex flex-col items-center justify-center py-6">
                            <div className="text-6xl font-display font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                                {totalWeeklyHours}
                            </div>
                            <span className="text-xs text-cyan-600 font-mono tracking-[0.4em] uppercase mt-2">Aggregated Study Hrs</span>
                        </div>
                    </CyberCard>

                    <CyberCard title="VECTOR DISTRIBUTION">
                        <ResponsiveContainer width="100%" height={180}>
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: 'GATE', value: totalGateHours },
                                        { name: 'SEM', value: totalSemHours },
                                        { name: 'PROJ', value: totalProjHours }
                                    ]}
                                    cx="50%" cy="50%" innerRadius={42} outerRadius={68} paddingAngle={8}
                                    dataKey="value"
                                    stroke="transparent"
                                >
                                    {[0, 1, 2].map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={['#a855f7', '#06b6d4', '#ec4899'][index]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', fontSize: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex flex-wrap justify-center gap-4 text-[9px] font-mono mt-2">
                            <span className="flex items-center gap-1 uppercase"><div className="w-2 h-2 bg-purple-500 rounded-sm"></div> GATE</span>
                            <span className="flex items-center gap-1 uppercase"><div className="w-2 h-2 bg-cyan-400 rounded-sm"></div> SEMESTER</span>
                            <span className="flex items-center gap-1 uppercase"><div className="w-2 h-2 bg-pink-500 rounded-sm"></div> PROJECT</span>
                        </div>
                    </CyberCard>

                    <div className="bg-gradient-to-br from-purple-950/20 to-black p-5 border border-purple-500/10 rounded-lg backdrop-blur-xl relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-purple-500 animate-pulse"></div>
                        <h3 className="text-purple-400 font-bold mb-3 flex items-center gap-2 text-xs tracking-widest"><Terminal size={14} /> SESSION SCRATCHPAD</h3>
                        <textarea className="w-full bg-black/40 border border-purple-900/40 rounded p-2 text-xs text-gray-300 h-28 resize-none focus:border-purple-500 outline-none font-sans scrollbar-hide block" placeholder="Log transient thought vectors..."></textarea>
                    </div>
                </div>
            </div>

            <GoalModal
                isOpen={isGoalOpen}
                onClose={() => setIsGoalOpen(false)}
                title="MODULE ARCHITECTURE"
                fields={[
                    { id: 'gate_target', label: 'GLOBAL TARGET HRS / DAY', type: 'number', defaultValue: target.toString() },
                    { id: 'min_focus', label: 'FOCUS COEFF TARGET', type: 'number', defaultValue: '85' }
                ]}
                onSave={handleUpdateGoal}
            />

            <GoalModal
                isOpen={isLogOpen}
                onClose={() => setIsLogOpen(false)}
                title="LOG FLOW STATES"
                fields={logFields}
                onSave={handleUpdateLogs}
            />

            <GoalModal
                isOpen={isAddProjOpen}
                onClose={() => setIsAddProjOpen(false)}
                title="INITIALIZE VECTOR"
                fields={[
                    { id: 'proj_name', label: 'VECTOR IDENTIFIER (PROJECT NAME)', type: 'text', defaultValue: '' },
                    { id: 'proj_time', label: 'BOUNDED TIME (HOURS)', type: 'number', defaultValue: '20' }
                ]}
                onSave={handleAddProject}
            />
        </div>
    );
};

export default StudySection;
