import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const FloodPredictionMeter: React.FC = () => {
  const [rainfall, setRainfall] = useState(50); // 0-200
  const [soilPermeability, setSoilPermeability] = useState(50); // 0-100
  const [drainage, setDrainage] = useState('Moderate'); // Good, Moderate, Poor
  const [elevation, setElevation] = useState('Medium'); // Low, Medium, High

  // Logic calculation
  const scoreRain = Math.min((rainfall / 200) * 100, 100);
  const scoreSoil = 100 - soilPermeability;
  const scoreDrainage = drainage === 'Poor' ? 100 : drainage === 'Moderate' ? 50 : 0;
  const scoreElevation = elevation === 'Low' ? 100 : elevation === 'Medium' ? 50 : 0;

  const risk = useMemo(() => {
    return (scoreRain * 0.4) + (scoreDrainage * 0.3) + (scoreElevation * 0.2) + (scoreSoil * 0.1);
  }, [scoreRain, scoreDrainage, scoreElevation, scoreSoil]);

  const severity = risk >= 80 ? 'Critical' : risk >= 60 ? 'High Risk' : risk >= 30 ? 'Moderate' : 'Safe';
  const color = risk >= 80 ? '#ef4444' : risk >= 60 ? '#f97316' : risk >= 30 ? '#eab308' : '#22c55e';
  const shadowColor = risk >= 80 ? 'rgba(239, 68, 68, 0.5)' : risk >= 60 ? 'rgba(249, 115, 22, 0.5)' : risk >= 30 ? 'rgba(234, 179, 8, 0.5)' : 'rgba(34, 197, 94, 0.5)';
  
  const accumulation = ((risk / 100) * 2.5).toFixed(2);
  const efficiency = drainage === 'Good' ? 95 : drainage === 'Moderate' ? 60 : 25;
  const safetyStatus = severity === 'Safe' ? 'Area Safe' : severity === 'Moderate' ? 'Monitor Area' : severity === 'High Risk' ? 'Evacuation Warning' : 'Evacuate Immediately';

  const insight = useMemo(() => {
    const contribs = [
      { name: 'Rainfall', value: scoreRain * 0.4, msg: 'High rainfall combined with current conditions increases flood probability.' },
      { name: 'Drainage', value: scoreDrainage * 0.3, msg: 'Poor drainage condition is severely increasing the risk of water accumulation.' },
      { name: 'Elevation', value: scoreElevation * 0.2, msg: 'Low elevation area detected, highly vulnerable to water pooling.' },
      { name: 'Soil', value: scoreSoil * 0.1, msg: 'Low soil permeability is preventing water absorption, leading to surface flooding.' },
    ];
    contribs.sort((a, b) => b.value - a.value);
    
    if (risk < 30) return "Conditions are optimal. Low risk of flooding detected.";
    if (risk >= 80) return "Critical flood accumulation risk predicted. Immediate action required.";
    return contribs[0].msg;
  }, [risk, scoreRain, scoreDrainage, scoreElevation, scoreSoil]);

  // Gauge animation vars
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (risk / 100) * circumference;

  return (
    <div className="relative group w-full">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl blur-2xl transition-all group-hover:from-cyan-500/20 group-hover:to-blue-500/20" />
      <div className="relative bg-slate-900/50 backdrop-blur-xl border border-white/10 hover:border-cyan-500/30 rounded-3xl p-8 transition-all h-full">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <span className="text-cyan-400">⚡</span> Flood Prediction Meter
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Controls */}
          <div className="space-y-6 lg:col-span-1">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300 flex justify-between">
                <span>Rainfall Intensity</span>
                <span className="text-cyan-400">{rainfall} mm/hr</span>
              </label>
              <input type="range" min="0" max="200" value={rainfall} onChange={(e) => setRainfall(Number(e.target.value))} className="w-full accent-cyan-500" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300 flex justify-between">
                <span>Soil Permeability</span>
                <span className="text-cyan-400">{soilPermeability}%</span>
              </label>
              <input type="range" min="0" max="100" value={soilPermeability} onChange={(e) => setSoilPermeability(Number(e.target.value))} className="w-full accent-cyan-500" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Drainage Condition</label>
              <select value={drainage} onChange={(e) => setDrainage(e.target.value)} className="w-full bg-slate-800/80 border border-white/10 rounded-lg p-2 text-white outline-none focus:border-cyan-500/50 transition-all">
                <option value="Good">Good</option>
                <option value="Moderate">Moderate</option>
                <option value="Poor">Poor</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Elevation Level</label>
              <select value={elevation} onChange={(e) => setElevation(e.target.value)} className="w-full bg-slate-800/80 border border-white/10 rounded-lg p-2 text-white outline-none focus:border-cyan-500/50 transition-all">
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          {/* Gauge */}
          <div className="flex flex-col items-center justify-center lg:col-span-1 border-y lg:border-y-0 lg:border-x border-white/10 py-6 lg:py-0">
            <div className="relative flex items-center justify-center w-64 h-64">
              {/* Background Circle */}
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle cx="128" cy="128" r={radius} stroke="rgba(255,255,255,0.05)" strokeWidth="16" fill="transparent" />
                <motion.circle 
                  cx="128" cy="128" r={radius} 
                  stroke={color} 
                  strokeWidth="16" 
                  fill="transparent" 
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset: offset, stroke: color }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  strokeLinecap="round"
                  style={{ filter: `drop-shadow(0 0 10px ${shadowColor})` }}
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <motion.span 
                  className="text-5xl font-black text-white"
                  animate={{ color: color }}
                  transition={{ duration: 0.8 }}
                >
                  {risk.toFixed(0)}<span className="text-2xl text-white">%</span>
                </motion.span>
                <span className="text-xs font-bold tracking-widest uppercase mt-1 text-gray-400">Risk Score</span>
              </div>
            </div>
            
            <motion.div 
              className="mt-6 px-6 py-2 rounded-full font-bold uppercase tracking-wider text-sm border"
              animate={{ 
                backgroundColor: `${color}15`, 
                borderColor: `${color}50`,
                color: color,
                boxShadow: `0 0 15px ${shadowColor}`
              }}
              transition={{ duration: 0.8 }}
            >
              {severity}
            </motion.div>
          </div>

          {/* Results Dashboard */}
          <div className="space-y-4 lg:col-span-1 flex flex-col justify-between">
            <div className="bg-slate-800/40 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Estimated Accumulation</div>
              <div className="text-2xl font-bold text-white">{accumulation} <span className="text-sm text-cyan-400">meters</span></div>
            </div>

            <div className="bg-slate-800/40 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Drainage Efficiency</div>
              <div className="text-2xl font-bold text-white">{efficiency}<span className="text-sm text-yellow-400">%</span></div>
            </div>

            <div className="bg-slate-800/40 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-semibold">Safety Status</div>
              <motion.div 
                className="text-xl font-bold"
                animate={{ color: color }}
                transition={{ duration: 0.8 }}
              >
                {safetyStatus}
              </motion.div>
            </div>

            <div className="bg-blue-900/20 rounded-xl p-4 border border-blue-500/20 mt-2 hover:border-blue-500/40 transition-all">
              <div className="flex items-start gap-3">
                <span className="text-blue-400 text-xl">🤖</span>
                <div>
                  <div className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-1">AI Insight</div>
                  <p className="text-xs text-blue-100 leading-snug">{insight}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default FloodPredictionMeter;
