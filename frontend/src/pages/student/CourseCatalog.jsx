import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Search, Filter, CheckCircle, PlusCircle, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const CourseCatalog = () => {
    const { user, api, logout } = useAuth();
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [enrolledCourseIds, setEnrolledCourseIds] = useState(new Set());
    
    // Filtering and Searching
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [categories, setCategories] = useState(['All']);
    const [isEnrolling, setIsEnrolling] = useState(null);

    useEffect(() => {
        const fetchCatalogData = async () => {
            try {
                // Fetch all courses
                const coursesRes = await api.get('/courses');
                setCourses(coursesRes.data);
                
                // Extract unique categories
                const uniqueCategories = ['All', ...new Set(coursesRes.data.map(c => c.category))];
                setCategories(uniqueCategories);

                // Fetch student enrollments
                const enrollmentsRes = await api.get('/user/enrollments');
                const enrolledIds = new Set(enrollmentsRes.data.map(e => e.course_id));
                setEnrolledCourseIds(enrolledIds);
            } catch (err) {
                console.error("Failed to fetch catalog", err);
                toast.error("Failed to load courses");
            }
        };
        fetchCatalogData();
    }, [api]);

    const handleEnroll = async (courseId) => {
        setIsEnrolling(courseId);
        try {
            await api.post(`/courses/${courseId}/enroll`);
            toast.success("Successfully enrolled!");
            setEnrolledCourseIds(prev => new Set(prev).add(courseId));
            // Optionally redirect to dashboard to see it
            // navigate('/student/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to enroll");
        } finally {
            setIsEnrolling(null);
        }
    };

    // Filter Logic
    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              course.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            {/* Shared Navbar */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                    <div className="flex items-center gap-8">
                        <h1 className="text-xl font-bold text-[#1E3A8A]">Student Portal</h1>
                        <div className="hidden md:flex items-center gap-1">
                            <Link to="/student/dashboard" className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-[#1E3A8A] rounded-lg transition-colors">
                                Dashboard
                            </Link>
                            <Link to="/student/courses" className="px-4 py-2 text-sm font-bold text-[#1E3A8A] bg-blue-50 rounded-lg transition-colors">
                                Browse Courses
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600 font-medium hidden sm:block">Hello, {user?.name}</span>
                        <button onClick={logout} className="text-sm border border-gray-200 hover:bg-gray-50 text-gray-700 py-2 px-4 rounded-lg transition-colors font-medium">
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header & Search */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Explore Courses</h2>
                    <p className="text-gray-600 mb-6">Discover new skills and boost your career opportunities.</p>
                    
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input 
                                type="text"
                                placeholder="Search by course title or description..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E3A8A] focus:border-[#1E3A8A] shadow-sm transition-shadow"
                            />
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-2 md:pb-0">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${activeCategory === category ? 'bg-[#1E3A8A] text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Course Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCourses.length === 0 ? (
                        <div className="col-span-full py-12 text-center flex flex-col items-center bg-white rounded-2xl border border-gray-100 shadow-sm">
                            <Filter className="w-12 h-12 text-gray-300 mb-3" />
                            <h3 className="text-lg font-bold text-gray-900">No courses found</h3>
                            <p className="text-gray-500 mt-1">Try adjusting your search or category filters.</p>
                        </div>
                    ) : (
                        filteredCourses.map(course => (
                            <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col group">
                                <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 relative overflow-hidden">
                                    {course.thumbnail && (
                                        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-overlay" />
                                    )}
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#1E3A8A] uppercase tracking-wider">
                                        {course.category}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
                                    <p className="text-sm text-gray-600 mb-6 line-clamp-3 flex-1">{course.description}</p>
                                    
                                    {enrolledCourseIds.has(course.id) ? (
                                        <button 
                                            onClick={() => navigate('/student/dashboard')}
                                            className="w-full flex items-center justify-center gap-2 bg-green-50 text-green-700 py-3 rounded-xl text-sm font-bold transition-colors border border-green-200"
                                        >
                                            <CheckCircle className="w-5 h-5" /> Enrolled - Go to Dashboard
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => handleEnroll(course.id)}
                                            disabled={isEnrolling === course.id}
                                            className="w-full flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-70 text-white py-3 rounded-xl text-sm font-bold transition-colors shadow-md shadow-orange-500/20"
                                        >
                                            {isEnrolling === course.id ? (
                                                <span className="animate-pulse">Enrolling...</span>
                                            ) : (
                                                <>Enroll Now <ArrowRight className="w-4 h-4" /></>
                                            )}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
};

export default CourseCatalog;
