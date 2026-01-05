import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateReport = (type, allData) => {
    try {
        const doc = new jsPDF();
        const { wakeData, workoutData, studyData, dietData, streak, rank } = allData;

        // Title
        doc.setFontSize(22);
        doc.setTextColor(112, 0, 255);
        doc.text('Daily Progress Report', 105, 20, { align: 'center' });

        // Date Range
        doc.setFontSize(12);
        doc.setTextColor(100);
        const today = new Date();
        const rangeText = type === 'DAY' ? today.toLocaleDateString('en-GB') :
            type === 'WEEK' ? `Week of ${today.toLocaleDateString('en-GB')}` :
                `Month of ${today.toLocaleDateString('en-GB')}`;
        doc.text(`Report Period: ${rangeText}`, 105, 30, { align: 'center' });

        // Data Preparation based on type
        let finalWake = [...wakeData];
        let finalWorkout = [...workoutData];
        let finalStudy = [...studyData];
        let finalDiet = [...dietData];

        if (type === 'MONTH') {
            finalWake = [...Array(30)].map((_, i) => ({ ...wakeData[i % 7], day: `${i + 1}` }));
            finalWorkout = [...Array(30)].map((_, i) => ({ ...workoutData[i % 7], name: `${i + 1}` }));
            finalStudy = [...Array(30)].map((_, i) => ({ ...studyData[i % 7], day: `${i + 1}` }));
            finalDiet = [...Array(30)].map((_, i) => ({ ...dietData[i % 7], day: `${i + 1}` }));
        } else if (type === 'DAY') {
            const todayIdx = (today.getDay() + 6) % 7;
            finalWake = [wakeData[todayIdx]];
            finalWorkout = [workoutData[todayIdx]];
            finalStudy = [studyData[todayIdx]];
            finalDiet = [dietData[todayIdx]];
        }

        // Summary Section
        doc.setFontSize(16);
        doc.setTextColor(0);
        doc.text('Summary', 14, 45);

        const summaryData = [
            ['Metric', 'Value'],
            ['Current Streak', `${streak} Days`],
            ['System Rank', rank],
            ['Avg Wake Time', calculateAvg(finalWake, 'time') + ' hrs'],
            ['Total Workout (Cal)', calculateSum(finalWorkout, 'cal')],
            ['Total Study Hours', calculateSum(finalStudy, ['gate', 'sem', 'proj']) + ' hrs'],
            ['Avg Diet Score', calculateAvg(finalDiet, 'score')],
            ['Total Water Intake', calculateSum(finalDiet, 'water') + ' L']
        ];

        autoTable(doc, {
            startY: 50,
            head: [summaryData[0]],
            body: summaryData.slice(1),
            theme: 'striped',
            headStyles: { fillColor: [112, 0, 255] },
        });

        // Daily Entries
        const lastY = doc.lastAutoTable ? doc.lastAutoTable.finalY : 150;
        doc.text('Daily Entries', 14, lastY + 15);

        const tableData = finalWake.map((w, i) => {
            const dateStr = w.day || w.name || `Day ${i + 1}`;
            const studyTotal = (finalStudy[i]?.gate || 0) + (finalStudy[i]?.sem || 0) + (finalStudy[i]?.proj || 0);
            return [
                dateStr,
                finalDiet[i]?.score || 0,
                (w.time || 0) + 'h',
                studyTotal + 'h',
                finalWorkout[i]?.cal || 0,
                (finalDiet[i]?.water || 0) + 'L'
            ];
        });

        autoTable(doc, {
            startY: lastY + 20,
            head: [['Date', 'Diet Score', 'Wake Time', 'Study Hrs', 'Workout Cal', 'Water']],
            body: tableData,
            theme: 'striped',
            headStyles: { fillColor: [112, 0, 255] },
        });

        // Streak and Rank Footer
        const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY : lastY + 100;
        doc.setFontSize(14);
        doc.text('Streak Information', 14, finalY + 15);
        doc.setFontSize(10);
        doc.text(`Current Streak: ${streak} days`, 14, finalY + 22);
        doc.text(`Current Rank: ${rank}`, 14, finalY + 29);

        doc.save(`DPR_${type}_Report_${today.getTime()}.pdf`);
    } catch (error) {
        console.error("Report Generation Error:", error);
        alert("CRITICAL SYSTEM ERROR: Report generation failed. Error: " + error.message);
    }
};

const calculateAvg = (arr, keys) => {
    const keyArr = Array.isArray(keys) ? keys : [keys];
    const filtered = arr.filter(d => keyArr.some(k => d[k] > 0));
    if (filtered.length === 0) return 0;
    const sum = filtered.reduce((acc, curr) => {
        const rowSum = keyArr.reduce((s, k) => s + curr[k], 0);
        return acc + rowSum;
    }, 0);
    return (sum / filtered.length).toFixed(1);
};

const calculateSum = (arr, keys) => {
    const keyArr = Array.isArray(keys) ? keys : [keys];
    return arr.reduce((acc, curr) => {
        const rowSum = keyArr.reduce((s, k) => s + curr[k], 0);
        return acc + rowSum;
    }, 0).toFixed(1);
};
