import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { ArtStyle, DetailLevel, GeneratorFormState } from '../types';

interface Props {
  formState: GeneratorFormState;
}

const ComplexityChart: React.FC<Props> = ({ formState }) => {
  // Logic to calculate pseudo-metrics based on user input
  const calculateMetrics = () => {
    let intricacy = 30;
    let inkUsage = 20;
    let creativity = 50;
    let difficulty = 20;
    let ageAppropriateness = 5; // 0 = toddler, 100 = adult

    // Style Adjustments (Checking against string enums that now contain text)
    if (formState.artStyle.includes('Simple')) { intricacy = 20; ageAppropriateness = 10; difficulty = 10; }
    if (formState.artStyle === ArtStyle.Mandala) { intricacy = 90; difficulty = 80; ageAppropriateness = 90; inkUsage = 80; }
    if (formState.artStyle === ArtStyle.Zentangle) { intricacy = 85; difficulty = 70; ageAppropriateness = 80; }
    if (formState.artStyle.includes('Detailed')) { intricacy = 60; difficulty = 50; ageAppropriateness = 50; }
    if (formState.artStyle === ArtStyle.Realistic) { intricacy = 75; difficulty = 60; ageAppropriateness = 60; }

    // Detail Level Adjustments
    if (formState.detailLevel.includes('Simple')) { intricacy -= 10; difficulty -= 10; inkUsage -= 10; }
    if (formState.detailLevel.includes('Intricate')) { intricacy += 20; difficulty += 20; inkUsage += 20; }

    // Normalize
    const norm = (val: number) => Math.max(0, Math.min(100, val));

    return [
      { subject: 'Intricacy', A: norm(intricacy), fullMark: 100 },
      { subject: 'Ink Usage', A: norm(inkUsage), fullMark: 100 },
      { subject: 'Difficulty', A: norm(difficulty), fullMark: 100 },
      { subject: 'Age Level', A: norm(ageAppropriateness), fullMark: 100 },
      { subject: 'Creativity', A: norm(creativity + (formState.theme.length / 2)), fullMark: 100 },
    ];
  };

  const data = calculateMetrics();

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 h-64 flex flex-col">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Page Analytics Preview</h3>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Complexity"
              dataKey="A"
              stroke="#c026d3"
              strokeWidth={2}
              fill="#e879f9"
              fillOpacity={0.4}
            />
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ComplexityChart;