import { Github, Linkedin, Mail, Phone, MapPin, GraduationCap } from 'lucide-react';

export default function Footer({ personal }) {
    return (
        <footer id="contact" className="bg-[#0a0a0a] border-t border-gray-800 py-12 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {/* Brand & Bio */}
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-bold text-[#E50914] font-display mb-4">ARYA</h3>
                        <p className="text-[#808080] text-sm leading-relaxed mb-4">
                            {personal.title} passionate about building intelligent systems and solving complex problems with data and AI.
                        </p>
                        <div className="flex items-center gap-2 text-[#808080] text-sm">
                            <GraduationCap size={16} />
                            <span>{personal.education.degree}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#808080] text-sm mt-1">
                            <MapPin size={16} />
                            <span>{personal.education.institution}</span>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="md:col-span-1">
                        <h4 className="text-white font-semibold mb-4">Contact</h4>
                        <div className="space-y-3">
                            <a
                                href={`mailto:${personal.email}`}
                                className="flex items-center gap-3 text-[#b3b3b3] hover:text-white transition-colors"
                            >
                                <Mail size={18} className="text-[#E50914]" />
                                <span className="text-sm">{personal.email}</span>
                            </a>
                            <a
                                href={`tel:${personal.phone}`}
                                className="flex items-center gap-3 text-[#b3b3b3] hover:text-white transition-colors"
                            >
                                <Phone size={18} className="text-[#E50914]" />
                                <span className="text-sm">{personal.phone}</span>
                            </a>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="md:col-span-1">
                        <h4 className="text-white font-semibold mb-4">Connect</h4>
                        <div className="flex gap-4">
                            <a
                                href={personal.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-[#232323] rounded-full flex items-center justify-center hover:bg-[#E50914] transition-colors group"
                                aria-label="GitHub"
                            >
                                <Github size={20} className="text-white" />
                            </a>
                            <a
                                href={personal.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-[#232323] rounded-full flex items-center justify-center hover:bg-[#0077b5] transition-colors group"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={20} className="text-white" />
                            </a>
                            <a
                                href={`mailto:${personal.email}`}
                                className="w-10 h-10 bg-[#232323] rounded-full flex items-center justify-center hover:bg-[#E50914] transition-colors group"
                                aria-label="Email"
                            >
                                <Mail size={20} className="text-white" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[#808080] text-sm">
                        © {new Date().getFullYear()} {personal.name}. All rights reserved.
                    </p>
                    <p className="text-[#808080] text-sm">
                        Built with React, Tailwind CSS & ❤️
                    </p>
                </div>
            </div>
        </footer>
    );
}
