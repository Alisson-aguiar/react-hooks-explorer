import React from 'react';
import { Heart, Code2, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="relative mt-20">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Code2 className="text-purple-400" size={24} />
                            <span className="text-lg font-bold text-white">React Hooks Explorer</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Um guia interativo para dominar React Hooks com exemplos práticos.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="https://react.dev" target="_blank" rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-purple-400 transition-colors text-sm flex items-center gap-1">
                                    Documentação React
                                    <ExternalLink size={12} />
                                </a>
                            </li>
                            <li>
                                <a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-purple-400 transition-colors text-sm flex items-center gap-1">
                                    TypeScript
                                    <ExternalLink size={12} />
                                </a>
                            </li>
                            <li>
                                <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-purple-400 transition-colors text-sm flex items-center gap-1">
                                    Tailwind CSS
                                    <ExternalLink size={12} />
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Contato</h4>
                        <div className="space-y-3">
                            <a
                                href="https://github.com/Alisson-aguiar"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                                <span className="text-sm">Alisson-aguiar</span>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/alisson-aguiars2k/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                                <span className="text-sm">Alisson Aguiar</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                        Feito com <Heart size={16} className="text-red-400 fill-red-400" /> por Alisson Aguiar
                    </p>
                    <p className="text-gray-600 text-sm">
                        © {new Date().getFullYear()} Todos os direitos reservados
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;