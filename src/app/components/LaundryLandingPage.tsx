'use client'; // <--- Add this line at the very top
import React, { useState } from 'react';
import {
    Phone,
    MapPin,
    MessageCircle,
    Calendar,
    Shirt,
    Truck,
    Star,

} from 'lucide-react';
import {
    FaFacebook,
    FaFacebookF,
    FaInstagram,
    FaTwitter
} from 'react-icons/fa';

// --- Interfaces ---
interface ServiceItem {
    title: string;
    description: string;
}

interface ReviewItem {
    name: string;
    initial: string;
    stars: number;
    comment: string;
}

const LaundryLandingPage: React.FC = () => {
    const [rating, setRating] = useState<number>(0);

    const services: ServiceItem[] = [
        { title: 'Wash & Fold', description: 'Professional cleaning and precise folding for your everyday essentials.' },
        { title: 'Dry Cleaning', description: 'Expert care for your delicate fabrics, suits, and formal wear.' },
        { title: 'Ironing / Pressing', description: 'Crisp, wrinkle-free finishing to keep you looking sharp and professional.' },
        { title: 'Special Care', description: 'Dedicated treatment for leather, silk, and heirloom items.' }
    ];

    const reviews: ReviewItem[] = [
        { name: 'Ade', initial: 'A', stars: 4, comment: "The service was fast and my clothes were returned smelling fresh!" },
        { name: 'Chiamaka', initial: 'C', stars: 4, comment: "Very reliable. They handled my delicate lace with so much care." },
        { name: 'Tunde', initial: 'T', stars: 5, comment: "Best laundry service in Lagos. The pickup was right on time." }
    ];

    return (
        <div className="min-h-screen w-full overflow-x-hidden font-sans text-slate-800 bg-white selection:bg-[#4FD1C5]/30">            {/* Navigation */}
            <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-[#2C7A7B] text-white sticky top-0 z-50 shadow-md">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <Shirt className="text-[#2C7A7B]" size={22} />
                    </div>
                    <span className="font-bold text-xl tracking-tighter">KLAUS</span>
                </div>

                <div className="hidden lg:flex gap-8 bg-[#4A9192] px-8 py-2 rounded-full border border-white/10">
                    {['Home', 'About us', 'Services', 'Contact us'].map((link) => (
                        <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium hover:text-cyan-200 transition-colors">
                            {link}
                        </a>
                    ))}
                </div>

                <button className="bg-[#4FD1C5] hover:bg-[#38B2AC] text-[#1A365D] font-bold px-6 py-2 rounded-full transition-all active:scale-95 shadow-lg">
                    Book a service
                </button>
            </nav>

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[#2C7A7B] via-[#246667] to-[#1D4E4F] px-6 md:px-20 py-20 lg:flex items-center justify-between gap-16">
                <div className="lg:w-1/2 text-white text-center lg:text-left">
                    <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.1] mb-6">
                        Fresh Clothes <br /> <span className="text-[#4FD1C5]">No stress</span>
                    </h1>
                    <p className="text-lg md:text-xl opacity-90 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        Affordable, reliable laundry & dry-cleaning. Convenient pick-up and delivery service.
                        Fast turnaround, fresh results every time.
                    </p>
                    <button className="bg-[#4FD1C5] hover:bg-[#38B2AC] text-[#1A365D] font-bold text-lg px-10 py-4 rounded-xl transition-all shadow-xl hover:shadow-[#4FD1C5]/20">
                        Book a service
                    </button>
                </div>

                <div className="lg:w-1/2 mt-16 lg:mt-0 relative">
                    <div className="absolute -inset-4 bg-[#4FD1C5]/20 blur-3xl rounded-full"></div>
                    <img
                        src="/hero-image.jpg"
                        alt="Premium Laundry Service"
                        className="relative rounded-2xl shadow-2xl w-full aspect-[4/3] object-cover border-4 border-white/10"
                    />
                </div>
            </section>

            {/* How it Works */}
            <section className="bg-[#4A9192] py-20 px-6">
                <h2 className="text-white text-center text-4xl font-bold mb-16">How we work</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                    {[
                        { icon: <Calendar size={40} />, title: "Schedule Pickup", desc: "Pick a time that works for you." },
                        { icon: <Shirt size={40} />, title: "We Clean it Up", desc: "Expert cleaning with premium detergents." },
                        { icon: <Truck size={40} />, title: "Delivered Fresh", desc: "Straight to your doorstep in 24h." }
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] border-2 border-[#4FD1C5]/20 shadow-md relative group">
                            < div className="bg-cyan-50 p-5 rounded-2xl text-[#4FD1C5] mb-6" > {item.icon}</div>
                            <h3 className="font-bold text-xl mb-2 text-slate-800">{item.title}</h3>
                            <p className="text-slate-500 text-sm">{item.desc}</p>
                        </div>
                    ))
                    }
                </div>
            </section >

            {/* Our Services */}
            < section id="services" className="py-24 px-6 text-center bg-white" >
                <div className="max-w-4xl mx-auto mb-16">
                    <h2 className="text-slate-800 text-4xl font-bold mb-4">Our services</h2>
                    <div className="h-1.5 w-20 bg-[#4FD1C5] mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-12">
                    {services.map((service, i) => (
                        <div key={i} className="group border border-slate-100 p-10 rounded-2xl hover:bg-[#4FD1C5]/5 hover:border-[#4FD1C5] transition-all duration-300">
                            <h3 className="font-bold text-xl mb-4 group-hover:text-[#2C7A7B]">{service.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
                <p className="text-slate-400 font-medium italic">Each service includes transparent pricing starting from N500 per shirt</p>
            </section >

            {/* Why Choose Us */}
            < section className="bg-[#4A9192] py-16 px-6" >
                <div className="flex flex-wrap justify-center gap-8 md:gap-20 text-white text-center max-w-6xl mx-auto">
                    {['Affordable Pricing', '24hr Turnaround', 'Professional Care', 'Free Pickup'].map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-[#4FD1C5] rounded-full"></div>
                            <p className="font-semibold text-lg tracking-wide">{feature}</p>
                        </div>
                    ))}
                </div>
            </section >

            {/* Customer Reviews */}
            < section className="py-24 px-6 bg-slate-50" >
                <h2 className="text-center text-4xl font-bold mb-16">Customer Reviews</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
                    {reviews.map((rev, i) => (
                        <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 relative group">
                            <div className="flex text-yellow-400 mb-6">
                                {[...Array(5)].map((_, starIndex) => (
                                    <Star
                                        key={starIndex}
                                        size={18}
                                        fill={starIndex < rev.stars ? "currentColor" : "none"}
                                        className={starIndex >= rev.stars ? "text-slate-200" : ""}
                                    />
                                ))}
                            </div>
                            <p className="text-slate-600 mb-8 italic leading-relaxed">"{rev.comment}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-[#2C7A7B] text-white rounded-full flex items-center justify-center font-bold text-lg">
                                    {rev.initial}
                                </div>
                                <span className="font-bold text-slate-800">{rev.name}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Add Review Form */}
                <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
                    <h3 className="font-bold text-2xl mb-8">Add a review</h3>
                    <div className="space-y-6">
                        <input
                            type="text"
                            className="w-full border-2 border-slate-100 rounded-xl p-4 focus:border-[#4FD1C5] focus:outline-none transition-colors"
                            placeholder="Your Name"
                        />
                        <textarea
                            className="w-full border-2 border-slate-100 rounded-xl p-4 h-32 focus:border-[#4FD1C5] focus:outline-none transition-colors resize-none"
                            placeholder="Share your experience..."
                        />
                        <div className="flex gap-2 items-center">
                            <span className="text-sm font-bold text-slate-400 mr-2 uppercase tracking-widest">Rating:</span>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    size={32}
                                    onClick={() => setRating(star)}
                                    fill={star <= rating ? "#FACC15" : "none"}
                                    className={`cursor-pointer transition-colors ${star <= rating ? "text-yellow-400" : "text-slate-200 hover:text-yellow-200"}`}
                                />
                            ))}
                        </div>
                        <button className="w-full md:w-auto bg-[#2C7A7B] hover:bg-[#235e5f] text-white font-bold px-12 py-4 rounded-xl transition-all shadow-lg active:scale-[0.98]">
                            Submit Review
                        </button>
                    </div>
                </div>
            </section >

            {/* Floating CTA Bar */}
            < div className="fixed bottom-6 left-0 right-0 px-6 z-40 pointer-events-none" >
                <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 pointer-events-auto">
                    <button className="flex-1 bg-[#2C7A7B] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-2xl hover:bg-[#235e5f] transition-all">
                        <Calendar size={22} /> Book Now
                    </button>
                    <button className="flex-1 bg-[#25D366] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-2xl hover:bg-[#128C7E] transition-all">
                        <MessageCircle size={22} /> WhatsApp
                    </button>
                </div>
            </div >

            {/* Footer */}
            < footer id="contact us" className="bg-[#2C7A7B] text-white pt-8 pb-24 px-6" >
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                                <Shirt className="text-[#2C7A7B]" size={20} />
                            </div>
                            <span className="font-bold text-2xl">KLAUS</span>
                        </div>
                        <p className="text-white/70 max-w-sm">
                            Providing premium laundry and dry cleaning services across Lagos with a focus on quality and convenience.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                            <span className="w-6 h-1 bg-[#4FD1C5] rounded-full"></span> Contact Info
                        </h3>
                        <ul className="space-y-5 text-white/80">
                            <li className="flex items-center gap-4 hover:text-white transition-colors cursor-pointer">
                                <div className="p-2 bg-white/10 rounded-lg"><Phone size={18} /></div>
                                0908808789
                            </li>
                            <li className="flex items-center gap-4 hover:text-white transition-colors cursor-pointer">
                                <div className="p-2 bg-white/10 rounded-lg"><Phone size={18} /></div>
                                0808888789
                            </li>
                            <li className="flex items-start gap-4 hover:text-white transition-colors cursor-pointer">
                                <div className="p-2 bg-white/10 rounded-lg"><MapPin size={18} /></div>
                                7-8 Unity Street, Isolo, Lagos
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                            <span className="w-6 h-1 bg-[#4FD1C5] rounded-full"></span> Follow Us
                        </h3>
                        <div className="flex gap-4">
                            {[
                                { icon: <FaFacebook size={20} />, label: 'Facebook' },
                                { icon: <FaInstagram size={20} />, label: 'Instagram' },
                                { icon: <FaTwitter size={20} />, label: 'Twitter' }
                            ].map((social) => (
                                <button key={social.label} className="p-4 bg-white/10 rounded-2xl hover:bg-[#4FD1C5] hover:text-[#1A365D] transition-all transform hover:-translate-y-1">
                                    {social.icon}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto border-t border-white/10 mt-8 pt-4 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
                    <p>© 2026 KLAUS LAUNDRY SERVICES. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
                    </div>
                </div>
            </footer >
        </div >
    );
};

export default LaundryLandingPage;