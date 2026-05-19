'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Github, Linkedin, Mail, MessageSquare, Download, ExternalLink,
  Code, Database, Layout, Server, Cpu, Shield, GraduationCap,
  Star, GitFork, Eye, Users, Briefcase, Award, Zap,
  Menu, X, ArrowUpRight, Sparkles
} from 'lucide-react'

const skills = [
  { name: 'PHP', level: 95, icon: <Code className="w-5 h-5" /> },
  { name: 'Laravel', level: 95, icon: <Layout className="w-5 h-5" /> },
  { name: 'MySQL', level: 90, icon: <Database className="w-5 h-5" /> },
  { name: 'REST APIs', level: 92, icon: <Server className="w-5 h-5" /> },
  { name: 'JavaScript', level: 88, icon: <Code className="w-5 h-5" /> },
  { name: 'Vue.js', level: 85, icon: <Layout className="w-5 h-5" /> },
  { name: 'React', level: 85, icon: <Layout className="w-5 h-5" /> },
  { name: 'Git & GitHub', level: 90, icon: <Github className="w-5 h-5" /> },
  { name: 'Linux', level: 85, icon: <Cpu className="w-5 h-5" /> },
  { name: 'Docker', level: 80, icon: <Server className="w-5 h-5" /> },
  { name: 'API Security', level: 88, icon: <Shield className="w-5 h-5" /> },
  { name: 'System Design', level: 85, icon: <Server className="w-5 h-5" /> },
]

const experiences = [
  {
    year: '2020 - Present',
    title: 'Senior Full Stack Developer',
    company: 'Tech Company',
    description: 'Leading full-stack development projects, mentoring junior developers, and architecting scalable systems using Laravel and modern frontend technologies.'
  },
  {
    year: '2018 - 2020',
    title: 'Backend Developer',
    company: 'Software Solutions',
    description: 'Developed RESTful APIs, optimized database queries, and implemented authentication systems for enterprise applications.'
  },
  {
    year: '2016 - 2018',
    title: 'PHP Developer',
    company: 'Web Agency',
    description: 'Built dynamic web applications, integrated third-party APIs, and maintained legacy PHP systems.'
  },
  {
    year: '2015 - Present',
    title: 'Technical Instructor & Mentor',
    company: 'Freelance',
    description: 'Teaching PHP, Laravel, and full-stack development to aspiring developers. Conducting workshops and creating educational content.'
  }
]

const projects = [
  {
    title: 'Enterprise ERP System',
    description: 'Comprehensive enterprise resource planning system with inventory management, accounting, and HR modules.',
    technologies: ['Laravel', 'MySQL', 'Vue.js', 'Docker'],
    features: ['Multi-tenant architecture', 'Role-based access control', 'Real-time notifications', 'Advanced reporting'],
    github: '#',
    demo: '#',
    image: '🏢'
  },
  {
    title: 'Appointment Booking System',
    description: 'Scheduling platform for service-based businesses with calendar integration and automated reminders.',
    technologies: ['Laravel', 'React', 'MySQL', 'Twilio'],
    features: ['Calendar sync', 'SMS/email reminders', 'Payment integration', 'Client portal'],
    github: '#',
    demo: '#',
    image: '📅'
  },
  {
    title: 'HR Management Dashboard',
    description: 'Complete HR management solution with employee onboarding, leave management, and performance tracking.',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'Redis'],
    features: ['Employee database', 'Leave management', 'Performance reviews', 'Document management'],
    github: '#',
    demo: '#',
    image: '👥'
  },
  {
    title: 'E-commerce Platform',
    description: 'Full-featured online store with product catalog, shopping cart, and payment gateway integration.',
    technologies: ['Laravel', 'MySQL', 'Stripe', 'Redis'],
    features: ['Product management', 'Shopping cart', 'Multiple payment gateways', 'Order tracking'],
    github: '#',
    demo: '#',
    image: '🛒'
  },
  {
    title: 'Learning Management System',
    description: 'Educational platform for creating and delivering online courses with progress tracking and certifications.',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'AWS S3'],
    features: ['Course creation', 'Video streaming', 'Quizzes & assignments', 'Certificates'],
    github: '#',
    demo: '#',
    image: '📚'
  },
  {
    title: 'REST API SaaS Backend',
    description: 'Scalable API backend service with authentication, rate limiting, and comprehensive documentation.',
    technologies: ['Laravel', 'MySQL', 'Redis', 'Docker'],
    features: ['JWT authentication', 'Rate limiting', 'API documentation', 'Analytics dashboard'],
    github: '#',
    demo: '#',
    image: '⚡'
  }
]

