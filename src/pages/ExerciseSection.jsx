import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { CyberCard, CyberButton, GoalModal, ReportSelector } from '../components/CyberComponents';
import { Flame, Activity, Timer, Zap } from 'lucide-react';

const ExerciseSection = ({ data, setData, target, setTarget, onOpenReport, onReset }) => {
    const [isGoalOpen, setIsGoalOpen] = useState(false);
    const [isLogOpen, setIsLogOpen] = useState(false);
    const [range, setRange] = useState('WEEK');

    // Simulate Month Data if range is MONTH
    const displayData = range === 'MONTH'
        ? [...Array(30)].map((_, i) => {
            const dayData = data[i % 7];
            return { ...dayData, name: `${i + 1}` };
        })
        : data;

    // Derived Stats
    const totalCals = displayData.reduce((acc, curr) => acc + curr.cal, 0);
    const totalMins = displayData.reduce((acc, curr) => acc + curr.mins, 0);

    // Intensity Score Logic:
    const weeklyTarget = target * displayData.length;
    const intensityScore = totalCals >= weeklyTarget
        ? 100
        : totalMins > 0 ? Math.round((totalCals / totalMins) * 5) : 0; // Simple ratio logic

    const intensitySplit = [
        { name: 'Cardio', value: Math.round(totalCals * 0.4), fill: '#06b6d4' },
        { name: 'Strength', value: Math.round(totalCals * 0.5), fill: '#8b5cf6' },
        { name: 'Flexibility', value: Math.round(totalCals * 0.1), fill: '#ec4899' },
    ];

    const handleUpdateLogs = (newData) => {
        const updated = data.map(d => {
            const calVal = newData[`cal_${d.name}`];
            const minVal = newData[`mins_${d.name}`];
            return {
                ...d,
                cal: calVal !== undefined && calVal !== "" ? parseInt(calVal) : d.cal,
                mins: minVal !== undefined && minVal !== "" ? parseInt(minVal) : d.mins
            };
        });
        setData(updated);
        setIsLogOpen(false);
    };

    const handleUpdateGoal = (formData) => {
        const val = formData.cal_target;
        if (val !== undefined && val !== "") {
            setTarget(parseInt(val));
        }
        setIsGoalOpen(false);
    };

    const logFields = data.flatMap(day => [
        {
            id: `cal_${day.name}`,
            label: `${day.name.toUpperCase()} CALORIES`,
            type: 'number',
            defaultValue: day.cal.toString()
        },
        {
            id: `mins_${day.name}`,
            label: `${day.name.toUpperCase()} DURATION (MINS)`,
            type: 'number',
            defaultValue: day.mins.toString()
        }
    ]);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header & Controls */}
            <div className="flex flex-col lg:flex-row justify-between lg:items-center bg-black/40 backdrop-blur-3xl p-6 rounded-3xl border border-white/5 mb-8">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-[9px] font-mono text-green-500 uppercase tracking-[0.4em]">Subsystem // Build</span>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white tracking-[0.2em] uppercase">Hardware Maintenance</h2>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <ReportSelector currentRange={range} onRangeChange={setRange} onDownload={onOpenReport} />
                    <div className="h-10 w-[1px] bg-white/10 hidden md:block mx-1"></div>
                    <div className="flex gap-2">
                        <CyberButton onClick={() => setIsLogOpen(true)} variant="secondary">Log Week</CyberButton>
                        <CyberButton onClick={onReset} variant="danger">Reset</CyberButton>
                        <CyberButton onClick={() => setIsGoalOpen(true)}>Config Goals</CyberButton>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <CyberCard title="CALORIE OUTPUT">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-red-500/10 rounded-full border border-red-500/50">
                            <Flame className="text-red-500" size={24} />
                        </div>
                        <div>
                            <span className="text-3xl font-display font-bold text-white tracking-widest shadow-[0_0_10px_rgba(239,68,68,0.3)]">{totalCals}</span>
                            <span className="text-[10px] font-mono text-gray-500 block uppercase mt-1">{range} ENERGY (Target: {weeklyTarget})</span>
                        </div>
                    </div>
                </CyberCard>

                <CyberCard title="ACTIVE DURATION">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-yellow-500/10 rounded-full border border-yellow-500/50">
                            <Timer className="text-yellow-500" size={24} />
                        </div>
                        <div>
                            <span className="text-3xl font-display font-bold text-white tracking-widest">{totalMins}</span>
                            <span className="text-[10px] font-mono text-gray-500 block uppercase mt-1">{range} DURATION (MINS)</span>
                        </div>
                    </div>
                </CyberCard>

                <CyberCard title="INTENSITY SCORE">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-purple-500/10 rounded-full border border-purple-500/50">
                            <Activity className="text-purple-500" size={24} />
                        </div>
                        <div>
                            <span className="text-3xl font-display font-bold text-white tracking-widest">{intensityScore}</span>
                            <span className="text-[10px] font-mono text-gray-500 block uppercase mt-1">PERFORMANCE INDEX</span>
                        </div>
                    </div>
                </CyberCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CyberCard title={`${range} CALORIE BURN VECTOR`} className="min-h-[300px]">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={displayData}>
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={range === 'MONTH' ? 8 : 10} tickLine={false} interval={range === 'MONTH' ? 2 : 0} />
                            <Tooltip
                                cursor={{ fill: 'rgba(239, 68, 68, 0.1)' }}
                                contentStyle={{ backgroundColor: '#000', borderColor: '#ef4444', color: '#fff' }}
                            />
                            <Bar dataKey="cal" fill="#ef4444" radius={[2, 2, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CyberCard>
                <CyberCard title="TRAINING SPLIT" className="min-h-[300px] flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={intensitySplit}
                                cx="50%" cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {intensitySplit.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <Zap size={32} className="text-white opacity-20" />
                    </div>
                </CyberCard>
            </div>

            <GoalModal
                isOpen={isGoalOpen}
                onClose={() => setIsGoalOpen(false)}
                title="FITNESS CONFIG"
                fields={[
                    { id: 'cal_target', label: 'DAILY CALORIE TARGET', type: 'number', defaultValue: target.toString() },
                    { id: 'min_active', label: 'MIN ACTIVE MINUTES', type: 'number', defaultValue: '60' },
                ]}
                onSave={handleUpdateGoal}
            />

            {/* Log Data Modal */}
            <GoalModal
                isOpen={isLogOpen}
                onClose={() => setIsLogOpen(false)}
                title="LOG WORKOUT"
                fields={logFields}
                onSave={handleUpdateLogs}
            />
        </div>
    );
};

export default ExerciseSection;
