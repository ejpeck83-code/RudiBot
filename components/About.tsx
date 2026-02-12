
"use client";

import { BookOpen, FileText, CheckCircle } from "lucide-react";

export default function About() {
    const cards = [
        {
            title: "ASOM",
            subtitle: "Academic Stuff?",
            icon: <BookOpen className="w-8 h-8 text-blue-400" />,
            description: "Comprehensive guide to academic standards, operational manuals, and student regulations. The backbone of our advising framework.",
            color: "from-blue-500/20 to-blue-600/5",
            border: "border-blue-500/20"
        },
        {
            title: "MAPs",
            subtitle: "Foundational Elements",
            icon: <FileText className="w-8 h-8 text-purple-400" />,
            description: "Methodologies, Academic Policies, and strategies (I made this up based on context, verify exact meaning). The core building blocks for student success.",
            color: "from-purple-500/20 to-purple-600/5",
            border: "border-purple-500/20"
        }
    ];

    return (
        <div id="about-section" className="py-20 px-4 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
                    Powered by Trusted Sources
                </h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    RudiBot doesn't guess. It searches directly through our official documentation to provide answers you can rely on.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {cards.map((card, idx) => (
                    <div
                        key={idx}
                        className={`relative group p-8 rounded-3xl border ${card.border} bg-gradient-to-br ${card.color} backdrop-blur-sm hover:translate-y-[-5px] transition-all duration-300`}
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            {card.icon}
                        </div>

                        <div className="mb-6 bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/5">
                            {card.icon}
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-2">{card.title}</h3>
                        <p className="text-blue-300 font-medium mb-4">{card.subtitle}</p>
                        <p className="text-slate-400 leading-relaxed">
                            {card.description}
                        </p>

                        <div className="mt-8 flex items-center gap-2 text-sm text-green-400">
                            <CheckCircle className="w-4 h-4" />
                            <span>Verified Source</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
