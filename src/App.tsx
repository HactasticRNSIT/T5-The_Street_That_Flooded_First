import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import FloodPredictionMeter from './components/FloodPredictionMeter';

const FloodMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = L.map(mapRef.current).setView([12.9716, 77.5946], 11);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const locations = [
      { name: "MG Road - HIGH Risk", lat: 12.9756, lng: 77.6050, color: "red" },
      { name: "Koramangala - HIGH Risk", lat: 12.9352, lng: 77.6245, color: "red" },
      { name: "Indiranagar - MEDIUM Risk", lat: 12.9784, lng: 77.6408, color: "yellow" },
      { name: "Whitefield - LOW Risk", lat: 12.9698, lng: 77.7499, color: "green" }
    ];

    locations.forEach(location => {
      L.circle([location.lat, location.lng], {
        color: location.color,
        fillColor: location.color,
        fillOpacity: 0.5,
        radius: 1500
      }).addTo(map).bindPopup(`<b>${location.name}</b>`);
    });

    return () => {
      map.remove();
    };
  }, []);

  return <div ref={mapRef} className="w-full h-full relative z-0" />;
};

interface RainDrop {
  id: number;
  x: number;
  delay: number;
  duration: number;
}

interface Stat {
  label: string;
  value: string;
  change: string;
  icon: string;
}

const FloodLandingPage: React.FC = () => {
  const [rainDrops, setRainDrops] = useState<RainDrop[]>([]);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const isStatsInView = useInView(statsRef, { once: true });

  useEffect(() => {
    const drops: RainDrop[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 2 + 1,
    }));
    setRainDrops(drops);
  }, []);

  const stats: Stat[] = [
    { label: 'Flood-Prone Streets', value: '2,847', change: '+12%', icon: '🛣️' },
    { label: 'Rainfall Intensity', value: '42mm/h', change: '+8%', icon: '🌧️' },
    { label: 'Drainage Efficiency', value: '67%', change: '-5%', icon: '⚡' },
    { label: 'High-Risk Zones', value: '156', change: '+15%', icon: '⚠️' },
  ];

  const insights = [
    {
      title: 'Poor Drainage Systems',
      description: 'Aging infrastructure and clogged drains reduce water flow capacity by up to 40%',
      risk: 'High',
      color: 'from-red-500 to-orange-500',
    },
    {
      title: 'Low Elevation Areas',
      description: 'Natural water accumulation in valleys and depressions creates persistent flood zones',
      risk: 'Critical',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'High Construction Density',
      description: 'Reduced permeable surfaces increase runoff by 60% in urban centers',
      risk: 'Medium',
      color: 'from-yellow-500 to-amber-500',
    },
  ];

  const floodZones = [
    { id: 1, name: 'Downtown District', x: 15, y: 20, size: 120, status: 'flood', pulse: true },
    { id: 2, name: 'Riverside Area', x: 60, y: 15, size: 140, status: 'flood', pulse: true },
    { id: 3, name: 'Industrial Zone', x: 35, y: 55, size: 100, status: 'rain', pulse: false },
    { id: 4, name: 'Suburban Area', x: 75, y: 60, size: 90, status: 'rain', pulse: false },
    { id: 5, name: 'East Side', x: 25, y: 75, size: 80, status: 'flood', pulse: true },
    { id: 6, name: 'Park District', x: 70, y: 35, size: 70, status: 'rain', pulse: false },
  ];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent" />
        
        {/* Floating Rain Effect */}
        {rainDrops.map((drop) => (
          <motion.div
            key={drop.id}
            className="absolute w-px h-12 bg-gradient-to-b from-blue-400/60 to-transparent"
            style={{ left: `${drop.x}%`, top: '-48px' }}
            animate={{ y: ['0vh', '110vh'] }}
            transition={{
              duration: drop.duration,
              repeat: Infinity,
              delay: drop.delay,
              ease: 'linear',
            }}
          />
        ))}

        {/* Glowing Orbs */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              width: '400px',
              height: '400px',
              background: i === 0 ? 'rgba(59, 130, 246, 0.15)' : i === 1 ? 'rgba(139, 92, 246, 0.15)' : 'rgba(6, 182, 212, 0.15)',
              left: `${20 + i * 30}%`,
              top: `${30 + i * 20}%`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="relative z-50 border-b border-white/10 backdrop-blur-md bg-slate-950/50"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-2xl">💧</div>
            <span className="text-xl font-bold text-white">The Street That Flooded First</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Features</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Data</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Insights</a>
            <button className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/50">
              Sign In
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight mt-8">
            The Street That
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
              Flooded First
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Discover why certain streets flood before others using advanced AI analysis.
            <br />
            Predict, prevent, and protect urban communities from flood disasters.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold text-lg shadow-2xl shadow-blue-500/50 transition-all flex items-center gap-2"
            >
              🔍 Analyze Flood Risk
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold text-lg border border-white/20 transition-all flex items-center gap-2"
            >
              🗺️ Explore Flood Map
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 50 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{stat.icon}</span>
                  <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                    stat.change.startsWith('+') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Interactive Heatmap Preview */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Interactive Flood Heatmap
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Real-time visualization of flood risk across the city
          </p>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all" />
            <div className="relative bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 transition-all">
              {/* Map Area */}
              <div className="relative h-[500px] bg-slate-800/30 rounded-2xl overflow-hidden border border-white/5 isolate">
                <FloodMap />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Flood Prediction Meter Calculator */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <FloodPredictionMeter />
        </motion.div>
      </section>

      {/* AI Insights */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            AI-Powered Insights
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Understanding the root causes of urban flooding
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${insight.color} opacity-10 rounded-2xl blur-xl group-hover:opacity-20 transition-all`} />
                <div className="relative bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 h-full hover:border-white/30 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">{insight.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${insight.color} text-white`}>
                      {insight.risk}
                    </span>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{insight.description}</p>
                  <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${insight.color}`} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Dashboard Preview */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Smart City Dashboard
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Monitor and analyze flood patterns in real-time
          </p>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all" />
            <div className="relative bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-cyan-500/50 transition-all">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Mock Dashboard Elements */}
                <div className="space-y-4">
                  <div className="bg-slate-800/50 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400 text-sm">Water Level</span>
                      <span className="text-cyan-400 font-bold">High</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '75%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-800/50 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400 text-sm">Drainage Capacity</span>
                      <span className="text-yellow-400 font-bold">Medium</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '60%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.7 }}
                        className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-800/50 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400 text-sm">Alert Status</span>
                      <span className="text-red-400 font-bold">Critical</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '90%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.9 }}
                        className="h-full bg-gradient-to-r from-red-500 to-pink-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800/50 rounded-xl p-6 border border-white/10">
                  <h4 className="text-white font-bold mb-4">Recent Alerts</h4>
                  <div className="space-y-3">
                    {['Main Street - High Risk', 'Park Avenue - Medium Risk', 'River Road - Critical'].map((alert, i) => (
                      <motion.div
                        key={alert}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg hover:bg-slate-900/80 transition-all cursor-pointer"
                      >
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-gray-300 text-sm">{alert}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-all" />
          <div className="relative bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Predict Floods?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join cities worldwide using AI to prevent flood disasters and protect communities
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-white text-blue-600 font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
              >
                Get Started Free
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-bold text-lg border-2 border-white hover:bg-white/20 transition-all"
              >
                Schedule Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-xl">💧</div>
                <span className="font-bold text-white">FloodFirst</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered flood prediction for smart cities
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
            © 2024 The Street That Flooded First. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FloodLandingPage;
