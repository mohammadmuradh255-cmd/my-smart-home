import img from "../src/assets/image/smart-home-reference.jpg"
import { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import {
    Home, MessageSquare, BarChart3, Shield, Smartphone, User, LogIn, UserPlus,
    Bell, Settings, Search, ChevronLeft, Sofa, Utensils, Bed, Bath, Snowflake, Waves, Monitor, Wind,
    Sunrise, Moon, Sun, Thermometer, Wifi, Plus, Lock, Camera, BellRing, Lightbulb, DoorClosed, Download
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts'

// --- REUSABLE COMPONENTS ---
const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: (value: boolean) => void }) => (
    <button
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? 'bg-primary' : 'bg-gray-300'}`}
    >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
);

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 ${className}`}>
        {children}
    </div>
);

// --- LAYOUT ---
const Sidebar = () => {
    const links = [
        { to: "/", icon: Home, label: "Home" },
        { to: "/messages", icon: MessageSquare, label: "Messages" },
        { to: "/statistics", icon: BarChart3, label: "Statistics" },
        { to: "/security", icon: Shield, label: "Security" },
        { to: "/devices", icon: Smartphone, label: "Devices" },
        { to: "/profile", icon: User, label: "Profile" },
        { to: "/signin", icon: LogIn, label: "Signin" },
        { to: "/signup", icon: UserPlus, label: "Signup" },
    ];

    return (
        <div className="w-64 bg-blue-600 text-white flex flex-col p-4 rounded-l-2xl">
            <div className="flex items-center gap-2 mb-8">
                <div className="bg-white/20 p-2 rounded-xl font-bold">SH</div>
                <span className="font-semibold">Smart Home</span>
                <button className="ml-auto bg-white/20 p-2 rounded-lg">
                    <ChevronLeft size={16} />
                </button>
            </div>

            <nav className="flex-1 space-y-1">
                {links.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${isActive
                                ? 'bg-white text-blue-600 font-medium'
                                : 'hover:bg-white/10'
                            }`
                        }
                    >
                        <Icon size={20} />
                        {label}
                    </NavLink>
                ))}
            </nav>

            <div className="bg-white/10 p-3 rounded-xl text-sm mt-auto">
                Control your home with ease.
            </div>
        </div>
    );
};

const Topbar = () => (
    <div className="flex items-center justify-between p-4 border-b">
        <div className="relative w-1/2">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Search rooms, devices, or users..."
                className="w-full pl-10 pr-4 py-2 rounded-full border outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div className="flex items-center gap-4">
            <button className="relative"><Bell size={22} /><span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span></button>
            <button><Settings size={22} /></button>
            <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center font-medium">JR</div>
        </div>
    </div>
);

// --- PAGES ---
const HomePage = () => {
    const [rooms, setRooms] = useState([
        { name: "Living Room", icon: Sofa, on: true },
        { name: "Kitchen", icon: Utensils, on: true },
        { name: "Bed Room", icon: Bed, on: true },
        { name: "Bathroom", icon: Bath, on: true },
        { name: "Bed Room", icon: Bed, on: true },
        { name: "Bathroom", icon: Bath, on: true },
    ]);
    const [acOn, setAcOn] = useState(true);

    const usageData = [{ name: 18, value: 40 }, { name: 19, value: 35 }, { name: 20, value: 60 }, { name: 21, value: 30 }, { name: 22, value: 80 }, { name: 23, value: 45 }, { name: 24, value: 65 }, { name: 25, value: 40 }];

    return (
        <div className="space-y-6">
            {/* Welcome */}
            <Card className="bg-primary text-black p-6 flex items-center justify-between">
                <div className="max-w-md">
                    <h1 className="text-3xl font-bold">Welcome back, Jennifer</h1>
                    <p className="opacity-80 mt-2 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonummy nibh euismod tincidunt.</p>
                    <div className="mt-6 bg-white/10 p-3 rounded-xl flex items-center gap-3">
                        <span className="text-2xl font-bold">28°</span>
                        <div className="text-sm">
                            <div className="font-semibold">Outdoor temperature</div>
                            <div className="opacity-80">Thermal sensation 28°</div>
                        </div>
                    </div>
                </div>
                <img src={img} alt="devices" className="h-48 rounded-xl hidden md:block" />
            </Card>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Rooms */}
                    <Card>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-semibold">Rooms</h2>
                            <button className="text-xs text-gray-500">Master bed room ▾</button>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {rooms.map((r, i) => (
                                <Card key={i} className="border">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <div className="bg-primary p-2 rounded-full text-white"><r.icon size={16} /></div>
                                            <span className="font-semibold">{r.name}</span>
                                        </div>
                                        <button>⋮</button>
                                    </div>
                                    <div className="mt-3 text-sm text-gray-500">Light</div>
                                    <div className="mt-2"><Toggle enabled={r.on} onChange={v => { const arr = [...rooms]; arr[i].on = v; setRooms(arr) }} /></div>
                                    <button className="text-primary text-sm mt-3">Devices ▾</button>
                                </Card>
                            ))}
                        </div>
                    </Card>

                    {/* Popular Devices + Scene */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                            <h2 className="font-semibold mb-4">Popular Devices</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {[{ name: "Refrigerator", icon: Snowflake }, { name: "Washer", icon: Waves }, { name: "Desktop PC", icon: Monitor }, { name: "Air Conditioning", icon: Wind }].map((d, i) => (
                                    <Card key={i} className="border">
                                        <div className="flex justify-between text-sm"><span>{d.name}</span><span className="text-gray-500">OFF</span></div>
                                        <div className="flex justify-between items-center mt-2">
                                            <d.icon className="text-primary" />
                                            <Toggle enabled={false} onChange={() => { }} />
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </Card>
                        <Card>
                            <h2 className="font-semibold mb-4">Scene</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <Card className="border flex items-center gap-3"><Sunrise className="text-primary" /><div><div className="font-semibold">Good Morning</div><div className="text-xs text-gray-500">Scene</div></div></Card>
                                <Card className="border flex items-center gap-3"><Moon className="text-primary" /><div><div className="font-semibold">Good Night</div><div className="text-xs text-gray-500">Scene</div></div></Card>
                            </div>
                        </Card>
                    </div>

                    {/* Usage */}
                    <Card>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <div className="flex gap-2 mb-4 text-sm"><span className="bg-gray-100 px-3 py-1 rounded-full">09:30 PM</span>to<span className="bg-gray-100 px-3 py-1 rounded-full">01:30 AM</span></div>
                                <ResponsiveContainer width="100%" height={200}>
                                    <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ value: 65 }]} startAngle={90} endAngle={-270}>
                                        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                                        <RadialBar dataKey="value" cornerRadius={10} fill="#a855f7" />
                                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-3xl font-bold">65%</text>
                                    </RadialBarChart>
                                </ResponsiveContainer>
                                <input type="range" className="w-full accent-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold mb-4">Last days</h3>
                                <ResponsiveContainer width="100%" height={150}>
                                    <BarChart data={usageData}>
                                        <Bar dataKey="value" fill="#6b7280" radius={8} />
                                        <Bar dataKey="value" fill="#a855f7" radius={8} />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    </BarChart>
                                </ResponsiveContainer>
                                <div className="flex gap-2 mt-4">
                                    <button className="flex-1 bg-gray-100 py-2 rounded-xl">Devices</button>
                                    <button className="flex-1 bg-gray-100 py-2 rounded-xl">Schedule</button>
                                    <button className="flex-1 bg-primary text-white py-2 rounded-xl">Boost</button>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    <Card>
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="font-semibold">Air Conditioning</h3>
                                <div className="text-3xl font-bold text-primary mt-1">17°C</div>
                                <div className="text-sm text-gray-500">Celsius</div>
                            </div>
                            <Toggle enabled={acOn} onChange={setAcOn} />
                        </div>
                        <div className="h-24 bg-gray-100 rounded-lg mt-4 relative">
                            <div className="absolute bottom-0 left-0 w-2 bg-primary rounded-full" style={{ height: '60%' }}></div>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="font-semibold mb-4">Users</h3>
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => <div key={i} className="w-10 h-10 rounded-full bg-primary/20 border-2 border-white flex items-center justify-center font-medium">U{i}</div>)}
                            <button className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">+</button>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="font-semibold mb-4">Shortcuts</h3>
                        <div className="grid grid-cols-4 gap-3">
                            {[{ icon: Sun, label: "Lights" }, { icon: Thermometer, label: "Temp" }, { icon: Wifi, label: "Wi-Fi" }, { icon: Plus, label: "Add" }].map((s, i) => (
                                <button key={i} className="border rounded-xl p-3 flex flex-col items-center gap-1 hover:bg-gray-50">
                                    <s.icon className="text-primary" />
                                    <span className="text-xs">{s.label}</span>
                                </button>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const StatisticsPage = () => {
    const data = [
        { month: 'Feb', electricity: 50, gas: 30, water: 40 },
        { month: 'Mar', electricity: 70, gas: 50, water: 60 },
        { month: 'Apr', electricity: 60, gas: 40, water: 55 },
        { month: 'May', electricity: 65, gas: 45, water: 60 },
        { month: 'Jun', electricity: 90, gas: 70, water: 80 },
        { month: 'Jul', electricity: 30, gas: 25, water: 35 },
        { month: 'Aug', electricity: 67, gas: 60, water: 55 },
        { month: 'Sep', electricity: 62, gas: 52, water: 48 },
    ];
    return (
        <div className="space-y-6">
            <Card>
                <h2 className="font-semibold mb-4">Consumption</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="electricity" fill="#f97316" radius={6} />
                        <Bar dataKey="gas" fill="#14b8a6" radius={6} />
                        <Bar dataKey="water" fill="#ef4444" radius={6} />
                    </BarChart>
                </ResponsiveContainer>
                <div className="flex gap-4 justify-center mt-2 text-sm">
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-orange-500"></span>electricity</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-teal-500"></span>gas</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500"></span>water</span>
                </div>
            </Card>
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <h3 className="font-semibold mb-4">Light Intensity</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ value: 57 }]} startAngle={90} endAngle={-270}>
                            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                            <RadialBar dataKey="value" cornerRadius={10} fill="#a855f7" />
                            <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" className="text-2xl font-bold fill-primary">57%</text>
                        </RadialBarChart>
                    </ResponsiveContainer>
                </Card>
                <Card>
                    <h3 className="font-semibold mb-4">Light Color</h3>
                    <div className="flex justify-center">
                        <div className="w-40 h-40 rounded-full" style={{ background: "conic-gradient(red, yellow, lime, aqua, blue, magenta, red)" }}></div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

const MessagesPage = () => (
    <Card>
        <h2 className="text-2xl font-bold">Messages</h2>
        <p className="text-gray-500 mb-6">Your latest conversations and system alerts.</p>
        <div className="space-y-4">
            {[{ icon: "W", title: "Washer", sub: "Cycle completed", time: "2m", tag: "Device" },
            { icon: "F", title: "Front Door", sub: "Door locked", time: "12m", tag: "Security" },
            { icon: "H", title: "HVAC", sub: "Filter reminder due in 7 days", time: "1h", tag: "System" },
            { icon: "K", title: "Kitchen Lights", sub: "Turned on via scene", time: "3h", tag: "Lighting" }].map((m, i) => (
                <div key={i} className="flex items-center justify-between border-b pb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-medium">{m.icon}</div>
                        <div>
                            <div className="font-semibold">{m.title}</div>
                            <div className="text-sm text-gray-500">{m.sub}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-500">{m.time}</span>
                        <span className="text-xs bg-gray-200 px-3 py-1 rounded-full">{m.tag}</span>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

const SecurityPage = () => {
    const [lock, setLock] = useState(true);
    const [cam, setCam] = useState(true);
    const [alarm, setAlarm] = useState(false);
    return (
        <Card>
            <h2 className="text-2xl font-bold">Security</h2>
            <p className="text-gray-500 mb-6">Cameras, sensors, and alerts management.</p>
            <div className="grid md:grid-cols-3 gap-4">
                <Card className="border">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2"><Lock size={20} /><span className="font-semibold">Door Lock</span></div>
                        <Toggle enabled={lock} onChange={setLock} />
                    </div>
                    <div className="text-sm text-gray-500 mt-2">Front door is locked.</div>
                </Card>
                <Card className="border">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2"><Camera size={20} /><span className="font-semibold">Cameras</span></div>
                        <Toggle enabled={cam} onChange={setCam} />
                    </div>
                    <div className="text-sm text-gray-500 mt-2">All cameras recording.</div>
                </Card>
                <Card className="border">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2"><BellRing size={20} /><span className="font-semibold">Alarm</span></div>
                        <Toggle enabled={alarm} onChange={setAlarm} />
                    </div>
                    <div className="text-sm text-gray-500 mt-2">System disarmed.</div>
                </Card>
            </div>
            <Card className="border mt-4">
                <h3 className="font-semibold mb-3">Recent activity</h3>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Front door locked</span><span className="text-gray-500">08:32</span></div>
                    <div className="flex justify-between"><span>Backyard camera detected motion</span><span className="text-gray-500">07:15</span></div>
                    <div className="flex justify-between"><span>Alarm disarmed by Jennifer</span><span className="text-gray-500">Yesterday</span></div>
                </div>
            </Card>
        </Card>
    );
};

const DevicesPage = () => {
    const [devices, setDevices] = useState([
        { name: "Living Room Light", room: "Living Room", icon: Lightbulb, on: true },
        { name: "Kitchen Fridge", room: "Kitchen", icon: DoorClosed, on: true },
        { name: "Desktop PC", room: "Studio", icon: Monitor, on: false },
        { name: "Air Conditioning", room: "Bedroom", icon: Wind, on: true },
    ]);
    return (
        <Card>
            <h2 className="text-2xl font-bold">Devices</h2>
            <p className="text-gray-500 mb-6">All connected devices.</p>
            <div className="grid md:grid-cols-3 gap-4">
                {devices.map((d, i) => (
                    <Card key={i} className="border flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <d.icon />
                            <div>
                                <div className="font-semibold">{d.name}</div>
                                <div className="text-xs text-gray-500">{d.room}</div>
                            </div>
                        </div>
                        <Toggle enabled={d.on} onChange={v => { const arr = [...devices]; arr[i].on = v; setDevices(arr) }} />
                    </Card>
                ))}
            </div>
        </Card>
    );
};

const ProfilePage = () => {
    const [notify, setNotify] = useState(true);
    const [energy, setEnergy] = useState(false);
    return (
        <Card>
            <h2 className="text-2xl font-bold">Profile</h2>
            <p className="text-gray-500 mb-6">Manage your profile, preferences, and account.</p>
            <div className="grid md:grid-cols-3 gap-4">
                <Card className="border">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-medium text-lg">JR</div>
                        <div>
                            <div className="font-semibold">Jennifer Rhodes</div>
                            <div className="text-sm text-gray-500">jennifer@example.com</div>
                        </div>
                    </div>
                </Card>
                <Card className="border">
                    <h3 className="font-semibold mb-3">Preferences</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center"><span>Notifications</span><Toggle enabled={notify} onChange={setNotify} /></div>
                        <div className="flex justify-between items-center"><span>Energy-saving mode</span><Toggle enabled={energy} onChange={setEnergy} /></div>
                    </div>
                </Card>
                <Card className="border">
                    <h3 className="font-semibold mb-3">Shortcuts</h3>
                    <div className="grid grid-cols-2 gap-2">
                        {["Good Morning", "Good Night", "Away", "Movie Time"].map(s => <button key={s} className="bg-gray-100 py-2 rounded-lg text-sm">{s}</button>)}
                    </div>
                </Card>
            </div>
        </Card>
    );
};

const AuthPage = ({ type }: { type: 'in' | 'up' }) => (
    <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
            <h2 className="text-2xl font-bold">{type === 'in' ? 'Sign in' : 'Create account'}</h2>
            <p className="text-gray-500 mb-6">{type === 'in' ? 'Welcome back. Enter your credentials.' : 'Join and control your smart home.'}</p>
            <form className="space-y-4">
                {type === 'up' && <div><label className="text-sm text-gray-500">Name</label><input className="w-full border rounded-xl px-3 py-2 mt-1" placeholder="Jane Doe" /></div>}
                <div><label className="text-sm text-gray-500">Email</label><input type="email" className="w-full border rounded-xl px-3 py-2 mt-1" placeholder="you@example.com" /></div>
                <div><label className="text-sm text-gray-500">Password</label><input type="password" className="w-full border rounded-xl px-3 py-2 mt-1" placeholder="••••••••" /></div>
                <button className="w-full bg-primary text-white py-2.5 rounded-xl font-medium">{type === 'in' ? 'Sign in' : 'Sign up'}</button>
            </form>
            <div className="text-sm text-gray-500 mt-4">
                {type === 'in' ? "Don't have an account? " : "Already have an account? "}
                <NavLink to={type === 'in' ? '/signup' : '/signin'} className="text-primary font-medium">{type === 'in' ? 'Sign up' : 'Sign in'}</NavLink>
            </div>
            <NavLink to="/" className="text-primary text-sm font-medium block mt-3">Back to Dashboard</NavLink>
        </Card>
    </div>
);

const Layout = ({ children }: { children: React.ReactNode }) => {
    const loc = useLocation();
    const isAuth = loc.pathname === "/signin" || loc.pathname === "/signup";
    if (isAuth) return children;

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-[1600px] mx-auto bg-white rounded-2xl shadow-xl flex overflow-hidden">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <Topbar />
                    <div className="p-6 overflow-y-auto flex-1">{children}</div>
                    <button className="fixed bottom-6 right-6 bg-primary text-white px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg">
                        <Download size={18} />Download
                    </button>
                </div>
            </div>
            <div className="text-center text-sm text-gray-500 mt-3">© All rights reserved by CodesCandy. Distributed by: ThemeWagon</div>
        </div>
    );
};

export default function App() {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/messages" element={<MessagesPage />} />
                    <Route path="/statistics" element={<StatisticsPage />} />
                    <Route path="/security" element={<SecurityPage />} />
                    <Route path="/devices" element={<DevicesPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/signin" element={<AuthPage type="in" />} />
                    <Route path="/signup" element={<AuthPage type="up" />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}