import React from 'react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function PerformanceChart({ historyData }) {
  // Custom tooltip to make it look premium
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid rgba(0, 0, 0, 0.1)',
          padding: '1rem',
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          color: '#0f172a',
          fontFamily: "'Inter', sans-serif"
        }}>
          <h4 style={{ margin: '0 0 10px 0', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '8px', color: '#0f172a' }}>
            Stage: {label}
          </h4>
          {payload.map((entry, index) => (
             <div key={index} style={{ color: entry.color, padding: '4px 0', display: 'flex', justifyContent: 'space-between', gap: '24px', fontSize: '14px' }}>
               <span style={{fontWeight: 500}}>{entry.name}:</span>
               <strong style={{fontSize: '15px'}}>{entry.value}%</strong>
             </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '450px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={historyData}
          margin={{ top: 30, right: 30, left: 0, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(0,0,0,0.05)" vertical={false} />
          
          <XAxis 
            dataKey="name" 
            stroke="#475569" 
            tick={{ fill: '#475569', fontSize: 13, fontWeight: 600 }} 
            dy={15}
            axisLine={false}
            tickLine={false}
          />
          
          <YAxis 
            stroke="#475569" 
            tick={{ fill: '#475569', fontSize: 13 }} 
            domain={[0, 100]}
            tickFormatter={(value) => `${value}%`}
            axisLine={false}
            tickLine={false}
            dx={-10}
          />
          
          <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(0,0,0,0.02)'}} />
          <Legend wrapperStyle={{ paddingTop: '30px', fontSize: '14px', fontWeight: 500 }} iconType="circle" />
          
          {/* Environmental / State Bars */}
          <Bar dataKey="Stress" name="Mental Stress" fill="#e11d48" radius={[6, 6, 0, 0]} barSize={40} />
          <Bar dataKey="Sleep" name="Sleep Quality" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
          <Bar dataKey="Motivation" name="Motivation" fill="#059669" radius={[6, 6, 0, 0]} barSize={40} />
          
          {/* Target Outcome Line */}
          <Line 
            type="monotone" 
            dataKey="Performance" 
            name="Predicted Performance"
            stroke="#d97706" 
            strokeWidth={6}
            dot={{ r: 7, fill: '#d97706', stroke: '#ffffff', strokeWidth: 4 }}
            activeDot={{ r: 10, fill: '#fff', stroke: '#d97706', strokeWidth: 3 }} 
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
