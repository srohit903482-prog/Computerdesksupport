import Link from "next/link";
import Image from "next/image";
import TrustedBrands from "@/components/TrustedBrands";
import CustomerTestimonials from "@/components/CustomerTestimonials";
import ProfessionalHelp from "@/components/ProfessionalHelp";
import PrinterSelection from "@/components/PrinterSelection";
import TrustBadges from "@/components/TrustBadges";

export default function Home() {
  return (
    <main>
      {/* Professional Hero Section */}
      <section className="relative bg-gradient-to-br from-soft-blue via-soft-white to-warm-gray overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd' fillOpacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%23000000'/%3E%3C/g%3E%3C/svg%3E")`
            }}
          ></div>
        </div>
        <div className="relative container mx-auto px-6 py-20 md:py-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-professional-navy mb-6 leading-tight">
              Professional Computer
              <br />
              <span className="text-[#0096D6]">Technical Support</span>
            </h1>
            <p className="text-lg md:text-xl text-medium-gray max-w-2xl mx-auto mb-12 leading-relaxed">
              Expert troubleshooting and technical solutions for HP, Dell, Lenovo, and all major computer
              brands. Certified technicians ready to resolve your computer issues quickly and professionally.
            </p>

            {/* Professional Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              {/* Phone Support */}
              <div className="bg-white p-6 rounded-xl shadow-md card-shadow hover-lift text-center border-t-4 border-blue-600">
                <div className="h-16 flex items-center justify-center mb-4">
                  <Image
                    src="/images/hp-logo.png"
                    alt="HP"
                    width={180}
                    height={180}
                    className="max-h-14 w-auto object-contain"
                  />
                </div>
                <h3 className="font-bold text-lg mb-2">HP Support</h3>
                <p className="text-sm text-gray-600 mb-4">Pavilion, Envy, Spectre, ProBook, EliteBook, Omen</p>
                <Link
                  href="/support/hp"
                  className="block w-full bg-medium-blue hover:bg-[#0096D6] text-white text-center py-3  rounded-lg font-semibold smooth-transition"
                >
                  Get Support
                </Link>
              </div>

              {/* Dell Card */}
              <div className="bg-white p-6 rounded-xl shadow-md card-shadow hover-lift text-center border-t-4 border-blue-800">
                <div className="h-16 flex items-center justify-center mb-4">
                  <Image
                    src="/images/dell-logo.png"
                    alt="Dell"
                    width={150}
                    height={150}
                    className="max-h-12 w-auto object-contain"
                  />
                </div>
                <h3 className="font-bold text-lg mb-2">Dell Support</h3>
                <p className="text-sm text-gray-600 mb-4">Inspiron, XPS, Vostro, Latitude, OptiPlex, Alienware</p>
                <Link
                  href="/support/dell"
                  className="block w-full bg-medium-blue hover:bg-[#0D2EA0] text-white text-center py-3 rounded-lg font-semibold smooth-transition"
                >
                  Get Support
                </Link>
              </div>

              {/* Lenovo Card */}
              <div className="bg-white p-6 rounded-xl shadow-md card-shadow hover-lift text-center border-t-4 border-red-600">
                <div className="h-16 flex items-center justify-center mb-4">
                  <Image
                    src="/images/lenovo-logo.png"
                    alt="Lenovo"
                    width={150}
                    height={150}
                    className="max-h-12 w-auto object-contain"
                  />
                </div>
                <h3 className="font-bold text-lg mb-2">Lenovo Support</h3>
                <p className="text-sm text-gray-600 mb-4">ThinkPad, IdeaPad, Legion, Yoga, ThinkCentre, ThinkStation</p>
                <Link
                  href="/support/lenovo"
                  className="block w-full bg-medium-blue hover:bg-[#CC0000] text-white text-center py-3 rounded-lg font-semibold smooth-transition"
                >
                  Get Support
                </Link>
              </div>
            </div>


          </div>
        </div>
      </section>
      
      {/* Trust Badges */}
      <TrustBadges />
      
      {/* Computer Solution Section  */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-professional-navy mb-4">
              Get Expert Solutions
            </h2>
            <p className="text-lg text-medium-gray max-w-2xl mx-auto">
              Professional services covering every aspect of computer support and maintenance
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "fas fa-desktop", title: "Compatible Computers", desc: "Full support for all computer brands and models (Desktop & Laptop)" },
              { icon: "fas fa-wifi", title: "Network & Wi-Fi Setup", desc: "Setup and configuration for secure internet and wireless connectivity" },
              { icon: "fas fa-cog", title: "Computer Setup & Installation", desc: "Professional installation of operating systems, drivers, and essential software" },
              { icon: "fas fa-wrench", title: "Hardware Issues", desc: "Troubleshooting and repair for motherboard, RAM, hard drive, and other components" },
              { icon: "fas fa-laptop-code", title: "Software Support", desc: "Virus removal, software installation, updates, and system optimization" },
              { icon: "fas fa-database", title: "Data Recovery & Backup", desc: "Secure data recovery and reliable backup solutions" },
              { icon: "fas fa-cloud", title: "Cloud Services", desc: "Cloud storage setup and synchronization for seamless access anywhere" },
              { icon: "fas fa-arrow-up", title: "Upgrade & Compatibility", desc: "Expert advice on hardware upgrades and software compatibility" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md hover-lift border border-gray-200">
                <div className="bg-medium-blue text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <i className={`${item.icon} text-lg`}></i>
                </div>
                <h3 className="font-bold text-lg mb-2 text-professional-navy">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Remote Support Section */}
      <section id="remote" className="section-padding bg-soft-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Column */}
            <div className="rounded-2xl overflow-hidden card-shadow image-hover relative h-80 md:h-96">
              <Image
                src="/images/remote-technical-support.jpg"
                alt="Remote technical support"
                fill
                className="object-cover"
              />
            </div>
            {/* Content Column */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-professional-navy mb-4">
                  Remote <span className="text-[#0096D6]">Technical Support</span>
                </h2>
                <p className="text-lg text-medium-gray leading-relaxed">
                  Get immediate assistance for your computer issues without leaving your home or office. Our
                  certified technicians provide secure remote connections to diagnose and resolve most computer
                  problems quickly and efficiently.
                </p>
              </div>
              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {[
                  "Instant connection with certified technicians",
                  "Secure remote access with your permission",
                  "Operating system installation and configuration",
                  "Software installation & troubleshooting (MS Office, Email, etc.)",
                  "Virus and malware removal",
                  "Network & Wi-Fi setup and troubleshooting",
                  "System performance optimization",
                  "Driver installation and updates"
                ].map((item, index) => (
                  <div key={index} className="flex items-start p-4 bg-white rounded-lg card-shadow">
                    <div className="bg-accent-teal text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <i className="fas fa-check text-sm"></i>
                    </div>
                    <span className="text-professional-navy font-medium">{item}</span>
                  </div>
                ))}
              </div>
              {/* How it works */}
              <div className="bg-light-blue p-6 rounded-xl mb-8">
                <h3 className="font-semibold text-professional-navy mb-3">How it works:</h3>
                <p className="text-medium-gray">
                  Call our support line, and our technician will guide you through a simple process to
                  establish a secure remote connection. We'll then diagnose and fix your computer issues in
                  real-time.
                </p>
              </div>
              <a
                href="tel:9034821319"
                className="inline-flex items-center gap-4 bg-medium-blue whitespace-nowrap text-sm hover:bg-professional-navy text-white px-8 py-4 rounded-xl font-semibold hover-lift floating-action"
              >
                <i className="fas fa-laptop"></i> Start Remote Support: 903-482-1319
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Onsite Technician Section */}
      <section id="onsite" className="section-padding bg-warm-gray">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Column */}
            <div className="rounded-2xl overflow-hidden card-shadow image-hover order-2 lg:order-1 relative h-80 md:h-96">
              <Image
                src="/images/onsite-technician-service.jpg"
                alt="Technician fixing printer"
                fill
                className="object-cover"
              />
            </div>
            {/* Content Column */}
            <div className="order-2 lg:order-2">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-professional-navy mb-4">
                  Onsite <span className="text-accent-sage">Technician Service</span>
                </h2>
                <p className="text-lg text-medium-gray leading-relaxed">
                  When remote solutions aren't enough, our certified technicians come directly to your home or office for complete on-site computer diagnosis and repair. Professional and reliable service for desktops and laptops of all major brands.
                </p>
              </div>
              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: "fas fa-clock", text: "Same-day service available in most areas" },
                  { icon: "fas fa-certificate", text: "Certified technicians for all major computer brands" },
                  { icon: "fas fa-search", text: "Complete hardware and software diagnosis" },
                  { icon: "fas fa-tools", text: "Repair and replacement of faulty components" },
                  { icon: "fas fa-cog", text: "Operating system installation and system upgrades" },
                  { icon: "fas fa-shield-virus", text: "Virus removal and system optimization" },
                  { icon: "fas fa-dollar-sign", text: "Fixed pricing with no hidden charges" },
                  { icon: "fas fa-shield-alt", text: "Service warranty on all repairs" }
                ].map((item, index) => (
                  <div key={index} className="flex items-start p-4 bg-white rounded-lg card-shadow">
                    <div className="bg-accent-sage text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <i className={`${item.icon} text-sm`}></i>
                    </div>
                    <span className="text-professional-navy font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
              {/* Service Areas */}
              <div className="bg-light-gray p-6 rounded-xl mb-8">
                <h3 className="font-semibold text-professional-navy mb-3">Service Areas:</h3>
                <p className="text-medium-gray">
                  We provide onsite technician services in all major metropolitan areas. Contact us to check
                  availability in your location.
                </p>
              </div>
              <Link
                href="/onsite"
                className="inline-flex items-center gap-4 bg-accent-sage hover:text-white whitespace-nowrap text-sm hover:bg-professional-navy text-professional-navy px-8 py-4 rounded-xl font-semibold hover-lift floating-action border-2 border-accent-sage"
              >
                <i className="fas fa-calendar-check"></i> Book Onsite Technician: 903-482-1319
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Brands Section */}
      <section id="brands" className="section-padding bg-soft-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-professional-navy mb-4">
              Supported Computer Brands
            </h2>
            <p className="text-lg text-medium-gray max-w-2xl mx-auto">
              Professional technical support for all major computer manufacturers.
            </p>
          </div>

          {/* Primary Brands */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* HP Brand Card */}
            <div className="bg-white rounded-2xl overflow-hidden card-shadow brand-card-hover border border-light-gray flex flex-col h-full">
              <div className="p-8 bg-gradient-to-br from-soft-blue to-white flex flex-col items-center">
                <div className="relative w-16 h-16 mb-2">
                  <Image src="/images/hp-logo.png" alt="HP Logo" fill className="object-contain" />
                </div>
                <h3 className="text-2xl font-bold text-professional-navy mb-4">HP Computers</h3>
                <div className="relative w-80 h-64">
                  <Image src="/images/hp-computer.png" alt="HP Computer" fill className="object-contain mix-blend-multiply" />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-medium-gray mb-6">
                  Specialized technical support for HP Pavilion (home), HP Envy (premium), HP Spectre (ultrabook), HP ProBook/EliteBook (business), and HP Omen (gaming) series.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    "HP Support Assistant troubleshooting & updates",
                    "BIOS & firmware updates",
                    "Overheating and fan noise issue resolution",
                    "Battery health check & replacement support",
                    "Startup errors and system crash fixes",
                    "SSD/RAM upgrade & performance enhancement"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center text-sm">
                      <i className="fas fa-check-circle text-accent-teal mr-3"></i> <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/support/hp"
                  className="block w-full bg-medium-blue hover:bg-[#024AD8] text-white text-center py-3 rounded-lg font-semibold smooth-transition mt-auto"
                >
                  View HP Computer Support →
                </Link>
              </div>
            </div>

            {/* Dell Brand Card */}
            <div className="bg-white rounded-2xl overflow-hidden card-shadow brand-card-hover border border-light-gray flex flex-col h-full">
              <div className="p-8 bg-gradient-to-br from-warm-gray to-white flex flex-col items-center">
                <div className="relative w-48 h-16 mb-2 flex items-center justify-center">
                  <Image src="/images/dell-logo.png" alt="Dell Logo" width={120} height={50} className="object-contain" />
                </div>
                <h3 className="text-2xl font-bold text-professional-navy mb-4">Dell Computers</h3>
                <div className="relative w-80 h-64">
                  <Image src="/images/dell-computer.png" alt="Dell Computer" fill className="object-contain mix-blend-multiply" />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-medium-gray mb-6">
                  Specialized technical support for Dell Inspiron (home), XPS (premium), Vostro (small business), Latitude (corporate), and Alienware (gaming) series.
                </p>
                <div className="space-y-3 mb-6">
                  {["Dell SupportAssist diagnostics & troubleshooting", "BIOS updates & firmware configuration", "Overheating and fan issue resolution", "Battery replacement & power management optimization", "Blue screen (BSOD) and startup error fixes", "SSD upgrades & data migration services"].map(
                    (item, i) => (
                      <div key={i} className="flex items-center text-sm">
                        <i className="fas fa-check-circle text-accent-sage mr-3"></i> <span>{item}</span>
                      </div>
                    )
                  )}
                </div>
                <Link
                  href="/support/dell"
                  className="block w-full bg-accent-sage hover:bg-[#0D2EA0] text-white text-center py-3 rounded-lg font-semibold smooth-transition mt-auto"
                >
                  View Dell Computer Support →
                </Link>
              </div>
            </div>

            {/* Lenovo Brand Card */}
            <div className="bg-white rounded-2xl overflow-hidden card-shadow brand-card-hover border border-light-gray flex flex-col h-full">
              <div className="p-8 bg-gradient-to-br from-light-gray to-white flex flex-col items-center">
                <div className="relative w-48 h-16 mb-2 flex items-center justify-center">
                  <Image src="/images/lenovo-logo.png" alt="Lenovo Logo" width={140} height={50} className="object-contain" />
                </div>
                <h3 className="text-2xl font-bold text-professional-navy mb-4">Lenovo Computers</h3>
                <div className="relative w-80 h-64">
                  <Image src="/images/lenovo-computer.png" alt="Lenovo Computer" fill className="object-contain mix-blend-multiply" />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-medium-gray mb-6">
                  Dedicated technical support for Lenovo ThinkPad (business), IdeaPad (home users), Legion (gaming), and Yoga (2-in-1) series computers.
                </p>
                <div className="space-y-3 mb-6">
                  {[
                    "ThinkPad business laptop setup & security configuration",
                    "Lenovo Vantage software support & system updates",
                    "Keyboard, touchpad & display issue troubleshooting",
                    "Battery health check & power optimization",
                    "Gaming performance tuning for Legion series",
                    "Data backup & system recovery solutions"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center text-sm">
                      <i className="fas fa-check-circle text-[#0096D6] mr-3"></i> <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/support/lenovo"
                  className="block w-full bg-medium-blue hover:bg-[#CC0000] text-white text-center py-3 rounded-lg font-semibold smooth-transition mt-auto"
                >
                  View Lenovo Computer Support →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Troubleshooting Section */}
      <section id="troubleshooting" className="section-padding bg-warm-gray">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-professional-navy mb-4">
              Common Computer Problems &amp; Solutions
            </h2>
            <p className="text-lg text-medium-gray max-w-2xl mx-auto">
              Quick guides to resolve the most frequent computer issues
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Connectivity Issues */}
            <div className="bg-white rounded-2xl p-8 card-shadow hover-lift border border-light-gray">
              <div className="bg-medium-blue text-white w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-wifi text-xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-professional-navy mb-4">Connectivity Issues</h3>
              <p className="text-medium-gray mb-6">
                Wi-Fi, Ethernet, or Bluetooth connection problems? We provide step-by-step solutions to restore your internet and network access.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Router settings and network configuration",
                  "Network driver installation & updates",
                  "IP conflict and DNS troubleshooting",
                  "Network reset and adapter reconfiguration"
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <i className="fas fa-chevron-right text-accent-teal mr-3 mt-1 text-sm"></i>{" "}
                    <span className="text-professional-navy">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/troubleshooting"
                className="inline-flex items-center justify-center gap-2 w-full bg-professional-navy hover:bg-medium-blue text-white py-3 rounded-lg font-semibold smooth-transition"
              >
                Get Connectivity Help →
              </Link>
            </div>

            {/* Slow Performance */}
            <div className="bg-white rounded-2xl p-8 card-shadow hover-lift border border-light-gray">
              <div className="bg-accent-sage text-white w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-tachometer-alt text-xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-professional-navy mb-4">Slow Performance & Freezing</h3>
              <p className="text-medium-gray mb-6">
                Is your computer running slow or freezing frequently? Learn how to optimize system speed and stability.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Startup program optimization",
                  "Disk cleanup and storage management",
                  "RAM and SSD upgrade guidance",
                  "Background process management"
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <i className="fas fa-chevron-right text-[#0096D6] mr-3 mt-1 text-sm"></i>{" "}
                    <span className="text-professional-navy">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/troubleshooting#performance"
                className="inline-flex items-center justify-center gap-2 w-full bg-professional-navy hover:bg-medium-blue text-white py-3 rounded-lg font-semibold smooth-transition"
              >
                Speed Up My Computer →
              </Link>
            </div>

            {/* Error Messages & System Crashes */}
            <div className="bg-white rounded-2xl p-8 card-shadow hover-lift border border-light-gray">
              <div className="bg-accent-teal text-white w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-exclamation-triangle text-xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-professional-navy mb-4">Error Messages & System Crashes</h3>
              <p className="text-medium-gray mb-6">
                Facing blue screen errors, startup failures, or system crashes? Get expert solutions for common computer errors.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Blue Screen (BSOD) troubleshooting",
                  "Startup repair and recovery mode fixes",
                  "BIOS and firmware updates",
                  "Hardware diagnostics and testing"
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <i className="fas fa-chevron-right text-accent-sage mr-3 mt-1 text-sm"></i>{" "}
                    <span className="text-professional-navy">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/troubleshooting#errors"
                className="inline-flex items-center justify-center gap-2 w-full bg-professional-navy hover:bg-medium-blue text-white py-3 rounded-lg font-semibold smooth-transition"
              >
                Fix Computer Errors →
              </Link>
            </div>

            {/* Driver & Software Issues */}

            <div className="bg-white rounded-2xl p-8 card-shadow hover-lift border border-light-gray">
              <div className="bg-medium-blue text-white w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-cogs text-xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-professional-navy mb-4">Driver & Software Issues</h3>
              <p className="text-medium-gray mb-6">
                Driver installation problems, software errors, or compatibility issues? Get the right tools and instructions.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Latest drivers for your operating system",
                  "Clean OS installation procedures",
                  "Software conflict resolution",
                  "Compatibility mode for older applications"
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <i className="fas fa-chevron-right text-accent-teal mr-3 mt-1 text-sm"></i>{" "}
                    <span className="text-professional-navy">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/driver-downloads"
                className="inline-flex items-center justify-center gap-2 w-full bg-professional-navy hover:bg-medium-blue text-white py-3 rounded-lg font-semibold smooth-transition"
              >
                Resolve Software Issues →
              </Link>
            </div>
          </div>
        </div>
        {/* <TrustedBrands/> */}
        <CustomerTestimonials />
        <ProfessionalHelp />
      </section>
    </main>
  );
}
