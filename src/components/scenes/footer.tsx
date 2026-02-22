"use client";

import { Instagram, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-(--coffee) text-(--sand) py-20 px-6 relative overflow-hidden">

            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[150vw] md:w-[80vw] h-[50vh] bg-linear-to-t from-(--gold)/10 to-transparent rounded-t-full blur-3xl opacity-30 pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">

                <div className="col-span-1 md:col-span-2 space-y-6">
                    <h2 className="text-4xl font-serif tracking-tight text-(--cream)">
                        Serein.
                    </h2>
                    <p className="text-(--sand)/60 max-w-sm font-sans text-sm leading-relaxed">
                        Built with intention for those who seek clarity in a chaotic world. Your sanctuary for personal growth.
                    </p>
                    <div className="flex gap-4 pt-4">
                        <a href="#" className="p-2 bg-(--sand)/5 rounded-full hover:bg-(--gold)/20 transition-colors">
                            <Twitter size={20} />
                        </a>
                        <a href="#" className="p-2 bg-(--sand)/5 rounded-full hover:bg-(--gold)/20 transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="p-2 bg-(--sand)/5 rounded-full hover:bg-(--gold)/20 transition-colors">
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>

                <div className="space-y-6">
                    <h4 className="text-sm uppercase tracking-widest text-(--gold) font-bold">
                        Product
                    </h4>
                    <ul className="space-y-4 text-sm text-(--sand)/60 font-sans">
                        <li>
                            <a href="#" className="hover:text-(--gold) transition-colors">
                                Features
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-(--gold) transition-colors">
                                Methodology
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-(--gold) transition-colors">
                                Pricing
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-(--gold) transition-colors">
                                Manifesto
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="space-y-6">
                    <h4 className="text-sm uppercase tracking-widest text-(--gold) font-bold">
                        Legal
                    </h4>
                    <ul className="space-y-4 text-sm text-(--sand)/60 font-sans">
                        <li>
                            <a href="#" className="hover:text-(--gold) transition-colors">
                                Privacy Policy
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-(--gold) transition-colors">
                                Terms of Service
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-(--gold) transition-colors">
                                Cookie Policy
                            </a>
                        </li>
                    </ul>
                </div>

            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-(--sand)/10 flex flex-col md:flex-row justify-between items-center text-xs text-(--sand)/40 font-sans">
                <span>
                    &copy; {new Date().getFullYear()}
                </span>
                <span className="mt-2 md:mt-0 flex items-center gap-2">
                    <div className="w-2 h-2 bg-(--sage) rounded-full animate-pulse" />
                    System Operational
                </span>
            </div>

        </footer>
    );
};

export default Footer;