const services = [
  {
    icon: <Code className="w-8 h-8" />,
    title: 'Full Stack Web Development',
    description: 'Building complete web applications from frontend to backend using modern technologies and best practices.'
  },
  {
    icon: <Server className="w-8 h-8" />,
    title: 'Laravel Backend Development',
    description: 'Creating robust, scalable backend systems with Laravel framework following clean architecture principles.'
  },
  {
    icon: <Layout className="w-8 h-8" />,
    title: 'API Development',
    description: 'Designing and building RESTful APIs with proper authentication, documentation, and security measures.'
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: 'System Architecture',
    description: 'Architecting scalable, maintainable systems that can handle growth and complexity efficiently.'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Database Optimization',
    description: 'Optimizing database performance, designing efficient schemas, and implementing caching strategies.'
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'Technical Mentoring',
    description: 'Providing one-on-one mentoring, code reviews, and guidance for developers at all skill levels.'
  }
]

const testimonials = [
  {
    name: 'Ahmed Mohamed',
    role: 'CTO, Tech Startup',
    content: 'An exceptional developer who delivers clean, maintainable code. His expertise in Laravel is unmatched and he always exceeds expectations.',
    avatar: '👨‍💼'
  },
  {
    name: 'Sara Ali',
    role: 'Product Manager',
    content: 'Working with him was a game-changer for our team. He not only built amazing features but also mentored junior developers effectively.',
    avatar: '👩‍💻'
  },
  {
    name: 'Omar Hassan',
    role: 'Founder, Agency',
    content: 'His attention to detail and commitment to quality is remarkable. Every project he delivers is production-ready and highly scalable.',
    avatar: '👨‍🎓'
  }
]

const githubStats = {
  repos: 50,
  stars: 230,
  forks: 120,
  followers: 450,
  contributions: 1250,
  languages: ['PHP', 'JavaScript', 'Vue', 'TypeScript', 'CSS']
}

