import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Enable CORS for frontend-backend communication
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// API route for contact form
app.post('/api/contact', async (c) => {
  try {
    const { name, email, subject, message } = await c.req.json()
    
    // Basic validation
    if (!name || !email || !message) {
      return c.json({ success: false, error: 'Missing required fields' }, 400)
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return c.json({ success: false, error: 'Invalid email format' }, 400)
    }
    
    // In production, integrate with email service (SendGrid, Resend, etc.)
    console.log('Contact form submission:', { name, email, subject, message })
    
    return c.json({ 
      success: true, 
      message: 'Thank you for your message! I will get back to you soon.' 
    })
  } catch (error) {
    return c.json({ success: false, error: 'Server error' }, 500)
  }
})

// Main portfolio page
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="description" content="Professional Portfolio - Showcasing innovative projects and creative solutions">
        <meta name="keywords" content="portfolio, web developer, designer, creative">
        <title>Portfolio - Where Innovation Meets Design</title>
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Font Awesome -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- Google Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet">
        
        <!-- AOS Animation Library -->
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
        
        <!-- Custom Styles -->
        <link href="/static/styles.css" rel="stylesheet">
        
        <script>
            tailwind.config = {
                darkMode: 'class',
                theme: {
                    extend: {
                        colors: {
                            primary: '#6366f1',
                            secondary: '#8b5cf6',
                            accent: '#ec4899',
                        },
                        fontFamily: {
                            sans: ['Inter', 'sans-serif'],
                            display: ['Playfair Display', 'serif'],
                        },
                    }
                }
            }
        </script>
    </head>
    <body class="bg-gray-50 dark:bg-gray-900 transition-colors duration-300 overflow-x-hidden">
        <!-- Custom Cursor -->
        <div id="cursor" class="cursor"></div>
        <div id="cursor-follower" class="cursor-follower"></div>
        
        <!-- Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 transition-all duration-300" id="navbar">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-16 sm:h-20">
                    <!-- Logo -->
                    <a href="#" class="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent hover:scale-110 transition-transform duration-300">
                        Portfolio
                    </a>
                    
                    <!-- Desktop Menu -->
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="#home" class="nav-link text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">Home</a>
                        <a href="#about" class="nav-link text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">About</a>
                        <a href="#portfolio" class="nav-link text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">Portfolio</a>
                        <a href="#testimonials" class="nav-link text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">Testimonials</a>
                        <a href="#contact" class="nav-link text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">Contact</a>
                        
                        <!-- Dark Mode Toggle -->
                        <button id="theme-toggle" class="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:scale-110 transition-transform duration-300">
                            <i class="fas fa-moon dark:hidden"></i>
                            <i class="fas fa-sun hidden dark:inline"></i>
                        </button>
                    </div>
                    
                    <!-- Mobile Menu Button -->
                    <button id="mobile-menu-btn" class="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                        <i class="fas fa-bars text-gray-700 dark:text-gray-300 text-xl"></i>
                    </button>
                </div>
            </div>
            
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                <div class="container mx-auto px-4 py-4 space-y-3">
                    <a href="#home" class="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">Home</a>
                    <a href="#about" class="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">About</a>
                    <a href="#portfolio" class="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">Portfolio</a>
                    <a href="#testimonials" class="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">Testimonials</a>
                    <a href="#contact" class="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">Contact</a>
                    <button id="mobile-theme-toggle" class="w-full px-4 py-2 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                        <i class="fas fa-moon dark:hidden mr-2"></i>
                        <i class="fas fa-sun hidden dark:inline mr-2"></i>
                        <span class="dark:hidden">Dark Mode</span>
                        <span class="hidden dark:inline">Light Mode</span>
                    </button>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            <!-- Animated Background -->
            <div class="absolute inset-0 z-0">
                <canvas id="particleCanvas"></canvas>
            </div>
            
            <!-- Gradient Overlay -->
            <div class="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 z-0"></div>
            
            <!-- Content -->
            <div class="container mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
                <div data-aos="fade-up" data-aos-duration="1000">
                    <h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6">
                        <span class="block text-gray-900 dark:text-white mb-2">Creative</span>
                        <span class="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Developer</span>
                    </h1>
                    
                    <p class="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
                        Crafting digital experiences that inspire and innovate
                    </p>
                    
                    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center" data-aos="fade-up" data-aos-delay="400">
                        <a href="#portfolio" class="group relative px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
                            <span class="relative z-10">View My Work</span>
                            <div class="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </a>
                        <a href="#contact" class="px-8 py-4 border-2 border-primary dark:border-secondary text-primary dark:text-secondary rounded-full font-semibold hover:bg-primary hover:text-white dark:hover:bg-secondary transition-all duration-300 hover:scale-105">
                            Get In Touch
                        </a>
                    </div>
                    
                    <!-- Social Links -->
                    <div class="mt-12 flex justify-center space-x-6" data-aos="fade-up" data-aos-delay="600">
                        <a href="#" class="social-icon text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-all duration-300 hover:scale-125 hover:-translate-y-1">
                            <i class="fab fa-github text-2xl"></i>
                        </a>
                        <a href="#" class="social-icon text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-all duration-300 hover:scale-125 hover:-translate-y-1">
                            <i class="fab fa-linkedin text-2xl"></i>
                        </a>
                        <a href="#" class="social-icon text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-all duration-300 hover:scale-125 hover:-translate-y-1">
                            <i class="fab fa-twitter text-2xl"></i>
                        </a>
                        <a href="#" class="social-icon text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-all duration-300 hover:scale-125 hover:-translate-y-1">
                            <i class="fab fa-dribbble text-2xl"></i>
                        </a>
                    </div>
                </div>
                
                <!-- Scroll Indicator -->
                <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce" data-aos="fade-up" data-aos-delay="800">
                    <a href="#about" class="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors">
                        <i class="fas fa-chevron-down text-2xl"></i>
                    </a>
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section id="about" class="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16" data-aos="fade-up">
                    <h2 class="text-4xl sm:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">
                        About <span class="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Me</span>
                    </h2>
                    <div class="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <!-- Profile Image -->
                    <div data-aos="fade-right" data-aos-duration="1000">
                        <div class="relative">
                            <div class="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl transform rotate-6"></div>
                            <div class="relative bg-gray-200 dark:bg-gray-700 rounded-3xl overflow-hidden aspect-square">
                                <div class="absolute inset-0 flex items-center justify-center">
                                    <i class="fas fa-user text-9xl text-gray-400 dark:text-gray-600"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- About Content -->
                    <div data-aos="fade-left" data-aos-duration="1000">
                        <h3 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            Passionate about creating exceptional digital experiences
                        </h3>
                        <p class="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                            With years of experience in web development and design, I specialize in creating beautiful, functional, and user-friendly websites and applications. My approach combines creativity with technical expertise to deliver solutions that exceed expectations.
                        </p>
                        <p class="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            I'm constantly learning and exploring new technologies to stay at the forefront of the industry. Let's work together to bring your vision to life!
                        </p>
                        
                        <!-- Skills -->
                        <div class="space-y-4">
                            <div class="skill-item">
                                <div class="flex justify-between mb-2">
                                    <span class="text-gray-700 dark:text-gray-300 font-semibold">Frontend Development</span>
                                    <span class="text-primary dark:text-secondary font-semibold">95%</span>
                                </div>
                                <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div class="skill-bar h-full bg-gradient-to-r from-primary to-secondary rounded-full" data-width="95"></div>
                                </div>
                            </div>
                            
                            <div class="skill-item">
                                <div class="flex justify-between mb-2">
                                    <span class="text-gray-700 dark:text-gray-300 font-semibold">UI/UX Design</span>
                                    <span class="text-primary dark:text-secondary font-semibold">90%</span>
                                </div>
                                <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div class="skill-bar h-full bg-gradient-to-r from-primary to-accent rounded-full" data-width="90"></div>
                                </div>
                            </div>
                            
                            <div class="skill-item">
                                <div class="flex justify-between mb-2">
                                    <span class="text-gray-700 dark:text-gray-300 font-semibold">Backend Development</span>
                                    <span class="text-primary dark:text-secondary font-semibold">85%</span>
                                </div>
                                <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div class="skill-bar h-full bg-gradient-to-r from-secondary to-accent rounded-full" data-width="85"></div>
                                </div>
                            </div>
                            
                            <div class="skill-item">
                                <div class="flex justify-between mb-2">
                                    <span class="text-gray-700 dark:text-gray-300 font-semibold">Mobile Development</span>
                                    <span class="text-primary dark:text-secondary font-semibold">80%</span>
                                </div>
                                <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div class="skill-bar h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full" data-width="80"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Stats -->
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20" data-aos="fade-up" data-aos-delay="200">
                    <div class="text-center">
                        <div class="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 counter" data-target="150">0</div>
                        <div class="text-gray-600 dark:text-gray-400">Projects Completed</div>
                    </div>
                    <div class="text-center">
                        <div class="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 counter" data-target="120">0</div>
                        <div class="text-gray-600 dark:text-gray-400">Happy Clients</div>
                    </div>
                    <div class="text-center">
                        <div class="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 counter" data-target="8">0</div>
                        <div class="text-gray-600 dark:text-gray-400">Years Experience</div>
                    </div>
                    <div class="text-center">
                        <div class="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 counter" data-target="25">0</div>
                        <div class="text-gray-600 dark:text-gray-400">Awards Won</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Portfolio Section -->
        <section id="portfolio" class="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16" data-aos="fade-up">
                    <h2 class="text-4xl sm:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">
                        My <span class="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Portfolio</span>
                    </h2>
                    <div class="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8"></div>
                    <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Explore my latest projects showcasing creativity, innovation, and technical excellence
                    </p>
                </div>
                
                <!-- Filter Buttons -->
                <div class="flex flex-wrap justify-center gap-4 mb-12" data-aos="fade-up" data-aos-delay="200">
                    <button class="filter-btn active px-6 py-2 rounded-full font-semibold transition-all duration-300" data-filter="all">
                        All Projects
                    </button>
                    <button class="filter-btn px-6 py-2 rounded-full font-semibold transition-all duration-300" data-filter="web">
                        Web Design
                    </button>
                    <button class="filter-btn px-6 py-2 rounded-full font-semibold transition-all duration-300" data-filter="app">
                        Mobile Apps
                    </button>
                    <button class="filter-btn px-6 py-2 rounded-full font-semibold transition-all duration-300" data-filter="brand">
                        Branding
                    </button>
                </div>
                
                <!-- Portfolio Grid -->
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <!-- Project 1 -->
                    <div class="portfolio-item" data-category="web" data-aos="fade-up" data-aos-delay="100">
                        <div class="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div class="aspect-video bg-gradient-to-br from-primary to-secondary overflow-hidden">
                                <div class="absolute inset-0 flex items-center justify-center text-white">
                                    <i class="fas fa-laptop-code text-6xl opacity-50"></i>
                                </div>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                <div class="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 class="text-xl font-bold text-white mb-2">E-Commerce Platform</h3>
                                    <p class="text-gray-200 mb-4">Modern online shopping experience</p>
                                    <div class="flex gap-2">
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">React</span>
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">Node.js</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Project 2 -->
                    <div class="portfolio-item" data-category="app" data-aos="fade-up" data-aos-delay="200">
                        <div class="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div class="aspect-video bg-gradient-to-br from-secondary to-accent overflow-hidden">
                                <div class="absolute inset-0 flex items-center justify-center text-white">
                                    <i class="fas fa-mobile-alt text-6xl opacity-50"></i>
                                </div>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                <div class="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 class="text-xl font-bold text-white mb-2">Fitness Tracking App</h3>
                                    <p class="text-gray-200 mb-4">Track workouts and achieve goals</p>
                                    <div class="flex gap-2">
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">React Native</span>
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">Firebase</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Project 3 -->
                    <div class="portfolio-item" data-category="brand" data-aos="fade-up" data-aos-delay="300">
                        <div class="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div class="aspect-video bg-gradient-to-br from-accent to-primary overflow-hidden">
                                <div class="absolute inset-0 flex items-center justify-center text-white">
                                    <i class="fas fa-palette text-6xl opacity-50"></i>
                                </div>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                <div class="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 class="text-xl font-bold text-white mb-2">Brand Identity Design</h3>
                                    <p class="text-gray-200 mb-4">Complete branding solution</p>
                                    <div class="flex gap-2">
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">Illustrator</span>
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">Figma</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Project 4 -->
                    <div class="portfolio-item" data-category="web" data-aos="fade-up" data-aos-delay="100">
                        <div class="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div class="aspect-video bg-gradient-to-br from-purple-500 to-pink-500 overflow-hidden">
                                <div class="absolute inset-0 flex items-center justify-center text-white">
                                    <i class="fas fa-chart-line text-6xl opacity-50"></i>
                                </div>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                <div class="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 class="text-xl font-bold text-white mb-2">Analytics Dashboard</h3>
                                    <p class="text-gray-200 mb-4">Real-time data visualization</p>
                                    <div class="flex gap-2">
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">Vue.js</span>
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">D3.js</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Project 5 -->
                    <div class="portfolio-item" data-category="app" data-aos="fade-up" data-aos-delay="200">
                        <div class="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div class="aspect-video bg-gradient-to-br from-green-500 to-teal-500 overflow-hidden">
                                <div class="absolute inset-0 flex items-center justify-center text-white">
                                    <i class="fas fa-comments text-6xl opacity-50"></i>
                                </div>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                <div class="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 class="text-xl font-bold text-white mb-2">Social Messaging App</h3>
                                    <p class="text-gray-200 mb-4">Real-time chat application</p>
                                    <div class="flex gap-2">
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">Flutter</span>
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">WebSocket</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Project 6 -->
                    <div class="portfolio-item" data-category="web" data-aos="fade-up" data-aos-delay="300">
                        <div class="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div class="aspect-video bg-gradient-to-br from-orange-500 to-red-500 overflow-hidden">
                                <div class="absolute inset-0 flex items-center justify-center text-white">
                                    <i class="fas fa-utensils text-6xl opacity-50"></i>
                                </div>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                <div class="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 class="text-xl font-bold text-white mb-2">Restaurant Website</h3>
                                    <p class="text-gray-200 mb-4">Online ordering system</p>
                                    <div class="flex gap-2">
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">Next.js</span>
                                        <span class="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full">Stripe</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section id="testimonials" class="py-20 bg-white dark:bg-gray-800 transition-colors duration-300 overflow-hidden">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16" data-aos="fade-up">
                    <h2 class="text-4xl sm:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">
                        Client <span class="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Testimonials</span>
                    </h2>
                    <div class="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8"></div>
                    <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        What clients say about working with me
                    </p>
                </div>
                
                <!-- Testimonials Carousel -->
                <div class="relative max-w-4xl mx-auto" data-aos="fade-up" data-aos-delay="200">
                    <div class="testimonial-container">
                        <!-- Testimonial 1 -->
                        <div class="testimonial-slide active">
                            <div class="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 shadow-xl">
                                <div class="flex items-center mb-6">
                                    <div class="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white text-2xl font-bold">
                                        JS
                                    </div>
                                    <div class="ml-4">
                                        <h4 class="text-lg font-bold text-gray-900 dark:text-white">John Smith</h4>
                                        <p class="text-gray-600 dark:text-gray-400">CEO, Tech Innovations</p>
                                    </div>
                                </div>
                                <div class="flex mb-4">
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                </div>
                                <p class="text-gray-700 dark:text-gray-300 text-lg leading-relaxed italic">
                                    "Absolutely exceptional work! The attention to detail and creative solutions exceeded our expectations. Our website traffic increased by 200% after the redesign. Highly recommended!"
                                </p>
                            </div>
                        </div>
                        
                        <!-- Testimonial 2 -->
                        <div class="testimonial-slide">
                            <div class="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 shadow-xl">
                                <div class="flex items-center mb-6">
                                    <div class="w-16 h-16 rounded-full bg-gradient-to-r from-secondary to-accent flex items-center justify-center text-white text-2xl font-bold">
                                        SM
                                    </div>
                                    <div class="ml-4">
                                        <h4 class="text-lg font-bold text-gray-900 dark:text-white">Sarah Miller</h4>
                                        <p class="text-gray-600 dark:text-gray-400">Founder, Creative Studio</p>
                                    </div>
                                </div>
                                <div class="flex mb-4">
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                </div>
                                <p class="text-gray-700 dark:text-gray-300 text-lg leading-relaxed italic">
                                    "Working together was a fantastic experience. Professional, responsive, and incredibly talented. The mobile app design was pixel-perfect and our users love it!"
                                </p>
                            </div>
                        </div>
                        
                        <!-- Testimonial 3 -->
                        <div class="testimonial-slide">
                            <div class="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 shadow-xl">
                                <div class="flex items-center mb-6">
                                    <div class="w-16 h-16 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center text-white text-2xl font-bold">
                                        DW
                                    </div>
                                    <div class="ml-4">
                                        <h4 class="text-lg font-bold text-gray-900 dark:text-white">David Wilson</h4>
                                        <p class="text-gray-600 dark:text-gray-400">Director, E-Commerce Solutions</p>
                                    </div>
                                </div>
                                <div class="flex mb-4">
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                    <i class="fas fa-star text-yellow-400"></i>
                                </div>
                                <p class="text-gray-700 dark:text-gray-300 text-lg leading-relaxed italic">
                                    "Outstanding developer who transformed our vision into reality. The e-commerce platform performs flawlessly and our sales have tripled. Worth every penny!"
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Navigation Arrows -->
                    <button class="testimonial-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="testimonial-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                    
                    <!-- Dots Navigation -->
                    <div class="flex justify-center mt-8 gap-3">
                        <button class="testimonial-dot active w-3 h-3 rounded-full bg-primary" data-index="0"></button>
                        <button class="testimonial-dot w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600" data-index="1"></button>
                        <button class="testimonial-dot w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600" data-index="2"></button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16" data-aos="fade-up">
                    <h2 class="text-4xl sm:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">
                        Get In <span class="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Touch</span>
                    </h2>
                    <div class="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-8"></div>
                    <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Have a project in mind? Let's work together to create something amazing!
                    </p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    <!-- Contact Info -->
                    <div data-aos="fade-right" data-aos-duration="1000">
                        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Let's Talk</h3>
                        <p class="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        </p>
                        
                        <div class="space-y-6">
                            <div class="flex items-start">
                                <div class="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white flex-shrink-0">
                                    <i class="fas fa-envelope"></i>
                                </div>
                                <div class="ml-4">
                                    <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">Email</h4>
                                    <a href="mailto:contact@example.com" class="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                                        contact@example.com
                                    </a>
                                </div>
                            </div>
                            
                            <div class="flex items-start">
                                <div class="w-12 h-12 rounded-lg bg-gradient-to-r from-secondary to-accent flex items-center justify-center text-white flex-shrink-0">
                                    <i class="fas fa-phone"></i>
                                </div>
                                <div class="ml-4">
                                    <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">Phone</h4>
                                    <a href="tel:+1234567890" class="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                                        +1 (234) 567-890
                                    </a>
                                </div>
                            </div>
                            
                            <div class="flex items-start">
                                <div class="w-12 h-12 rounded-lg bg-gradient-to-r from-accent to-primary flex items-center justify-center text-white flex-shrink-0">
                                    <i class="fas fa-map-marker-alt"></i>
                                </div>
                                <div class="ml-4">
                                    <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">Location</h4>
                                    <p class="text-gray-600 dark:text-gray-400">
                                        San Francisco, CA, USA
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Social Links -->
                        <div class="flex gap-4 mt-8">
                            <a href="#" class="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110">
                                <i class="fab fa-github"></i>
                            </a>
                            <a href="#" class="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110">
                                <i class="fab fa-linkedin"></i>
                            </a>
                            <a href="#" class="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110">
                                <i class="fab fa-twitter"></i>
                            </a>
                            <a href="#" class="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110">
                                <i class="fab fa-dribbble"></i>
                            </a>
                        </div>
                    </div>
                    
                    <!-- Contact Form -->
                    <div data-aos="fade-left" data-aos-duration="1000">
                        <form id="contact-form" class="space-y-6">
                            <div>
                                <label class="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Name *</label>
                                <input type="text" name="name" required class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300" placeholder="Your name">
                            </div>
                            
                            <div>
                                <label class="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Email *</label>
                                <input type="email" name="email" required class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300" placeholder="your.email@example.com">
                            </div>
                            
                            <div>
                                <label class="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Subject</label>
                                <input type="text" name="subject" class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300" placeholder="How can I help?">
                            </div>
                            
                            <div>
                                <label class="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Message *</label>
                                <textarea name="message" required rows="5" class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 resize-none" placeholder="Tell me about your project..."></textarea>
                            </div>
                            
                            <button type="submit" class="w-full px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                                <span>Send Message</span>
                                <i class="fas fa-paper-plane"></i>
                            </button>
                            
                            <div id="form-message" class="hidden p-4 rounded-lg text-center font-semibold"></div>
                        </form>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-gray-900 text-white py-12">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <h3 class="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-4">
                        Portfolio
                    </h3>
                    <p class="text-gray-400 mb-6">
                        Crafting digital experiences that inspire and innovate
                    </p>
                    <div class="flex justify-center space-x-6 mb-6">
                        <a href="#" class="text-gray-400 hover:text-primary transition-colors hover:scale-110 transform duration-300">
                            <i class="fab fa-github text-2xl"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-primary transition-colors hover:scale-110 transform duration-300">
                            <i class="fab fa-linkedin text-2xl"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-primary transition-colors hover:scale-110 transform duration-300">
                            <i class="fab fa-twitter text-2xl"></i>
                        </a>
                        <a href="#" class="text-gray-400 hover:text-primary transition-colors hover:scale-110 transform duration-300">
                            <i class="fab fa-dribbble text-2xl"></i>
                        </a>
                    </div>
                    <div class="border-t border-gray-800 pt-6">
                        <p class="text-gray-500 text-sm">
                            &copy; 2024 Portfolio. All rights reserved. Made with <i class="fas fa-heart text-red-500"></i> and creativity.
                        </p>
                    </div>
                </div>
            </div>
        </footer>

        <!-- Back to Top Button -->
        <button id="back-to-top" class="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 opacity-0 pointer-events-none hover:scale-110 z-40">
            <i class="fas fa-arrow-up"></i>
        </button>

        <!-- Scripts -->
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

export default app
