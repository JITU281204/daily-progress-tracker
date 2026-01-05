import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { CyberCard, CyberButton, GoalModal, ReportSelector } from '../components/CyberComponents';
import { Clock, TrendingUp, Sun, Moon } from 'lucide-react';

const WakeUpSection = ({ data, setData, onOpenReport, onReset }) => {
    const [isGoalOpen, setIsGoalOpen] = useState(false);
    const [isLogOpen, setIsLogOpen] = useState(false);
    const [range, setRange] = useState('WEEK');

    // Simulate Month Data if range is MONTH
    const displayData = range === 'MONTH'
        ? [...Array(30)].map((_, i) => {
            const dayData = data[i % 7];
            return { ...dayData, day: `${i + 1}` };
        })
        : data;

    // Derived Stats
    const activeDays = displayData.filter(d => d.time > 0);
    const avgWakeTime = activeDays.length > 0
        ? (activeDays.reduce((acc, curr) => acc + curr.time, 0) / activeDays.length).toFixed(2)
        : "0.00";

    const consistency = activeDays.length > 0 ? Math.round((activeDays.length / displayData.length) * 100) : 0;

    // Calculate Streak: Consecutive days where goal met (time <= goal) ending at the last logged day.
    const calculateStreak = () => {
        let currentStreak = 0;
        // Check backwards from Sunday
        const reversedData = [...data].reverse();
        let chainStarted = false;

        for (const day of reversedData) {
            // Skip empty days at the end of the week (future days not logged yet)
            if (day.time === 0) {
                if (chainStarted) {
                    // If we found a logged day before, and now hit an empty day (e.g. skipped a day), streak breaks.
                    break;
                }
                continue;
            }

            chainStarted = true;

            // Check if goal met (Wake time needs to be <= Goal time)
            if (day.time <= day.goal) {
                currentStreak++;
            } else {
                // Failed a day -> Streak resets (for a "current streak" view, this means 0)
                currentStreak = 0;
                break;
            }
        }
        return currentStreak;
    };

    const streak = calculateStreak();

    const handleUpdateData = (newData) => {
        const updated = data.map(d => {
            const val = newData[`time_${d.day}`];
            return {
                ...d,
                time: val !== undefined && val !== "" ? parseFloat(val) : d.time
            };
        });
        setData(updated);
        setIsLogOpen(false);
    };

    const handleUpdateGoal = (formData) => {
        // Parse HH:MM to decimal
        if (formData.target) {
            const [hours, mins] = formData.target.split(':').map(Number);
            const newGoal = hours + (mins / 60);

            const updated = data.map(d => ({
                ...d,
                goal: newGoal
            }));
            setData(updated);
        }
        setIsGoalOpen(false);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header & Controls */}
            <div className="flex flex-col lg:flex-row justify-between lg:items-center bg-black/40 backdrop-blur-3xl p-6 rounded-3xl border border-white/5 mb-8">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></div>
                        <span className="text-[9px] font-mono text-cyan-500 uppercase tracking-[0.4em]">Subsystem // Wake</span>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white tracking-[0.2em] uppercase">Wake Protocol</h2>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <ReportSelector currentRange={range} onRangeChange={setRange} onDownload={onOpenReport} />
                    <div className="h-10 w-[1px] bg-white/10 hidden md:block mx-1"></div>
                    <div className="flex gap-2">
                        <CyberButton onClick={() => setIsLogOpen(true)} variant="secondary">Log Data</CyberButton>
                        <CyberButton onClick={onReset} variant="danger">Reset</CyberButton>
                        <CyberButton onClick={() => setIsGoalOpen(true)}>Set Target</CyberButton>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <CyberCard title="CURRENT STREAK">
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-display font-bold text-white">{streak}</span>
                        <span className="text-sm font-mono text-cyan-500 mb-2">DAYS</span>
                    </div>
                    {/* Display Dynamic Target from Monday's data (assuming uniform goal) */}
                    <div className="mt-2 text-xs text-gray-500 uppercase tracking-widest font-mono">Current Target: <span className="text-white">
                        {(() => {
                            const g = data[0]?.goal || 6.5;
                            const h = Math.floor(g);
                            const m = Math.round((g - h) * 60);
                            return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} AM`;
                        })()}
                    </span></div>
                </CyberCard>

                <CyberCard title="AVG WAKE TIME">
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-display font-bold text-cyan-400">{avgWakeTime}</span>
                        <span className="text-sm font-mono text-cyan-600 mb-2">HRS</span>
                    </div>
                    <div className="mt-2 text-[10px] text-gray-500 font-mono tracking-widest uppercase">Protocol Variance: <span className="text-red-400">+- 12 MIN</span></div>
                </CyberCard>

                <CyberCard title="CONSISTENCY">
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-display font-bold text-green-400">{consistency}%</span>
                    </div>
                    <div className="w-full bg-gray-800/40 h-1.5 mt-3 rounded-full overflow-hidden border border-white/5">
                        <div className="bg-gradient-to-r from-green-600 to-green-400 h-full transition-all duration-1000 shadow-[0_0_15px_rgba(74,222,128,0.5)]" style={{ width: `${consistency}%` }}></div>
                    </div>
                </CyberCard>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CyberCard title={`${range} CONSISTENCY VECTORS`} className="min-h-[300px]">
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={displayData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="day" stroke="#475569" fontSize={range === 'MONTH' ? 8 : 10} tickLine={false} interval={range === 'MONTH' ? 2 : 0} />
                            <YAxis domain={[4, 10]} stroke="#475569" fontSize={10} tickLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#000', borderColor: '#06b6d4', color: '#fff' }}
                                itemStyle={{ color: '#06b6d4' }}
                            />
                            <Line type="monotone" dataKey="time" stroke="#00f0ff" strokeWidth={2} dot={range === 'WEEK'} activeDot={{ r: 6 }} />
                            <Line type="stepAfter" dataKey="goal" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth={1} />
                        </LineChart>
                    </ResponsiveContainer>
                </CyberCard>

                <CyberCard title={`${range} SYNC EFFICIENCY`} className="min-h-[300px]">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={displayData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <XAxis dataKey="day" stroke="#475569" fontSize={range === 'MONTH' ? 8 : 10} tickLine={false} interval={range === 'MONTH' ? 2 : 0} />
                            <Tooltip
                                cursor={{ fill: 'rgba(6,182,212,0.1)' }}
                                contentStyle={{ backgroundColor: '#000', borderColor: '#06b6d4' }}
                            />
                            <Bar dataKey="goal" fill="#1e293b" stackId="a" />
                            <Bar dataKey="time" fill="#06b6d4" stackId="a" />
                        </BarChart>
                    </ResponsiveContainer>
                </CyberCard>
            </div>

            <GoalModal
                isOpen={isGoalOpen}
                onClose={() => setIsGoalOpen(false)}
                title="WAKE UP"
                fields={[
                    { id: 'target', label: 'TARGET TIME (HH:MM)', type: 'time', defaultValue: '06:30' },
                    { id: 'min_sleep', label: 'MIN SLEEP (HRS)', type: 'number', defaultValue: '7' }
                ]}
                onSave={handleUpdateGoal}
            />

            {/* Log Data Modal */}
            <GoalModal
                isOpen={isLogOpen}
                onClose={() => setIsLogOpen(false)}
                title="LOG WAKE TIMES"
                fields={data.map(d => ({
                    id: `time_${d.day}`,
                    label: `${d.day} WAKE TIME(HRS)`,
                    type: 'number',
                    defaultValue: d.time
                }))}
                onSave={handleUpdateData}
            />
        </div>
    );
};

export default WakeUpSection;