function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(147, 51, 234, 0.15), transparent 40%)`
      }}
    />
  )
}

function Section({ children, id, className = '' }: { children: React.ReactNode, id: string, className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.25']
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1])
  const y = useTransform(scrollYProgress, [0, 1], [50, 0])

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ opacity, y }}
      className={`py-20 px-4 md:px-8 ${className}`}
    >
      {children}
    </motion.section>
  )
}

function AnimatedCounter({ value, suffix = '' }: { value: number, suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useSpring(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isInView.set(1)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isInView])

  useEffect(() => {
    let animationFrame: number
    const duration = 2000
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(value * easeOut))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <CursorGlow />
      
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/50"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <motion.a
            href="#"
            className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            Dev<span className="text-white">Portfolio</span>
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6">
            {['About', 'Skills', 'Experience', 'Projects', 'Services', 'Testimonials', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gray-950/95 backdrop-blur-xl border-t border-gray-800/50"
          >
            <div className="flex flex-col gap-4 p-4">
              {['About', 'Skills', 'Experience', 'Projects', 'Services', 'Testimonials', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <Section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="mb-8 relative inline-block"
          >
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl shadow-purple-500/20">
              <img
                src="/profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Badge className="mb-4 bg-purple-500/20 text-purple-300 border-purple-500/30 hover:bg-purple-500/30">
              Available for Hire
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent"
          >
            Senior Full Stack Developer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            Laravel Expert | Software Architect | Technical Instructor
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-12"
          >
            Building scalable, high-performance web applications with clean architecture and modern best practices.
            Passionate about mentoring developers and creating impactful solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0 shadow-lg shadow-purple-500/25"
              asChild
            >
              <a href="#projects">View Projects</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-purple-500/50 text-white hover:bg-purple-500/10"
              asChild
            >
              <a href="#contact">Contact Me</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-800"
              asChild
            >
              <a href="#">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </a>
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-1 h-2 bg-purple-500 rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* About Section */}
      <Section id="about" className="bg-gray-950/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </motion.div>

          <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-2xl font-bold mb-4 text-white">Passionate Developer & Educator</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    With over 8 years of experience in full-stack development, I specialize in building scalable,
                    high-performance web applications using PHP and Laravel. My expertise spans from backend
                    architecture to modern frontend technologies.
                  </p>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    I'm deeply passionate about clean architecture, SOLID principles, and writing maintainable
                    code that stands the test of time. Throughout my career, I've worked on enterprise-level
                    projects, from ERP systems to SaaS platforms.
                  </p>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Beyond development, I'm committed to sharing knowledge. As a technical instructor and mentor,
                    I've helped countless developers advance their careers and master modern web development
                    practices.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Briefcase className="w-5 h-5 text-purple-400" />
                      <span>8+ Years Experience</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Users className="w-5 h-5 text-blue-400" />
                      <span>500+ Students Mentored</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Award className="w-5 h-5 text-purple-400" />
                      <span>50+ Projects Delivered</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-2 gap-4"
                >
                  {[
                    { icon: <Code />, label: 'PHP Expert', color: 'from-purple-500 to-blue-500' },
                    { icon: <Layout />, label: 'Laravel Pro', color: 'from-blue-500 to-cyan-500' },
                    { icon: <Database />, label: 'Database Design', color: 'from-purple-500 to-pink-500' },
                    { icon: <GraduationCap />, label: 'Mentor', color: 'from-cyan-500 to-blue-500' }
                  ].map((item, index) => (
                    <Card
                      key={index}
                      className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50 hover:border-purple-500/50 transition-all hover:scale-105"
                    >
                      <CardContent className="p-6 text-center">
                        <div className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                          {item.icon}
                        </div>
                        <p className="text-sm font-medium text-gray-300">{item.label}</p>
                      </CardContent>
                    </Card>
                  ))}
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl hover:border-purple-500/50 transition-all hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-purple-400">
                          {skill.icon}
                        </div>
                        <span className="font-semibold text-white">{skill.name}</span>
                      </div>
                      <span className="text-purple-400 font-bold">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2 bg-gray-800" />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" className="bg-gray-950/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </motion.div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl hover:border-purple-500/50 transition-all">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                      <Badge className="w-fit bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-300 border-purple-500/30">
                        {exp.year}
                      </Badge>
                      <div>
                        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                        <p className="text-purple-400">{exp.company}</p>
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl hover:border-purple-500/50 transition-all overflow-hidden h-full flex flex-col">
                  <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-6xl">
                    {project.image}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-white">{project.title}</CardTitle>
                    <CardDescription className="text-gray-400">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="bg-purple-500/10 text-purple-300 border-purple-500/20">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="space-y-2">
                      {project.features.slice(0, 3).map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </a>
                    </Button>
                    <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* GitHub Section */}
      <Section id="github" className="bg-gray-950/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              GitHub Stats
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </motion.div>

          <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl mb-8">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { icon: <Github className="w-6 h-6" />, label: 'Repositories', value: githubStats.repos },
                  { icon: <Star className="w-6 h-6" />, label: 'Stars', value: githubStats.stars },
                  { icon: <GitFork className="w-6 h-6" />, label: 'Forks', value: githubStats.forks },
                  { icon: <Eye className="w-6 h-6" />, label: 'Contributions', value: githubStats.contributions }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-purple-400 mb-2 flex justify-center">{stat.icon}</div>
                    <div className="text-3xl font-bold text-white mb-1">
                      <AnimatedCounter value={stat.value} />
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Top Languages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {githubStats.languages.map((lang, index) => (
                  <Badge
                    key={index}
                    className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-300 border-purple-500/30 text-sm py-2 px-4"
                  >
                    {lang}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl hover:border-purple-500/50 transition-all h-full">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mb-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-purple-400">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section id="testimonials" className="bg-gray-950/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Testimonials
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl hover:border-purple-500/50 transition-all h-full">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">💬</div>
                    <p className="text-gray-300 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-2xl">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{testimonial.name}</p>
                        <p className="text-sm text-gray-400">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mb-6" />
            <p className="text-gray-400 text-lg">Have a project in mind? Let's discuss how we can work together.</p>
          </motion.div>

          <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl mb-8">
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                    <Input
                      placeholder="Your name"
                      className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <Input
                      type="email"
                      placeholder="your.email@example.com"
                      className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                  <Input
                    placeholder="Project inquiry"
                    className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <Textarea
                    placeholder="Tell me about your project..."
                    rows={6}
                    className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white border-0"
                >
                  Send Message
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: <Mail />, label: 'Email', href: 'mailto:contact@example.com' },
              { icon: <Github />, label: 'GitHub', href: '#' },
              { icon: <Linkedin />, label: 'LinkedIn', href: '#' },
              { icon: <MessageSquare />, label: 'WhatsApp', href: '#' }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-6 py-3 bg-gray-900/50 border border-gray-800 rounded-lg text-gray-300 hover:text-white hover:border-purple-500/50 transition-all"
              >
                {social.icon}
                {social.label}
              </motion.a>
            ))}
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
                Dev<span className="text-white">Portfolio</span>
              </h3>
              <p className="text-gray-400">Building exceptional web experiences with modern technologies.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2">
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">About</a>
                <a href="#projects" className="text-gray-400 hover:text-white transition-colors">Projects</a>
                <a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Connect</h4>
              <div className="flex gap-4">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-500/20 transition-all"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-500/20 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-500/20 transition-all"
                >
                  <Mail className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 DevPortfolio. All rights reserved. Built with Next.js, Tailwind CSS, and Framer Motion.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
