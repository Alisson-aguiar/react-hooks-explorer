import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Code2, Zap, Star } from 'lucide-react';
import type { HookData } from '../data/hooksData';

interface HookCardProps {
    hook: HookData;
    index: number;
}

const categoryColors = {
    state: 'from-emerald-500 to-teal-500',
    effect: 'from-blue-500 to-indigo-500',
    context: 'from-purple-500 to-pink-500',
    ref: 'from-orange-500 to-red-500',
    performance: 'from-cyan-500 to-blue-500',
    custom: 'from-violet-500 to-purple-500'
};

const difficultyIcons = {
    beginner: '🟢',
    intermediate: '🟡',
    advanced: '🔴'
};

const HookCard: React.FC<HookCardProps> = ({ hook, index }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            className="relative group animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />

            <div className="relative glass-effect rounded-2xl p-6 card-hover">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl bg-gradient-to-r ${categoryColors[hook.category]}`}>
                            <Code2 size={20} className="text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">{hook.name}</h3>
                            <span className="text-sm text-gray-400 flex items-center gap-1 mt-1">
                                <Zap size={14} />
                                {hook.category}
                                <span className="ml-2" title={hook.difficulty}>
                                    {difficultyIcons[hook.difficulty]}
                                </span>
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                        {isExpanded ? (
                            <ChevronUp size={20} className="text-gray-400" />
                        ) : (
                            <ChevronDown size={20} className="text-gray-400" />
                        )}
                    </button>
                </div>

                <p className="text-gray-300 mb-4">{hook.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 text-sm rounded-full bg-purple-500/20 text-purple-300">
                        {hook.usage}
                    </span>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="mt-4 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2 mb-3">
                            <Star size={16} className="text-yellow-400" />
                            <span className="text-sm font-semibold text-gray-400">Exemplo Prático</span>
                        </div>
                        <pre className="bg-gray-900/50 rounded-xl p-4 overflow-x-auto border border-white/5">
                            <code className="text-sm text-green-400 font-mono">
                                {hook.example}
                            </code>
                        </pre>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HookCard;