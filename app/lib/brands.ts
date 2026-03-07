
export interface BrandData {
    name: string;
    fullName: string;
    slug: string;
    logo: string;
    color:string;
    border:string;
    computerImage: string;
    description: string;
    heroGradient: string;
    series: string[];
    commonIssues: { title: string; description: string; icon: string }[];
}

export const brandsData: Record<string, BrandData> = {
    hp: {
        name: "HP",
        fullName: "HP (Hewlett-Packard)",
        slug: "hp",
        logo: "/images/hp-logo.png",
        color:"#0096d6",
        border:"#0096d6",
        computerImage: "/images/hp-computer.png",
        description: "Specialized technical assistance for all HP laptop and desktop models. We resolve system errors, driver issues, hardware failures, and performance problems.",
        heroGradient: "from-blue-50 to-white",
        series: ["HP Pavilion Series", "HP Envy Series", "HP Spectre Series", "HP ProBook Series", "HP EliteBook Series", "HP Omen Series"],
        commonIssues: [
            { 
                title: "🌐 Connectivity Problems", 
                description: "Wi-Fi connection errors, frequent network drops, Bluetooth issues, and 'No Internet' problems.\n• Wireless network configuration\n• Ethernet and LAN setup\n• Bluetooth device pairing issues\n• HP Support Assistant network diagnostics", 
                icon: "fa-wifi" 
            },
            { 
                title: "🐢 Performance & Display Issues", 
                description: "Slow performance, freezing, overheating, screen flickering, or display not turning on.\n• Startup optimization and system cleanup\n• Overheating and fan troubleshooting\n• Graphics driver updates\n• Display and resolution configuration", 
                icon: "fa-tachometer-alt" 
            },
            { 
                title: "⚠ Error Messages & Startup Problems", 
                description: "Blue Screen (BSOD), boot failures, automatic repair loops, and system crashes.\n• Error code diagnosis and resolution\n• BIOS reset and firmware updates\n• Windows recovery and system restore\n• Hardware diagnostics testing", 
                icon: "fa-exclamation-triangle" 
            },
            { 
                title: "🧩 Driver & Software Issues", 
                description: "Driver installation failures, software conflicts, and compatibility problems.\n• HP driver installation and updates\n• HP Support Assistant troubleshooting\n• Microsoft Office & email setup issues\n• Operating system compatibility fixes", 
                icon: "fa-cog" 
            },
        ]
    },
    
    dell: {
        name: "Dell",
        fullName: "Dell",
        slug: "dell",
        logo: "/images/dell-logo.png",
        color:"#007DB8",
        border:"#007DB8",
        computerImage: "/images/dell-computer.png",
        description: "Expert technical assistance for all Dell laptop and desktop models. Fast, reliable solutions for home users, businesses, and gaming systems.",
        heroGradient: "from-blue-50 to-white",
        series: ["Inspiron Series", "XPS Series", "Vostro Series", "Latitude Series", "OptiPlex Series", "Alienware Series"],
        commonIssues: [
            { 
                title: "🌐 Connectivity Problems", 
                description: "Wi-Fi setup issues, network drops, Ethernet connection failures, and 'No Internet' errors.\n• Wireless network configuration\n• Ethernet and LAN connectivity setup\n• Bluetooth device connection troubleshooting\n• Network driver installation and updates", 
                icon: "fa-wifi" 
            },
            { 
                title: "🐢 Performance & Hardware Issues", 
                description: "Slow performance, system freezing, overheating, unusual noises, or hardware failures.\n• Startup optimization and system cleanup\n• RAM and SSD upgrade support\n• Overheating and fan issue resolution\n• Hard drive and motherboard diagnostics", 
                icon: "fa-microchip" 
            },
            { 
                title: "⚠ Error Messages & Startup Problems", 
                description: "Dell error codes, Blue Screen (BSOD), boot failures, and system crash issues.\n• Error code diagnosis and resolution\n• BIOS reset and firmware updates\n• Windows recovery and startup repair\n• Hardware diagnostic testing", 
                icon: "fa-exclamation-circle" 
            },
            { 
                title: "🧩 Driver & Software Issues", 
                description: "Driver installation failures, software conflicts, and compatibility problems.\n• Dell driver installation and updates\n• Dell SupportAssist troubleshooting\n• Microsoft Office & email setup issues\n• Operating system compatibility fixes", 
                icon: "fa-download" 
            },
        ]
    },
    lenovo: {
        name: "Lenovo",
        fullName: "Lenovo",
        slug: "lenovo",
        color:"#E2231A",
        border:"#E2231A",
        logo: "/images/lenovo-logo.png",
        computerImage: "/images/lenovo-computer.png",
        description: "Professional technical assistance for all Lenovo laptop and desktop models. Reliable support for ThinkPad, IdeaPad, Legion, Yoga, and ThinkCentre series.",
        heroGradient: "from-red-50 to-white",
        series: ["ThinkPad Series", "IdeaPad Series", "Legion Series", "Yoga Series", "ThinkCentre Series", "ThinkStation Series"],
        commonIssues: [
            { 
                title: "🌐 Connectivity Problems", 
                description: "Wi-Fi setup issues, frequent network drops, Ethernet failures, and Bluetooth connection errors.\n• Wireless network configuration\n• LAN and Ethernet connectivity setup\n• Bluetooth device troubleshooting\n• Network driver updates and resets", 
                icon: "fa-network-wired" 
            },
            { 
                title: "🐢 Performance & System Issues", 
                description: "Slow performance, freezing, overheating, battery drain, or unexpected shutdowns.\n• Startup optimization and system cleanup\n• Lenovo Vantage troubleshooting\n• Battery health diagnostics\n• Cooling fan and overheating fixes", 
                icon: "fa-battery-half" 
            },
            { 
                title: "⚠ Error Messages & Startup Problems", 
                description: "Boot failures, blue screen (BSOD), automatic repair loops, and system crashes.\n• Error code diagnosis and resolution\n• BIOS reset and firmware updates\n• Windows recovery and system restore\n• Hardware diagnostics testing", 
                icon: "fa-bug" 
            },
            { 
                title: "🧩 Driver & Software Issues", 
                description: "Driver installation failures, software conflicts, and compatibility problems.\n• Lenovo driver installation and updates\n• Lenovo Vantage setup and troubleshooting\n• Microsoft Office & email configuration\n• Operating system compatibility fixes", 
                icon: "fa-tools" 
            },
        ]
    }
};
