'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaLaptopCode,
  FaMobileAlt,
  FaPalette,
  FaChartLine,
  FaComments,
  FaUtensils,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaArrowUp,
  FaMoon,
  FaSun,
  FaWhatsapp,
  FaBars,
} from 'react-icons/fa'

const projectItems = [
  {
    id: 'ecommerce',
    category: 'web',
    title: 'E-Commerce Platform',
    description: 'Modern online shopping experience',
    tags: ['React', 'Node.js'],
    icon: <FaLaptopCode size={32} />,
    gradient: 'from-primary to-secondary',
  },
  {
    id: 'fitness',
    category: 'app',
    title: 'Fitness Tracking App',
    description: 'Track workouts and achieve goals',
    tags: ['React Native', 'Firebase'],
    icon: <FaMobileAlt size={32} />,
    gradient: 'from-secondary to-accent',
  },
  {
    id: 'branding',
    category: 'brand',
    title: 'Brand Identity Design',
    description: 'Complete branding solution',
    tags: ['Illustrator', 'Figma'],
    icon: <FaPalette size={32} />,
    gradient: 'from-accent to-primary',
  },
  {
    id: 'dashboard',
    category: 'web',
    title: 'Analytics Dashboard',
    description: 'Real-time data visualization',
    tags: ['Vue.js', 'D3.js'],
    icon: <FaChartLine size={32} />,
    gradient: 'from-purple-800 to-pink-800',
  },
  {
    id: 'messaging',
    category: 'app',
    title: 'Social Messaging App',
    description: 'Real-time chat application',
    tags: ['Flutter', 'WebSocket'],
    icon: <FaComments size={32} />,
    gradient: 'from-green-800 to-teal-800',
  },
  {
    id: 'restaurant',
    category: 'web',
    title: 'Restaurant Website',
    description: 'Online ordering system',
    tags: ['Next.js', 'Stripe'],
    icon: <FaUtensils size={32} />,
    gradient: 'from-orange-800 to-red-800',
  },
]

const testimonials = [
  {
    name: 'Jamilu Jibrin Osidoma',
    title: 'Head of e-Library',
    quote:
      'Absolutely exceptional work! The attention to detail and creative solutions exceeded our expectations. Our website traffic increased by 200% after the redesign. Highly recommended!',
    initials: 'JJO',
  },
  {
    name: 'Muktar Suleiman',
    title: 'Founder, Qvotech software solution',
    quote:
      'Working together was a fantastic experience. Professional, responsive, and incredibly talented. The mobile app design was pixel-perfect and our users love it!',
    initials: 'MS',
  },
  {
    name: 'David Wilson',
    title: 'Director, E-Commerce Solutions',
    quote:
      'Outstanding developer who transformed our vision into reality. The e-commerce platform performs flawlessly and our sales have tripled. Worth every penny!',
    initials: 'DW',
  },
]

const sections = ['home', 'about', 'portfolio', 'testimonials', 'contact'] as const

