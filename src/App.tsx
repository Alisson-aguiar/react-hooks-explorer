import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HookCard from './components/HookCard';
import DemoSection from './components/DemoSection';
import ScrollToTop from './components/ScrollToTop';
import { hooksData } from './data/hooksData';
import { Sparkles, Zap, BookOpen, Code2 } from 'lucide-react';

const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-950">
            <Header />

            <main className="container mx-auto px-4 py-16">
                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    {[
                        { icon: Code2, label: 'Hooks', value: '8', color: 'purple' },
                        { icon: BookOpen, label: 'Exemplos', value: '20+', color: 'blue' },
                        { icon: Zap, label: 'Categorias', value: '6', color: 'cyan' },
                        { icon: Sparkles, label: 'Demos', value: '8', color: 'violet' },
                    ].map((stat, index) => (
                        <div key={index} className="glass-effect rounded-2xl p-6 text-center card-hover">
                            <stat.icon className={`mx-auto mb-3 text-${stat.color}-400`} size={24} />
                            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-400">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Hooks Grid */}
                <section className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            <span className="gradient-text">Hooks Essenciais</span>
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Explore os hooks mais importantes do React, desde os fundamentais até os avançados,
                            com exemplos práticos e casos de uso reais.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {hooksData.map((hook, index) => (
                            <HookCard key={hook.name} hook={hook} index={index} />
                        ))}
                    </div>
                </section>

                {/* Interactive Demo Section */}
                <DemoSection />
            </main>

            <Footer />
            <ScrollToTop />
        </div>
    );
};

export default App;