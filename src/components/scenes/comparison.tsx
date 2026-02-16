"use client";

import { Check, X } from "lucide-react";

const Comparison = () => {
    return (
        <section className="bg-(--cream) px-6 py-24 border-t border-(--coffee)/5">
            <div className="max-w-4xl mx-auto space-y-16">

                <div className="text-center space-y-4">
                    <span className="text-xs uppercase tracking-widest text-(--brown)/60 font-bold">Why Serein?</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-(--coffee)">
                        The Difference is in the Design.
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-(--coffee)/10">
                                <th className="py-6 px-4 font-serif text-lg text-(--coffee) w-1/3">Feature</th>
                                <th className="py-6 px-4 font-serif text-lg text-(--coffee)/40 w-1/3 text-center">Standard Apps</th>
                                <th className="py-6 px-4 font-serif text-lg text-(--gold) w-1/3 text-center bg-(--sand) rounded-t-xl">Serein</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { name: "Focus", standard: "Streaks & Guilt", serein: "Continuity & Flow" },
                                { name: "Science", standard: "Gamification", serein: "Behavioral Psychology" },
                                { name: "Design", standard: "Cluttered UI", serein: "Minimalist Sanctuary" },
                                { name: "Reflection", standard: "None", serein: "Integrated Journaling" },
                                { name: "Privacy", standard: "Ads & Selling Data", serein: "Encrypted & Private" },
                            ].map((row, i) => (
                                <tr key={i} className="border-b border-(--coffee)/5 hover:bg-(--white)/50 transition-colors">
                                    <td className="py-6 px-4 font-sans text-(--coffee) font-medium">{row.name}</td>
                                    <td className="py-6 px-4 text-center text-(--coffee)/40 font-sans text-sm">{row.standard}</td>
                                    <td className="py-6 px-4 text-center text-(--coffee) font-sans font-bold bg-(--sand) text-sm border-l border-r border-(--coffee)/5">
                                        {row.serein}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </section>
    );
};

export default Comparison;
