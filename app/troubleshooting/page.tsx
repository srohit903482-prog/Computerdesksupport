import Link from 'next/link';

export default function TroubleshootingPage() {
    return (
        <main>
            {/* Hero Section */}
            <section className="section-padding bg-gradient-to-br from-soft-blue via-soft-white to-warm-gray">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold text-professional-navy mb-6">Computer Troubleshooting Guide</h1>
                        <p className="text-xl text-medium-gray mb-8 leading-relaxed">
                            Comprehensive solutions for common computer problems. Step-by-step guidance to fix connectivity issues, performance problems, error messages, and software conflicts for all major computer brands.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            {[
                                { icon: "wifi", title: "Connectivity", desc: "Wi-Fi & Network", color: "medium-blue" },
                                { icon: "tachometer-alt", title: "Performance", desc: "Speed & System Optimization", color: "accent-sage" },
                                { icon: "exclamation-triangle", title: "Error Codes", desc: "System Messages & Alerts", color: "accent-teal" },
                                { icon: "cogs", title: "Software", desc: "Drivers & Applications", color: "professional-navy" }
                            ].map((item, i) => (
                                <div key={i} className="bg-white p-4 rounded-xl card-shadow text-center">
                                    <div className={`bg-${item.color} text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                                        <i className={`fas fa-${item.icon}`}></i>
                                    </div>
                                    <h3 className="font-semibold text-professional-navy">{item.title}</h3>
                                    <p className="text-sm text-medium-gray mt-1">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                        <a href="tel:9034821319" className="bg-professional-navy md:inline-flex hover:bg-medium-blue text-white px-8 py-4 rounded-xl font-semibold hover-lift floating-action items-center gap-3">
                            <i className="fas fa-headset"></i>
                            <span className='mx-4'>Expert Help? Call 903-482-1319</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Quick Solutions */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-professional-navy text-center mb-12">Quick Fix Solutions</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Computer Won't Start */}
                        <div className="bg-soft-blue rounded-xl p-6 card-shadow">
                            <div className="flex items-center mb-4">
                                <div className="bg-medium-blue text-white w-10 h-10 rounded-full flex items-center justify-center mr-3">
                                    <i className="fas fa-power-off"></i>
                                </div>
                                <h3 className="text-xl font-bold text-professional-navy">Computer Won't Start</h3>
                            </div>
                            <p className="text-medium-gray mb-4">Complete step-by-step guide when your computer won't power on or boot properly.</p>
                            <div className="space-y-3">
                                {[
                                    { title: "Check Power Supply", desc: "Ensure the power cable is securely connected. For laptops, check battery charge and try a different charger if available." },
                                    { title: "Check Display", desc: "Make sure the monitor is powered on (for desktops). Increase brightness on laptops and check for loose display cables." },
                                    { title: "Restart & Reset", desc: "Hold the power button for 10–15 seconds to force shutdown, then restart. Disconnect external devices before rebooting." },
                                    { title: "Startup Repair", desc: "Boot into recovery mode and run Startup Repair. If needed, restore the system to a previous working point." }
                                ].map((step, i) => (
                                    <div key={i} className="flex items-start">
                                        <span className="bg-medium-blue text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">{i + 1}</span>
                                        <div>
                                            <strong className="text-professional-navy">{step.title}:</strong>
                                            <p className="text-medium-gray text-sm">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Slow Performance */}
                        <div className="bg-warm-gray rounded-xl p-6 card-shadow">
                            <div className="flex items-center mb-4">
                                <div className="bg-accent-sage text-white w-10 h-10 rounded-full flex items-center justify-center mr-3">
                                    <i className="fas fa-tachometer-alt"></i>
                                </div>
                                <h3 className="text-xl font-bold text-professional-navy">Slow Performance Solutions</h3>
                            </div>
                            <p className="text-medium-gray mb-4">How to improve system speed and prevent freezing issues.</p>
                            <div className="space-y-3">
                                {[
                                    { title: "Disable Startup Programs", desc: "Open Task Manager → Startup → Disable unnecessary apps." },
                                    { title: "Free Up Storage", desc: "Delete temporary files, uninstall unused software, and ensure at least 20% free disk space." },
                                    { title: "Scan for Malware", desc: "Run a full antivirus scan to remove threats affecting performance." },
                                    { title: "Upgrade Hardware", desc: "Consider upgrading to SSD or adding more RAM for significant speed improvement." }
                                ].map((step, i) => (
                                    <div key={i} className="flex items-start">
                                        <span className="bg-accent-sage text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">{i + 1}</span>
                                        <div>
                                            <strong className="text-professional-navy">{step.title}:</strong>
                                            <p className="text-medium-gray text-sm">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Connectivity Issues */}
            <section id="connectivity" className="section-padding bg-soft-white">
                <div className="container mx-auto px-6">
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-professional-navy mb-6 flex items-center">
                            <div className="bg-medium-blue text-white w-8 h-8 rounded-full flex items-center justify-center mr-3">
                                <i className="fas fa-wifi text-sm"></i>
                            </div>
                            Connectivity Issues
                        </h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-white rounded-xl p-6 card-shadow">
                                <h4 className="text-lg font-bold text-professional-navy mb-4">Wi-Fi Connection Problems</h4>
                                <div className="space-y-3">
                                    {[
                                        { title: "Router Check", desc: "Restart router, ensure 2.4GHz/5GHz compatibility, verify correct password." },
                                        { title: "Network Troubleshooter", desc: "Run built-in network troubleshooter in system settings." },
                                        { title: "IP Address Issues", desc: "Reset network settings, renew IP address, or set a static IP if required." }
                                    ].map((item, i) => (
                                        <div key={i} className="border-l-4 border-medium-blue pl-4">
                                            <strong className="text-professional-navy">{item.title}:</strong>
                                            <p className="text-medium-gray text-sm mt-1">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-6 card-shadow">
                                <h4 className="text-lg font-bold text-professional-navy mb-4">USB & Peripheral Problems</h4>
                                <div className="space-y-3">
                                    {[
                                        { title: "Cable & Port Issues", desc: "Try different USB ports, test another cable, and avoid long extension cables." },
                                        { title: "Driver Recognition", desc: "Uninstall old drivers, install updated drivers from the manufacturer's website, and restart the computer." },
                                        { title: "Device Conflicts", desc: "Check Device Manager for warning signs and update USB or chipset drivers." }
                                    ].map((item, i) => (
                                        <div key={i} className="border-l-4 border-medium-blue pl-4">
                                            <strong className="text-professional-navy">{item.title}:</strong>
                                            <p className="text-medium-gray text-sm mt-1">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Error Messages & System Crashes */}
                    <div id="errors" className="mb-12">
                        <h3 className="text-2xl font-bold text-professional-navy mb-6 flex items-center">
                            <div className="bg-accent-teal text-white w-8 h-8 rounded-full flex items-center justify-center mr-3">
                                <i className="fas fa-exclamation-triangle text-sm"></i>
                            </div>
                            Error Messages & System Crashes
                        </h3>
                        <div className="bg-white rounded-xl p-6 card-shadow">
                            <h4 className="text-lg font-bold text-professional-navy mb-4">Blue Screen (BSOD)</h4>
                            <div className="space-y-3">
                                {[
                                    { title: "Note Error Code", desc: "Write down the error message for accurate diagnosis." },
                                    { title: "Update Drivers", desc: "Outdated drivers are a common cause of system crashes." },
                                    { title: "Run System Scan", desc: "Use built-in system file checker tools to repair corrupted files." },
                                    { title: "Hardware Check", desc: "Test RAM and hard drive for possible hardware failure." }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start">
                                        <span className="bg-accent-teal text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">{i + 1}</span>
                                        <div>
                                            <strong className="text-professional-navy">{item.title}:</strong>
                                            <p className="text-medium-gray text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Software & Application Issues */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-professional-navy mb-6 flex items-center">
                            <div className="bg-professional-navy text-white w-8 h-8 rounded-full flex items-center justify-center mr-3">
                                <i className="fas fa-cogs text-sm"></i>
                            </div>
                            Software & Application Issues
                        </h3>
                        <div className="bg-white rounded-xl p-6 card-shadow">
                            <h4 className="text-lg font-bold text-professional-navy mb-4">Application Not Opening</h4>
                            <div className="space-y-3">
                                {[
                                    { title: "Restart Computer", desc: "A simple reboot often resolves temporary glitches." },
                                    { title: "Reinstall Application", desc: "Uninstall and install the latest version." },
                                    { title: "Compatibility Mode", desc: "Run older software in compatibility mode." },
                                    { title: "Update Operating System", desc: "Install latest updates to fix bugs and improve stability." }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start">
                                        <span className="bg-professional-navy text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3 flex-shrink-0">{i + 1}</span>
                                        <div>
                                            <strong className="text-professional-navy">{item.title}:</strong>
                                            <p className="text-medium-gray text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand Specific Resources */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-professional-navy text-center mb-12">Brand-Specific Resources</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Link href="/support/hp" className="block bg-soft-blue rounded-xl p-6 card-shadow hover-lift">
                            <div className="flex items-center gap-4 mb-4">
                                <i className="fas fa-laptop text-2xl text-blue-600"></i>
                                <h3 className="font-bold text-lg text-professional-navy">HP Support</h3>
                            </div>
                            <p className="text-sm text-medium-gray mb-4">Specialized solutions for HP Pavilion, Envy, Spectre, ProBook, EliteBook, and Omen computer series.</p>
                            <span className="text-[#0096D6] font-semibold text-sm">View Guide →</span>
                        </Link>

                        <Link href="/support/dell" className="block bg-soft-blue rounded-xl p-6 card-shadow hover-lift">
                            <div className="flex items-center gap-4 mb-4">
                                <i className="fas fa-laptop text-2xl text-blue-800"></i>
                                <h3 className="font-bold text-lg text-professional-navy">Dell Support</h3>
                            </div>
                            <p className="text-sm text-medium-gray mb-4">Expert help for Inspiron, XPS, Vostro, Latitude, OptiPlex, and Alienware systems.</p>
                            <span className="text-[#0096D6] font-semibold text-sm">View Guide →</span>
                        </Link>

                        <Link href="/support/lenovo" className="block bg-soft-blue rounded-xl p-6 card-shadow hover-lift">
                            <div className="flex items-center gap-4 mb-4">
                                <i className="fas fa-laptop text-2xl text-red-600"></i>
                                <h3 className="font-bold text-lg text-professional-navy">Lenovo Support</h3>
                            </div>
                            <p className="text-sm text-medium-gray mb-4">Technical assistance for ThinkPad, IdeaPad, Legion, Yoga, ThinkCentre, and ThinkStation computers.</p>
                            <span className="text-[#0096D6] font-semibold text-sm">View Guide →</span>
                        </Link>
                    </div>
                    
                    <div className="text-center mt-12">
                        <a href="tel:9034821319" className="inline-flex items-center gap-3 bg-professional-navy hover:bg-medium-blue text-white px-8 py-4 rounded-xl font-semibold hover-lift floating-action">
                            <i className="fas fa-phone-alt"></i>
                            Need Expert Help? Call 903-482-1319
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
