import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area } from 'recharts';
import { CyberCard, CyberButton, GoalModal, ReportSelector } from '../components/CyberComponents';
import { Heart, Activity, Droplets, Utensils, Settings } from 'lucide-react';

const NutritionSection = ({ data, setData, dietTarget, setDietTarget, waterTarget, setWaterTarget, onOpenReport, onReset }) => {
    const [isLogOpen, setIsLogOpen] = useState(false);
    const [isGoalOpen, setIsGoalOpen] = useState(false);
    const [range, setRange] = useState('WEEK');
    const [vitals, setVitals] = useState({ rhr: '--', hrv: '--', lastSync: null });
    const [isSyncing, setIsSyncing] = useState(false);

    // Simulate Month Data if range is MONTH
    const displayData = range === 'MONTH'
        ? [...Array(30)].map((_, i) => {
            const dayData = data[i % 7];
            return { ...dayData, day: `${i + 1}` };
        })
        : data;

    // Get Today's Water from data (Normalized to Monday = 0)
    const todayIndex = (new Date().getDay() + 6) % 7;
    const waterLevel = data[todayIndex]?.water || 0;

    // Derived Stats
    const avgScore = (displayData.reduce((acc, curr) => acc + curr.score, 0) / displayData.length).toFixed(1);

    const handleUpdateLogs = (newData) => {
        const updated = data.map(d => {
            const scoreVal = newData[`score_${d.day}`];
            const waterVal = newData[`water_${d.day}`];
            return {
                ...d,
                score: scoreVal !== undefined && scoreVal !== "" ? parseInt(scoreVal) : d.score,
                water: waterVal !== undefined && waterVal !== "" ? parseFloat(waterVal) : d.water
            };
        });
        setData(updated);
        setIsLogOpen(false);
    };

    const handleUpdateGoal = (formData) => {
        const dTarget = formData.diet_target;
        const wTarget = formData.water_target;

        if (dTarget !== undefined && dTarget !== "") setDietTarget(parseInt(dTarget));
        if (wTarget !== undefined && wTarget !== "") setWaterTarget(parseFloat(wTarget));

        setIsGoalOpen(false);
    };

    const handleAddWater = () => {
        const updated = data.map((d, i) => i === todayIndex ? { ...d, water: Math.min(d.water + 0.25, 4.0) } : d);
        setData(updated);
    };

    const handleSyncWearable = () => {
        setIsSyncing(true);
        // Simulate a hardware sync delay
        setTimeout(() => {
            setVitals({
                rhr: Math.floor(Math.random() * (72 - 58 + 1)) + 58,
                hrv: Math.floor(Math.random() * (85 - 45 + 1)) + 45,
                lastSync: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            });
            setIsSyncing(false);
        }, 2000);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header & Controls */}
            <div className="flex flex-col lg:flex-row justify-between lg:items-center bg-black/40 backdrop-blur-3xl p-6 rounded-3xl border border-white/5 mb-8">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse"></div>
                        <span className="text-[9px] font-mono text-pink-500 uppercase tracking-[0.4em]">Subsystem // Bio</span>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white tracking-[0.2em] uppercase">Bio Status</h2>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <ReportSelector currentRange={range} onRangeChange={setRange} onDownload={onOpenReport} />
                    <div className="h-10 w-[1px] bg-white/10 hidden md:block mx-1"></div>
                    <div className="flex gap-2">
                        <CyberButton onClick={() => setIsLogOpen(true)} variant="secondary">Log Diet</CyberButton>
                        <CyberButton onClick={onReset} variant="danger">Reset</CyberButton>
                        <CyberButton
                            onClick={handleSyncWearable}
                            className={isSyncing ? 'animate-pulse opacity-70' : ''}
                            disabled={isSyncing}
                        >
                            {isSyncing ? 'SYNCING...' : 'Sync Wearable'}
                        </CyberButton>
                        <CyberButton onClick={() => setIsGoalOpen(true)}>Config Module</CyberButton>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <CyberCard title="HYDRATION LEVEL" className="relative overflow-hidden group">
                    {/* Water Animation Background */}
                    <div className="absolute inset-x-0 bottom-0 bg-cyan-500/20 transition-all duration-1000 ease-in-out z-0" style={{ height: `${Math.min((waterLevel / waterTarget) * 100, 100)}%` }}>
                        <div className="absolute top-0 inset-x-0 h-2 bg-cyan-400/50 animate-pulse"></div>
                    </div>

                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div className="flex items-start justify-between">
                            <Droplets className="text-cyan-400" size={24} />
                            <span className="text-xs font-mono text-cyan-300">TARGET: {waterTarget}L</span>
                        </div>
                        <div className="text-center my-4">
                            <div className="text-4xl font-display font-bold text-white drop-shadow-[0_0_10px_#00f0ff]">{waterLevel.toFixed(1)}</div>
                            <div className="text-xs text-gray-400 font-mono tracking-widest">LITERS TODAY</div>
                        </div>
                        <button
                            onClick={handleAddWater}
                            className="w-full py-2 border border-cyan-500/30 text-cyan-400 text-xs font-bold hover:bg-cyan-500/10 transition-colors rounded uppercase font-display tracking-widest"
                        >
                            + ADD 250ML
                        </button>
                    </div>
                </CyberCard>

                <CyberCard title="DIET QUALITY">
                    <div className="flex items-center gap-6 h-full">
                        <div className="relative w-24 h-24 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="48" cy="48" r="42" stroke="#1e293b" strokeWidth="8" fill="transparent" />
                                <circle cx="48" cy="48" r="42" stroke="#ec4899" strokeWidth="8" fill="transparent" strokeDasharray={264} strokeDashoffset={264 - (264 * Math.min(avgScore, 100)) / 100} className="transition-all duration-1000" />
                            </svg>
                            <span className="absolute text-2xl font-display font-bold text-white">{avgScore}</span>
                        </div>
                        <div className="space-y-1">
                            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{range} Avg Score</div>
                            <div className="text-xs text-white uppercase font-bold">Goal: {dietTarget}%</div>
                            <div className="text-[9px] text-green-400 font-mono">▲ 12% vs last {range}</div>
                        </div>
                    </div>
                </CyberCard>

                <CyberCard title="VITALS">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                            <div className="flex items-center gap-2 text-red-400">
                                <Heart size={16} className={`${vitals.rhr !== '--' ? 'animate-pulse' : ''}`} />
                                <span className="text-xs font-bold font-display tracking-widest uppercase">RHR</span>
                            </div>
                            <span className="font-mono text-white text-lg">{vitals.rhr} <span className="text-[10px] text-gray-600">BPM</span></span>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2 text-green-400">
                                <Activity size={16} />
                                <span className="text-xs font-bold font-display tracking-widest uppercase">HRV</span>
                            </div>
                            <span className="font-mono text-white text-lg">{vitals.hrv} <span className="text-[10px] text-gray-600">MS</span></span>
                        </div>

                        {vitals.lastSync && (
                            <div className="pt-2 border-t border-white/5 text-center">
                                <span className="text-[9px] text-gray-600 font-mono uppercase tracking-[0.2em]">
                                    Last Vectors Synced: {vitals.lastSync}
                                </span>
                            </div>
                        )}
                    </div>
                </CyberCard>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CyberCard title={`${range} MACRO & QUALITY TRENDS`}>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={displayData}>
                            <defs>
                                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="day" stroke="#94a3b8" fontSize={range === 'MONTH' ? 8 : 10} tickLine={false} interval={range === 'MONTH' ? 2 : 0} />
                            <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#ec4899', color: '#fff' }} />
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <Area type="monotone" dataKey="score" stroke="#ec4899" fillOpacity={1} fill="url(#colorScore)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </CyberCard>

                <CyberCard title={`${range} HYDRATION HISTORY`}>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={displayData}>
                            <XAxis dataKey="day" stroke="#94a3b8" fontSize={range === 'MONTH' ? 8 : 10} tickLine={false} interval={range === 'MONTH' ? 2 : 0} />
                            <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#06b6d4', color: '#fff' }} />
                            <Bar dataKey="water" fill="#06b6d4" radius={[2, 2, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CyberCard>
            </div>

            <GoalModal
                isOpen={isLogOpen}
                onClose={() => setIsLogOpen(false)}
                title="LOG NUTRITION"
                fields={data.map(d => ([
                    { id: `score_${d.day}`, label: `${d.day} QUALITY SCORE`, type: 'number', defaultValue: d.score.toString() },
                    { id: `water_${d.day}`, label: `${d.day} WATER (L)`, type: 'number', defaultValue: d.water.toString() }
                ])).flat()}
                onSave={handleUpdateLogs}
            />

            <GoalModal
                isOpen={isGoalOpen}
                onClose={() => setIsGoalOpen(false)}
                title="BIO TARGET CONFIG"
                fields={[
                    { id: 'diet_target', label: 'DIET QUALITY TARGET (%)', type: 'number', defaultValue: dietTarget.toString() },
                    { id: 'water_target', label: 'DAILY WATER TARGET (LITERS)', type: 'number', defaultValue: waterTarget.toString() }
                ]}
                onSave={handleUpdateGoal}
            />
        </div>
    );
};

export default NutritionSection;
