import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  ChevronRight,
  Star,
  Users,
  Building2,
  Code,
  Database,
  PenTool,
  Wifi,
  Shield,
  BarChart,
  GraduationCap,
  Globe,
  Mail,
  Phone,
  Twitter,
  Linkedin,
  Github
} from 'lucide-react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  const categories = [
    { name: 'Programming', icon: <Code size={24} />, jobs: 1245 },
    { name: 'Data Science', icon: <Database size={24} />, jobs: 890 },
    { name: 'Designing', icon: <PenTool size={24} />, jobs: 567 },
    { name: 'Networking', icon: <Wifi size={24} />, jobs: 432 },
    { name: 'Cloud Engineer', icon: <Cloud size={24} />, jobs: 321 },
    { name: 'Cybersecurity', icon: <Shield size={24} />, jobs: 278 },
    { name: 'Management', icon: <BarChart size={24} />, jobs: 654 },
    { name: 'Marketing', icon: <Globe size={24} />, jobs: 543 },
  ];

  const companies = [
    { name: 'Microsoft', logo: 'M' },
    { name: 'Walmart', logo: 'W' },
    { name: 'Accenture', logo: 'A' },
    { name: 'Samsung', logo: 'S' },
    { name: 'Amazon', logo: 'A' },
    { name: 'Adobe', logo: 'A' },
  ];

  const featuredJobs = [
    {
      title: 'Cloud Engineer',
      company: 'TechCorp Inc.',
      location: 'Hyderabad',
      level: 'Intermediate Level',
      type: 'Full Time',
      salary: '$80k - $100k',
      description: 'Join our technology team as a Cloud Engineer, where you will be responsible for designing and managing our cloud infrastructure. You will collaborate with cross-functional teams to implement cloud solutions.',
      tags: ['AWS', 'Azure', 'Kubernetes']
    },
    {
      title: 'Network Security Engineer',
      company: 'SecureNet Solutions',
      location: 'Bangalore',
      level: 'Senior Level',
      type: 'Full Time',
      salary: '$90k - $120k',
      description: 'We are seeking a Network Security Engineer to protect our organization\'s IT infrastructure. You will design and implement security measures to safeguard our systems.',
      tags: ['Firewall', 'VPN', 'IDS/IPS']
    },
    {
      title: 'Software Tester',
      company: 'QualityFirst',
      location: 'Chennai',
      level: 'Intermediate Level',
      type: 'Full Time',
      salary: '$60k - $80k',
      description: 'As a Software Tester, you will play a critical role in ensuring the quality and reliability of our software applications. You will design test cases and perform manual/automated testing.',
      tags: ['Selenium', 'JUnit', 'TestRail']
    },
    {
      title: 'Graphic Designer',
      company: 'Creative Studios',
      location: 'Chennai',
      level: 'Intermediate Level',
      type: 'Full Time',
      salary: '$50k - $70k',
      description: 'Join our creative team as a Graphic Designer, where you will be responsible for creating visually appealing graphics and layouts that enhance our brand.',
      tags: ['Photoshop', 'Illustrator', 'Figma']
    },
    {
      title: 'Content Marketing Manager',
      company: 'DigitalWave',
      location: 'Mumbai',
      level: 'Senior Level',
      type: 'Full Time',
      salary: '$70k - $90k',
      description: 'We are looking for a Content Marketing Manager to lead our content strategy and execution. In this role, you will develop compelling content that engages and inspires our audience.',
      tags: ['SEO', 'Copywriting', 'Strategy']
    },
    {
      title: 'Human Resources Specialist',
      company: 'PeopleFirst',
      location: 'Washington',
      level: 'Intermediate Level',
      type: 'Full Time',
      salary: '$55k - $75k',
      description: 'As a Human Resources Specialist, you will support various HR functions, including recruitment, employee relations, and compliance.',
      tags: ['Recruitment', 'Employee Relations', 'HRIS']
    }
  ];

  const locations = [
    'Bangalore', 'Washington', 'Hyderabad', 'Mumbai', 'California', 'Chennai', 'New York'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Insiderjobs</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 text-gray-700 hover:text-gray-900">Recruiter Login</button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Over <span className="text-blue-600">10,000+</span> jobs to apply
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your Next Big Career Move Starts Right Here - Explore the Best Job Opportunities and 
              Take the First Step Toward Your Future!
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white p-2 rounded-lg shadow-lg flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-4 border rounded-lg md:border-0">
                <Search className="h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for jobs"
                  className="w-full p-3 outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex-1 flex items-center px-4 border rounded-lg md:border-0">
                <MapPin className="h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full p-3 outline-none"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
                Search
              </button>
            </div>
          </div>

          {/* Trusted Companies */}
          <div className="mt-16">
            <p className="text-center text-gray-600 mb-6">Trusted by</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {companies.map((company, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-700">
                    {company.logo}
                  </div>
                  <span className="font-semibold text-gray-800">{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Search by Categories</h2>
          <p className="text-gray-600 mb-8">Get your desired job from top companies</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <div key={index} className="p-6 border rounded-lg hover:shadow-lg transition cursor-pointer group">
                <div className="text-blue-600 mb-3 group-hover:scale-110 transition">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.jobs} jobs</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Jobs Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest jobs</h2>
          <p className="text-gray-600 mb-8">Get your desired job from top companies</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-gray-600">{job.company}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                    {job.type}
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <MapPin size={16} className="mr-2" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <GraduationCap size={16} className="mr-2" />
                    <span>{job.level}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Briefcase size={16} className="mr-2" />
                    <span>{job.salary}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Apply now
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                    Learn more
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Search by Location</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="grid grid-cols-2 gap-3">
                {locations.map((location, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <MapPin size={18} className="text-blue-600" />
                    <span className="text-gray-700">{location}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              {featuredJobs.slice(3, 6).map((job, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                    <span className="text-sm text-gray-500">{job.location}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{job.level}</p>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{job.description}</p>
                  <div className="flex gap-2">
                    <button className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                      Apply now
                    </button>
                    <button className="text-sm border px-3 py-1 rounded hover:bg-gray-50">
                      Learn more
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Download Mobile App For Better Experience</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <button className="flex items-center justify-center space-x-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186 18.217 12 3.608 1.814z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs">GET IT ON</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs">Download on the</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Briefcase className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">Insiderjobs</span>
              </div>
              <p className="text-gray-400 text-sm">Your trusted partner in finding the perfect job opportunity.</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Candidates</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Browse Jobs</a></li>
                <li><a href="#" className="hover:text-white transition">Browse Categories</a></li>
                <li><a href="#" className="hover:text-white transition">Candidate Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition">Job Alerts</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span>support@insiderjobs.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span>+1 (555) 123-4567</span>
                </li>
              </ul>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>Copyright @GreatStack.dev | All right reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Cloud icon component (since it's not in lucide-react by default)
function Cloud(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

export default App;