type SectionId = (typeof sections)[number]

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const initialFormState: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [formState, setFormState] = useState<FormState>(initialFormState)
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const followerRef = useRef<HTMLDivElement | null>(null)

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projectItems
        : projectItems.filter((project) => project.category === activeFilter),
    [activeFilter]
  )

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    const initialTheme = savedTheme ? savedTheme === 'dark' : true
    setIsDarkMode(initialTheme)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
    window.localStorage.setItem('portfolio-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140
      let current: SectionId = 'home'
      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId)
        if (!section) return
        if (scrollY >= section.offsetTop) {
          current = sectionId
        }
      })
      setActiveSection(current)
      setShowBackToTop(window.scrollY > 300)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number

      constructor() {
        this.x = Math.random() * (canvas?.width ?? 0)
        this.y = Math.random() * (canvas?.height ?? 0)
        this.size = Math.random() * 2 + 1
        this.speedX = Math.random() * 1 - 0.5
        this.speedY = Math.random() * 1 - 0.5
        this.opacity = Math.random() * 0.4 + 0.2
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        const width = canvas?.width ?? 0
        const height = canvas?.height ?? 0

        if (this.x > width) this.x = 0
        if (this.x < 0) this.x = width
        if (this.y > height) this.y = 0
        if (this.y < 0) this.y = height
      }

      draw() {
        if (!ctx) return
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const particles: Particle[] = Array.from({ length: 90 }, () => new Particle())
    let animationFrame = 0

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < 100) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.08 * (1 - distance / 100)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })
      connectParticles()
      animationFrame = requestAnimationFrame(animate)
    }

    resizeCanvas()
    animate()
    window.addEventListener('resize', resizeCanvas)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    const handleMove = (event: MouseEvent) => {
      const { clientX, clientY } = event
      cursor.style.left = `${clientX}px`
      cursor.style.top = `${clientY}px`
      follower.style.left = `${clientX}px`
      follower.style.top = `${clientY}px`
    }

    const handleEnter = () => {
      cursor.style.transform = 'scale(1.5)'
      follower.style.transform = 'scale(1.5)'
    }

    const handleLeave = () => {
      cursor.style.transform = 'scale(1)'
      follower.style.transform = 'scale(1)'
    }

    document.addEventListener('mousemove', handleMove)
    document.querySelectorAll('a, button').forEach((element) => {
      element.addEventListener('mouseenter', handleEnter)
      element.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      document.removeEventListener('mousemove', handleMove)
      document.querySelectorAll('a, button').forEach((element) => {
        element.removeEventListener('mouseenter', handleEnter)
        element.removeEventListener('mouseleave', handleLeave)
      })
    }
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % testimonials.length)
    }, 5500)

    return () => window.clearInterval(interval)
  }, [])

  const handleFormChange = (key: keyof FormState, value: string) => {
    setFormState((state) => ({ ...state, [key]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setFormStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setFormStatus({ type: 'success', message: result.message })
        setFormState(initialFormState)
      } else {
        setFormStatus({ type: 'error', message: result.error || 'Could not send message.' })
      }
    } catch (error) {
      setFormStatus({ type: 'error', message: 'Unable to send message. Please try again later.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative overflow-hidden preload">
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />

      <nav className="fixed inset-x-0 top-0 z-50 bg-white/80 dark:bg-slate-950/90 border-b border-slate-200 dark:border-slate-800 backdrop-blur-lg transition-all duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            <a href="#home" className="text-2xl font-bold bg-gradient-to-b from-primary via-secondary to-accent bg-clip-text text-transparent hover:scale-110 transition-transform duration-300">
              I-Smile
            </a>
            <div className="hidden md:flex items-center space-x-8">
              {sections.map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`nav-link text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors ${activeSection === section ? 'active font-semibold' : ''}`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
              <button
                type="button"
                onClick={() => setIsDarkMode((value) => !value)}
                className="p-2 rounded-xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100 hover:scale-110 transition-transform duration-300"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <FaSun /> : <FaMoon />}
              </button>
            </div>
            <button
              type="button"
              className="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Toggle menu"
            >
              <FaBars className="text-slate-900 text-xl" />
            </button>
          </div>
        </div>
        <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800`}
>
          <div className="container mx-auto px-4 py-4 space-y-3">
            {sections.map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className="block rounded-2xl px-4 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setIsDarkMode((value) => !value)}
              className="w-full rounded-2xl px-4 py-2 text-left text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      </nav>

      <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden bg-white dark:bg-slate-950">
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-4xl mx-auto" style={{ animationDelay: '100ms' }}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black leading-tight">
                <span className="block  text-gray-600 dark:text-slate-300 mb-2">Creative</span>
                <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Developer</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
                Crafting digital experiences that inspire and innovate.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-base font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-primary/70 bg-slate-950/90 px-8 py-4 text-base font-semibold text-primary transition duration-300 hover:bg-primary hover:text-white"
                >
                  Get In Touch
                </a>
              </div>
              <div className="mt-12 flex items-center justify-center gap-5">
                {[
                  { icon: <FaGithub />, href: 'https://github.com/Homie212' },
                  { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/ibrahim-tukur-b76519247' },
                  { icon: <FaTwitter />, href: 'https://www.x.com/@homie212' },
                  { icon: <FaWhatsapp />, href: 'https://wa.me/qr/42ETMW2SVDJBM1' },
                ].map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-200 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 transition-transform duration-300 hover:-translate-y-1 hover:text-primary"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-24 bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-sm uppercase tracking-[0.35em] text-primary font-semibold">About Me</p>
              <h2 className="mt-4 text-4xl sm:text-5xl font-display font-black tracking-tight">Passionate about creating exceptional digital experiences</h2>
              <div className="mt-6 mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="relative mx-auto max-w-xl">
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-r from-primary to-accent blur-3xl opacity-25" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[2rem] bg-gray-700 p-8 shadow-soft">
                  <div className="aspect-square flex items-center justify-center rounded-[1.75rem] bg-slate-800">
                      <img src="/developer.jpg" alt="my image"/>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">With years of experience in web development and design, I specialize in creating beautiful, functional, and user-friendly webapps and applications. My approach combines creativity with technical expertise to deliver solutions that exceed expectations.</p>
                <p className="mt-6 text-slate-600 dark:text-slate-300 leading-relaxed text-lg">I'm constantly learning and exploring new technologies to stay at the forefront of the industry. Let's work together to bring your vision to life.</p>
                <div className="mt-10 space-y-5">
                  {[
                    { label: 'Frontend Development', value: 95 },
                    { label: 'UI/UX Design', value: 90 },
                    { label: 'Backend Development', value: 45 },
                    { label: 'Mobile Development', value: 65 },
                  ].map((skill) => (
                    <div key={skill.label}>
                      <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-300">
                        <span>{skill.label}</span>
                        <span className="text-primary dark:text-secondary">{skill.value}%</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div className="skill-bar h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${skill.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { value: '13', label: 'Projects Completed' },
                { value: '42+', label: 'Happy Clients' },
                { value: '4+', label: 'Years Experience' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-[2rem] bg-slate-100 dark:bg-slate-950/90 p-8 text-center shadow-soft text-slate-900 dark:text-slate-100">
                  <p className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">{stat.value}</p>
                  <p className="mt-3 text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="py-24 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="mt-4 text-4xl sm:text-5xl font-display font-black tracking-tight">My Portfolio</h2>
              <div className="mt-6 mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary to-accent" />
              <p className="mt-6 text-slate-400 max-w-2xl mx-auto">Explore my latest projects showcasing creativity, innovation, and technical excellence.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {['all', 'web', 'app', 'brand'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setActiveFilter(type)}
                  className={`filter-btn rounded-full px-6 py-3 font-semibold transition ${activeFilter === type ? 'bg-gradient-to-r from-primary to-accent text-white shadow-soft' : 'bg-slate-200 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-900'}`}
                >
                  {type === 'all' ? 'All Projects' : type === 'web' ? 'Web Design' : type === 'app' ? 'Mobile Apps' : 'Branding'}
                </button>
              ))}
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <div key={project.id} className="group overflow-hidden rounded-[2rem] bg-white text-slate-950 shadow-xl transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                    <div className="absolute inset-0 flex h-full w-full items-center justify-center text-slate-100 opacity-80">{project.icon}</div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 transition-transform duration-500 translate-y-6 group-hover:translate-y-0">
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                      <p className="mt-2 text-slate-200">{project.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-100">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-24 bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-[0.35em] text-primary font-semibold">Testimonials</p>
              <h2 className="mt-4 text-4xl sm:text-5xl font-display font-black tracking-tight">Client Testimonials</h2>
              <div className="mt-6 mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary to-accent" />
              <p className="mt-6 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">What clients say about working with me</p>
            </div>
            <div className="relative max-w-4xl mx-auto">
              <div className="testimonial-container min-h-[360px] overflow-hidden rounded-[2rem] bg-slate-100 dark:bg-slate-900 p-8 shadow-soft text-slate-900 dark:text-slate-100">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.name}
                    className={`testimonial-slide transition-all duration-500 ${testimonialIndex === index ? 'relative opacity-100 translate-x-0' : 'absolute inset-0 opacity-0 translate-x-10 pointer-events-none'}`}
                  >
                    {testimonialIndex === index && (
                      <div className="space-y-6 text-slate-100">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r from-primary to-accent text-xl font-bold text-white">{testimonial.initials}</div>
                          <div>
                            <h3 className="text-2xl text-gray-900 dark:text-slate-100 font-semibold">{testimonial.name}</h3>
                            <p className="text-slate-500 dark:text-slate-300">{testimonial.title}</p>
                          </div>
                        </div>
                        <div className="flex gap-1 m-6 text-yellow-400">
                          {[...Array(5)].map((_, starIndex) => (
                            <span key={starIndex}>★</span>
                          ))}
                        </div>
                        <p className="text-lg m-6 leading-relaxed text-slate-700 dark:text-slate-300 italic">"{testimonial.quote}"</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="testimonial-prev absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white text-slate-900 shadow-xl p-4 transition-transform duration-300 hover:-translate-x-1 hover:bg-primary hover:text-white"
                onClick={() => setTestimonialIndex((index) => (index - 1 + testimonials.length) % testimonials.length)}
                aria-label="Previous testimonial"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="testimonial-next absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white text-slate-900 shadow-xl p-4 transition-transform duration-300 hover:translate-x-1 hover:bg-primary hover:text-white"
                onClick={() => setTestimonialIndex((index) => (index + 1) % testimonials.length)}
                aria-label="Next testimonial"
              >
                <FaChevronRight />
              </button>
              <div className="mt-8 flex justify-center gap-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`testimonial-dot h-3 rounded-full transition-all duration-300 ${testimonialIndex === index ? 'w-8 bg-primary' : 'w-3 bg-slate-400'}`}
                    onClick={() => setTestimonialIndex(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-[0.35em] text-primary font-semibold">Contact</p>
              <h2 className="mt-4 text-4xl sm:text-5xl font-display font-black tracking-tight">Get In Touch</h2>
              <div className="mt-6 mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary to-accent" />
              <p className="mt-6 text-slate-400 max-w-2xl mx-auto">Have a project in mind? Let's work together to create something amazing!</p>
            </div>
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="space-y-8 rounded-[2rem] bg-white/5 p-8 shadow-soft backdrop-blur-xl">
                <div>
                  <h3 className="text-2xl font-semibold text-white">Let's Talk</h3>
                  <p className="mt-4 text-slate-400 leading-relaxed">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-r from-primary to-secondary text-white">
                      <FaEnvelope />
                    </div>
                    <div>
                      <h4 className="font-semibold">Email</h4>
                      <a href="mailto:itukur212@gmail.com" className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors">itukur212@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-r from-secondary to-accent text-white">
                      <FaPhone />
                    </div>
                    <div>
                      <h4 className="font-semibold">Phone</h4>
                      <a href="tel:+2347065587313" className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors">+234 (706) 558-7373</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-r from-accent to-primary text-white">
                      <FaMapMarkerAlt />
                    </div>
                    <div>
                      <h4 className="font-semibold">Location</h4>
                      <p className="text-slate-400 hover:text-slate-700 dark:hover:text-white">GRA keffi, FCT, NG</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  {[
                    { icon: <FaGithub />, href: 'https://github.com/Homie212' },
                    { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/ibrahim-tukur-b76519247' },
                    { icon: <FaTwitter />, href: 'https://www.x.com/@homie212' },
                    { icon: <FaWhatsapp />, href: 'https://wa.me/qr/42ETMW2SVDJBM1' },
                  ].map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-200 dark:bg-slate-900 text-slate-700 dark:text-slate-300 transition hover:bg-primary hover:text-white"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] bg-white/5 p-8 shadow-soft backdrop-blur-xl">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-400">Name <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(event) => handleFormChange('name', event.target.value)}
                    required
                    className="w-full rounded-3xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 px-5 py-4 text-slate-900 dark:text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder-slate-400 dark:placeholder-slate-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-400">Email <span className="text-red-400">*</span></label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(event) => handleFormChange('email', event.target.value)}
                    required
                    className="w-full rounded-3xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 px-5 py-4 text-slate-900 dark:text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder-slate-400 dark:placeholder-slate-500"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-400">Subject</label>
                  <input
                    type="text"
                    value={formState.subject}
                    onChange={(event) => handleFormChange('subject', event.target.value)}
                    className="w-full rounded-3xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 px-5 py-4 text-slate-900 dark:text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder-slate-400 dark:placeholder-slate-500"
                    placeholder="How can I help?"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-400">Message <span className="text-red-400">*</span></label>
                  <textarea
                    value={formState.message}
                    onChange={(event) => handleFormChange('message', event.target.value)}
                    required
                    rows={5}
                    className="w-full rounded-3xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 px-5 py-4 text-slate-900 dark:text-slate-100 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none placeholder-slate-400 dark:placeholder-slate-500"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-base font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'} <FaPaperPlane />
                </button>
                {formStatus ? (
                  <div className={`rounded-3xl p-4 text-center font-semibold ${formStatus.type === 'success' ? 'bg-emerald-500/15 text-emerald-200' : 'bg-rose-500/15 text-rose-200'}`}>
                    {formStatus.message}
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 py-12 transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold bg-gradient-to-b from-primary to-accent bg-clip-text text-transparent">i-smile</h3>
          <p className="mt-4 text-slate-400">Crafting digital experiences that inspire and innovate.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {[
              { icon: <FaGithub />, href: 'https://github.com/Homie212' },
              { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/ibrahim-tukur-b76519247' },
              { icon: <FaTwitter />, href: 'https://www.x.com/@homie212' },
              { icon: <FaWhatsapp />, href: 'https://wa.me/qr/42ETMW2SVDJBM1' },
            ].map((item, index) => (
              <a
                key={index}
                href={item.href}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-200 dark:bg-slate-900 text-slate-700 dark:text-slate-300 transition hover:bg-primary hover:text-white"
              >
                {item.icon}
              </a>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate-500">&copy; {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`back-to-top fixed bottom-8 right-8 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-2xl transition-all duration-300 ${showBackToTop ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </button>
    </div>
  )
}
