'use client'

import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Github, Linkedin, Mail, MessageSquare, Download, ExternalLink,
  Code, Database, Layout, Server, Cpu, Shield, GraduationCap,
  Star, GitFork, Eye, Users, Briefcase, Award, Zap,
  Menu, X, ArrowUpRight, Sparkles, ChevronRight
} from 'lucide-react'

// Content - KEPT EXACTLY THE SAME
const skills = [
  { name: 'PHP', level: 95, icon: <Code className="w-5 h-5" />, category: 'Backend' },
  { name: 'Laravel', level: 95, icon: <Layout className="w-5 h-5" />, category: 'Backend' },
  { name: 'MySQL', level: 90, icon: <Database className="w-5 h-5" />, category: 'Backend' },
  { name: 'REST APIs', level: 92, icon: <Server className="w-5 h-5" />, category: 'Backend' },
  { name: 'JavaScript', level: 88, icon: <Code className="w-5 h-5" />, category: 'Frontend' },
  { name: 'Vue.js', level: 85, icon: <Layout className="w-5 h-5" />, category: 'Frontend' },
  { name: 'React', level: 85, icon: <Layout className="w-5 h-5" />, category: 'Frontend' },
  { name: 'Git & GitHub', level: 90, icon: <Github className="w-5 h-5" />, category: 'Tools' },
  { name: 'Linux', level: 85, icon: <Cpu className="w-5 h-5" />, category: 'Tools' },
  { name: 'Docker', level: 80, icon: <Server className="w-5 h-5" />, category: 'DevOps' },
  { name: 'API Security', level: 88, icon: <Shield className="w-5 h-5" />, category: 'Security' },
  { name: 'System Design', level: 85, icon: <Server className="w-5 h-5" />, category: 'Architecture' },
]

const experiences = [
  {
    year: 'Aug 2025 – Present',
    title: 'Full Stack PHP Instructor',
    company: 'AMIT | Full Time',
    description: 'Deliver comprehensive training programs in Full Stack Web Development to Pharos University students. Teach and mentor students in modern technologies: React.js, HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap, PHP, MySQL, and Laravel. Design and deliver project-based learning experiences to enable students to build real-world applications. Guide students through complete development cycles, from front-end design to back-end implementation and database integration. Provide support with code reviews, debugging, and industry best practices in software engineering. Prepare students with industry-ready skills to transition successfully into professional software development roles.'
  },
  {
    year: 'Dec 2025 – Present',
    title: 'Back-End Developer',
    company: 'Semi Code | Part Time',
    description: 'Developed backend features for Abraj, a large-scale hotel booking platform. Built and maintained APIs using Laravel. Integrated TBO, WebBeds, and Amazon Payment Services. Optimized performance, database queries, and API workflows. Collaborated with cross-functional teams to deliver production-ready features.'
  },
  {
    year: 'January 2025 – Aug 2025',
    title: 'Junior Software Test Engineer',
    company: 'METI - Software | Full Time',
    description: 'Develops and executes test cases within advanced simulation environments. Designs complex real-world and simulated driving scenarios to validate autonomous vehicle behavior. Tests the integration of different software components within the AV system. Analyzes real-world driving data to create new test scenarios.'
  },
  {
    year: 'Nov 2024 – January 2025',
    title: 'Back-End Developer (Freelancer)',
    company: 'Self-employed | Part Time',
    description: 'Worked on two freelance web development projects using PHP and Laravel, focusing on enhancing legacy code and building scalable backend systems. Refactored a legacy clothing store system into a structured MVC-based Laravel application and converted all logic to API endpoints. Fixed critical database issues, redesigned migrations, and implemented secure user authentication with Laravel Sanctum. Developed a full e-commerce platform with clean MVC architecture, optimized queries, and an integrated admin dashboard. Built dynamic Vue.js front-end to consume the APIs and improve user experience across both projects.'
  }
]

const projects = [
  {
    title: 'Abraj - Hotel Booking Platform',
    description: 'Large-scale hotel booking platform with integrated payment services and multiple API providers.',
    technologies: ['Laravel', 'MySQL', 'TBO API', 'WebBeds API'],
    features: ['Backend API development', 'TBO & WebBeds integration', 'Amazon Payment Services', 'Performance optimization'],
    github: 'https://github.com/ahmedmohamed987?tab=repositories',
    demo: '#',
    image: 'abraj-hotel.png',
    imageType: 'image',
    gradient: 'from-[#D4A373] to-[#C89B6D]'
  },
  {
    title: 'Restaurant Website',
    description: 'Modern restaurant website with online menu, table reservation system, and customer reviews.',
    technologies: ['Laravel', 'MySQL', 'Vue.js', 'Stripe'],
    features: ['Online menu', 'Table reservation', 'Payment integration', 'Admin dashboard'],
    github: 'https://github.com/ahmedmohamed987?tab=repositories',
    demo: '#',
    image: 'restaurant-website.png',
    imageType: 'image',
    gradient: 'from-[#E6B98A] to-[#D4A373]'
  },
  {
    title: 'Health Calculators',
    description: 'Comprehensive Healthcare Management System allowing patients, doctors, and administrators to manage healthcare-related activities.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'jQuery', 'PHP', 'Laravel', 'REST APIs', 'Python (ML)', 'MySQL'],
    features: ['Health calculators', 'Patient management', 'Doctor dashboard', 'ML-based predictions'],
    github: 'https://github.com/ahmedmohamed987?tab=repositories',
    demo: '#',
    image: 'health-calculators.png',
    imageType: 'image',
    gradient: 'from-[#E6B98A] to-[#D4A373]'
  },
  {
    title: 'E-commerce Website',
    description: 'Full e-commerce platform with user authentication, product search, price management, and shipping/delivery management.',
    technologies: ['HTML5', 'CSS', 'Bootstrap', 'jQuery', 'PHP', 'Laravel', 'MySQL'],
    features: ['User authentication', 'Product search', 'Price updates', 'Shipping management'],
    github: 'https://github.com/ahmedmohamed987?tab=repositories',
    demo: '#',
    image: 'ecommerce-website.png',
    imageType: 'image',
    gradient: 'from-[#94A3B8] to-[#64748B]'
  },
  {
    title: 'Appointment Booking System',
    description: 'Scheduling platform for service-based businesses with calendar integration and automated reminders.',
    technologies: ['Laravel', 'React', 'MySQL', 'Twilio'],
    features: ['Calendar sync', 'SMS/email reminders', 'Payment integration', 'Client portal'],
    github: 'https://github.com/ahmedmohamed987?tab=repositories',
    demo: '#',
    image: 'appointment-booking.png',
    imageType: 'image',
    gradient: 'from-[#C89B6D] to-[#B8895E]'
  }
]

const services = [
  {
    icon: <Code className="w-8 h-8" />,
    title: 'Full Stack Web Development',
    description: 'Building complete web applications from frontend to backend using modern technologies and best practices.',
    gradient: 'from-[#D4A373] to-[#C89B6D]'
  },
  {
    icon: <Server className="w-8 h-8" />,
    title: 'Laravel Backend Development',
    description: 'Creating robust, scalable backend systems with Laravel framework following clean architecture principles.',
    gradient: 'from-[#E6B98A] to-[#D4A373]'
  },
  {
    icon: <Layout className="w-8 h-8" />,
    title: 'API Development',
    description: 'Designing and building RESTful APIs with proper authentication, documentation, and security measures.',
    gradient: 'from-[#94A3B8] to-[#64748B]'
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: 'System Architecture',
    description: 'Architecting scalable, maintainable systems that can handle growth and complexity efficiently.',
    gradient: 'from-[#C89B6D] to-[#B8895E]'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Database Optimization',
    description: 'Optimizing database performance, designing efficient schemas, and implementing caching strategies.',
    gradient: 'from-[#D4A373] to-[#C89B6D]'
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'Technical Mentoring',
    description: 'Providing one-on-one mentoring, code reviews, and guidance for developers at all skill levels.',
    gradient: 'from-[#E6B98A] to-[#D4A373]'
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

// Premium UI Components

function FloatingParticles() {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1.5,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 15 + 15
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-[#D4A373]/10"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0.15, 0.3, 0.15],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )
}

function MouseGlow() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        background: `radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(212, 163, 115, 0.08), transparent 50%)`
      }}
    />
  )
}

function GlassCard({ children, className = '', ...props }: any) {
  return (
    <Card
      className={`backdrop-blur-xl bg-[#111827]/65 border border-white/8 rounded-2xl hover:border-[#D4A373]/20 hover:bg-[#111827]/75 transition-all duration-500 ${className}`}
      {...props}
    >
      {children}
    </Card>
  )
}

function SectionWrapper({ children, id, className = '' }: { children: React.ReactNode, id: string, className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.25']
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1])
  const y = useTransform(scrollYProgress, [0, 1], [50, 0])

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ opacity, y }}
      className={`py-32 px-4 md:px-8 relative ${className}`}
    >
      {children}
    </motion.section>
  )
}

function AnimatedCounter({ value, suffix = '' }: { value: number, suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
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
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

// Main Portfolio Component
export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    console.log('=== Submitting Form ===')
    console.log('Form Data:', formData)

    // Validate all fields
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      console.error('❌ Missing required fields')
      setSubmitStatus('error')
      setIsSubmitting(false)
      return
    }

    try {
      // Using our own API endpoint
      console.log('Sending request to /api/contact...')

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      })

      console.log('Response status:', response.status)
      console.log('Response ok:', response.ok)

      let result
      try {
        result = await response.json()
        console.log('Response result:', result)
      } catch (jsonError) {
        console.error('❌ Failed to parse JSON response:', jsonError)
        console.log('Response text:', await response.text())
        setSubmitStatus('error')
        setIsSubmitting(false)
        return
      }

      if (response.ok) {
        console.log('✅ Form submitted successfully')
        setSubmitStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        console.error('❌ API Error:', result.error)
        console.error('❌ Full response:', result)
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('❌ Form submission error:', error)
      if (error instanceof Error) {
        console.error('❌ Error message:', error.message)
        console.error('❌ Error stack:', error.stack)
      }
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      console.log('=== Form submission completed ===')
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC] overflow-x-hidden selection:bg-[#D4A373]/30 selection:text-[#D4A373]">
      <MouseGlow />
      <FloatingParticles />

      {/* Animated Background Gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#D4A373]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#C89B6D]/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#E6B98A]/3 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-[#0B1120]/80 border-b border-white/8"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.a
            href="#"
            className="text-2xl font-bold bg-gradient-to-r from-[#D4A373] to-[#C89B6D] bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            Dev<span className="text-[#CBD5E1]">Portfolio</span>
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {['About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors relative group"
                whileHover={{ scale: 1.05 }}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden backdrop-blur-xl bg-[#0B1120]/95 border-t border-white/8"
          >
            <div className="flex flex-col gap-4 p-6">
              {['About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section - Split Layout */}
      <SectionWrapper id="hero" className="min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A373]/10 border border-[#D4A373]/20"
              >
                <span className="w-2 h-2 rounded-full bg-[#D4A373] animate-pulse" />
                <span className="text-sm text-[#CBD5E1]">Available for Hire</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-bold leading-tight"
              >
                <span className="bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] bg-clip-text text-transparent">
                  Senior Full Stack
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#D4A373] via-[#C89B6D] to-[#E6B98A] bg-clip-text text-transparent">
                  Developer
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-[#CBD5E1] font-light"
              >
                Laravel Expert | Software Architect | Technical Instructor
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-[#94A3B8] leading-relaxed max-w-xl"
              >
                Building scalable, high-performance web applications with clean architecture and modern best practices.
                Passionate about mentoring developers and creating impactful solutions.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#D4A373] to-[#C89B6D] hover:from-[#C89B6D] hover:to-[#B8895E] text-white border-0 rounded-full px-8 shadow-lg shadow-[#D4A373]/25 transition-all hover:scale-105"
                  asChild
                >
                  <a href="#projects">
                    View Projects
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  className="bg-transparent border border-white/20 text-[#F8FAFC] hover:bg-white/5 hover:border-[#D4A373]/40 rounded-full px-8 transition-all hover:scale-105"
                  asChild
                >
                  <a href="#contact">
                    Contact Me
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  className="bg-transparent border border-white/20 text-[#F8FAFC] hover:bg-[#D4A373]/10 hover:border-[#D4A373]/40 rounded-full px-8 transition-all hover:scale-105"
                  asChild
                >
                  <a href="/Ahmed-Mohamed-Resume.pdf" download="Ahmed-Mohamed-Resume.pdf">
                    <Download className="w-4 h-4 mr-2" />
                    Download CV
                  </a>
                </Button>
              </motion.div>

              {/* Floating Tech Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-3 pt-8"
              >
                {['PHP', 'Laravel', 'MySQL', 'React', 'Vue.js', 'Docker'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 text-sm rounded-full bg-[#111827]/50 border border-white/8 text-[#94A3B8] hover:bg-[#D4A373]/15 hover:border-[#D4A373]/30 transition-all cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right - Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative flex justify-center items-center"
            >
              {/* Animated Glow Behind */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#D4A373]/20 to-[#C89B6D]/20 rounded-full blur-3xl opacity-30 animate-pulse" />
              
              {/* Profile Image Container */}
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-[#D4A373]/20"
                />
                <div className="absolute inset-4 rounded-full border-2 border-dashed border-[#C89B6D]/20" />
                <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white/8 bg-[#111827]/30 backdrop-blur-sm">
                  <img
                    src="/profile.jpg"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 p-4 rounded-2xl bg-gradient-to-br from-[#D4A373] to-[#C89B6D] shadow-2xl"
                >
                  <Sparkles className="w-6 h-6 text-white" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-4 -left-4 p-4 rounded-2xl bg-gradient-to-br from-[#94A3B8] to-[#64748B] shadow-2xl"
                >
                  <Code className="w-6 h-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* About Section */}
      <SectionWrapper id="about" className="bg-gradient-to-b from-transparent to-[#0F172A]/50">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#D4A373]/10 text-[#CBD5E1] border-[#D4A373]/20">
              About Me
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] bg-clip-text text-transparent">
              Passionate Developer & Educator
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] mx-auto rounded-full" />
          </motion.div>

          <GlassCard className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <p className="text-[#CBD5E1] text-lg leading-relaxed">
                  With over 2 years of experience in full-stack development, I specialize in building scalable,
                  high-performance web applications using PHP and Laravel. My expertise spans from backend
                  architecture to modern frontend technologies.
                </p>
                <p className="text-[#CBD5E1] text-lg leading-relaxed">
                  I'm deeply passionate about clean architecture, SOLID principles, and writing maintainable
                  code that stands the test of time. Throughout my career, I've worked on enterprise-level
                  projects, from ERP systems to SaaS platforms.
                </p>
                <p className="text-[#CBD5E1] text-lg leading-relaxed">
                  Beyond development, I'm committed to sharing knowledge. As a technical instructor and mentor,
                  I've helped countless developers advance their careers and master modern web development
                  practices.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { icon: <Briefcase className="w-6 h-6" />, label: '2+ Years', sublabel: 'Experience', gradient: 'from-[#D4A373] to-[#C89B6D]' },
                  { icon: <Users className="w-6 h-6" />, label: '500+', sublabel: 'Students', gradient: 'from-[#94A3B8] to-[#64748B]' },
                  { icon: <Award className="w-6 h-6" />, label: '50+', sublabel: 'Projects', gradient: 'from-[#E6B98A] to-[#D4A373]' },
                  { icon: <Star className="w-6 h-6" />, label: 'Expert', sublabel: 'Developer', gradient: 'from-[#C89B6D] to-[#B8895E]' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="p-6 rounded-2xl bg-[#111827]/50 border border-white/8 hover:border-[#D4A373]/30 transition-all cursor-default group"
                  >
                    <div className={`w-12 h-12 mb-4 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white shadow-lg`}>
                      {item.icon}
                    </div>
                    <div className="text-2xl font-bold text-[#F8FAFC] mb-1">{item.label}</div>
                    <div className="text-sm text-[#94A3B8]">{item.sublabel}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </GlassCard>
        </div>
      </SectionWrapper>

      {/* Skills Section */}
      <SectionWrapper id="skills">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#D4A373]/10 text-[#CBD5E1] border-[#D4A373]/20">
              Skills & Expertise
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <GlassCard className="p-6 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4A373]/20 to-[#C89B6D]/20 flex items-center justify-center text-[#D4A373] group-hover:from-[#D4A373]/30 group-hover:to-[#C89B6D]/30 transition-all">
                        {skill.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-[#F8FAFC]">{skill.name}</div>
                        <div className="text-xs text-[#94A3B8]">{skill.category}</div>
                      </div>
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-[#D4A373] to-[#C89B6D] bg-clip-text text-transparent">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-[#111827]/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-[#D4A373] to-[#C89B6D] rounded-full"
                    />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Experience Section */}
      <SectionWrapper id="experience" className="bg-gradient-to-b from-transparent to-[#0F172A]/50">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#D4A373]/10 text-[#CBD5E1] border-[#D4A373]/20">
              Experience
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] bg-clip-text text-transparent">
              Professional Journey
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] mx-auto rounded-full" />
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4A373] to-[#C89B6D]" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative mb-12 md:mb-16 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'}`}
              >
                {/* Timeline Node */}
                <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#D4A373] to-[#C89B6D] shadow-lg shadow-[#D4A373]/50 z-10" />
                
                <GlassCard className={`p-8 ml-8 md:ml-0 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'} group hover:scale-105 transition-all duration-300`}>
                  <Badge className={`mb-4 bg-gradient-to-r ${index % 2 === 0 ? 'from-[#D4A373]/20 to-[#C89B6D]/20' : 'from-[#94A3B8]/20 to-[#64748B]/20'} text-[#CBD5E1] border-[#D4A373]/30`}>
                    {exp.year}
                  </Badge>
                  <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2">{exp.title}</h3>
                  <p className="text-[#D4A373] mb-4">{exp.company}</p>
                  <p className="text-[#CBD5E1] leading-relaxed">{exp.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Projects Section - Bento Grid */}
      <SectionWrapper id="projects">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#D4A373]/10 text-[#CBD5E1] border-[#D4A373]/20">
              Projects
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] bg-clip-text text-transparent">
              Featured Work
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <GlassCard className="overflow-hidden h-full flex flex-col">
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: `conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.1) 90deg, transparent 180deg)`,
                        backgroundSize: '200% 200%'
                      }}
                    />
                    {project.imageType === 'image' ? (
                      <Image
                        src={`/${project.image}`}
                        alt={project.title}
                        width={400}
                        height={200}
                        className="relative z-10 w-full h-full object-cover"
                      />
                    ) : (
                      <span className="relative z-10 text-7xl">{project.image}</span>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-[#F8FAFC] mb-3">{project.title}</h3>
                    <p className="text-[#94A3B8] mb-4 flex-1">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs rounded-full bg-[#1E293B]/50 border border-[#64748B]/15 text-[#94A3B8] hover:bg-[#6366F1]/20 hover:border-[#6366F1]/30 transition-all"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-2 mb-6">
                      {project.features.slice(0, 3).map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                          <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#4F46E5]" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 border-[#64748B]/15 text-[#94A3B8] hover:bg-[#6366F1]/20 hover:border-[#6366F1]/30 rounded-xl"
                        asChild
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        className={`flex-1 bg-gradient-to-r ${project.gradient} hover:opacity-90 text-white border-0 rounded-xl`}
                        asChild
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* GitHub Stats */}
      <SectionWrapper id="github" className="bg-gradient-to-b from-transparent to-[#1E293B]/30">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#D4A373]/10 text-[#CBD5E1] border-[#D4A373]/20">
              GitHub Stats
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] bg-clip-text text-transparent">
              Open Source
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[
              { icon: <Github className="w-6 h-6" />, label: 'Repositories', value: githubStats.repos, gradient: 'from-[#D4A373] to-[#C89B6D]' },
              { icon: <Star className="w-6 h-6" />, label: 'Stars', value: githubStats.stars, gradient: 'from-[#E6B98A] to-[#D4A373]' },
              { icon: <GitFork className="w-6 h-6" />, label: 'Forks', value: githubStats.forks, gradient: 'from-[#94A3B8] to-[#64748B]' },
              { icon: <Eye className="w-6 h-6" />, label: 'Contributions', value: githubStats.contributions, gradient: 'from-[#C89B6D] to-[#B8895E]' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-6 rounded-2xl bg-[#111827]/50 border border-white/8 hover:border-[#D4A373]/30 transition-all cursor-default group"
              >
                <div className={`w-12 h-12 mb-4 mx-auto rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-[#F8FAFC] mb-1 text-center">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-sm text-[#94A3B8] text-center">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <GlassCard className="p-8">
            <h3 className="text-xl font-bold text-white mb-6 text-center">Top Languages</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {githubStats.languages.map((lang, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#D4A373]/20 to-[#C89B6D]/20 border border-[#D4A373]/30 text-[#CBD5E1] cursor-default"
                >
                  {lang}
                </motion.span>
              ))}
            </div>
          </GlassCard>
        </div>
      </SectionWrapper>

      {/* Services Section */}
      <SectionWrapper id="services">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#D4A373]/10 text-[#CBD5E1] border-[#D4A373]/20">
              Services
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] bg-clip-text text-transparent">
              What I Offer
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <GlassCard className="p-8 h-full group">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white shadow-lg`}
                  >
                    {service.icon}
                  </motion.div>
                  <h3 className="text-2xl font-bold text-[#F8FAFC] mb-4">{service.title}</h3>
                  <p className="text-[#94A3B8] leading-relaxed">{service.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Contact Section */}
      <SectionWrapper id="contact" className="bg-gradient-to-b from-transparent to-[#0F172A]/50">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#D4A373]/10 text-[#CBD5E1] border-[#D4A373]/20">
              Contact
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] bg-clip-text text-transparent">
              Let's Work <span className="text-[#D4A373] font-extrabold">Together</span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] mx-auto rounded-full mb-6" />
            <p className="text-[#F8FAFC] text-lg font-medium">Have a project in mind? Let's discuss how we can work <span className="text-[#D4A373] font-semibold">together</span>.</p>
          </motion.div>

          <GlassCard className="p-8 md:p-12 mb-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#CBD5E1] mb-2">Name</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="bg-[#111827]/50 border-white/8 text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#D4A373]/50 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#CBD5E1] mb-2">Email</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="bg-[#111827]/50 border-white/8 text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#D4A373]/50 rounded-xl"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#CBD5E1] mb-2">Subject</label>
                <Input
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Project inquiry"
                  className="bg-[#111827]/50 border-white/8 text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#D4A373]/50 rounded-xl"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#CBD5E1] mb-2">Message</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  rows={6}
                  className="bg-[#111827]/50 border-white/8 text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#D4A373]/50 rounded-xl"
                  required
                />
              </div>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300"
                >
                  Thank you! Your message has been sent successfully.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300"
                >
                  <div className="font-semibold mb-1">خطأ في الإرسال</div>
                  <div className="text-sm opacity-90">حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة مرة أخرى أو التواصل مباشرة عبر الإيميل:</div>
                  <a href="mailto:ahmed.201900084@gmail.com" className="text-sm text-red-300 underline hover:text-red-200 mt-1 inline-block">
                    ahmed.201900084@gmail.com
                  </a>
                  <div className="text-xs mt-2 opacity-70">
                    افتح Console (F12) لمزيد من التفاصيل
                  </div>
                </motion.div>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#D4A373] to-[#C89B6D] hover:from-[#C89B6D] hover:to-[#B8895E] hover:opacity-90 text-white border-0 rounded-xl py-6 text-lg shadow-lg shadow-[#D4A373]/25 disabled:opacity-50 transition-all hover:scale-[1.02]"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <ArrowUpRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </GlassCard>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: <Mail />, label: 'Email', href: 'mailto:ahmed.201900084@gmail.com' },
              { icon: <Github />, label: 'GitHub', href: 'https://github.com/ahmedmohamed987?tab=repositories' },
              { icon: <Linkedin />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmed-mohamed-890430227/' },
              { icon: <MessageSquare />, label: 'WhatsApp', href: 'https://wa.me/201141367100' }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#111827]/50 border border-white/8 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#D4A373]/30 hover:bg-[#D4A373]/10 transition-all"
              >
                {social.icon}
                {social.label}
              </motion.a>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/8 bg-[#0B1120] mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#D4A373] to-[#C89B6D] bg-clip-text text-transparent mb-4">
                Dev<span className="text-[#CBD5E1]">Portfolio</span>
              </h3>
              <p className="text-[#94A3B8]">Building exceptional web experiences with modern technologies.</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#F8FAFC] mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2">
                <a href="#about" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">About</a>
                <a href="#projects" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">Projects</a>
                <a href="#services" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">Services</a>
                <a href="#contact" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-[#F8FAFC] mb-4">Connect</h4>
              <div className="flex gap-4">
                <motion.a
                  href="https://github.com/ahmedmohamed987?tab=repositories"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 rounded-xl bg-[#111827]/50 border border-white/8 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#D4A373]/30 hover:bg-[#D4A373]/10 transition-all"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/ahmed-mohamed-890430227/"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 rounded-xl bg-[#111827]/50 border border-white/8 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#D4A373]/30 hover:bg-[#D4A373]/10 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="mailto:ahmed.201900084@gmail.com"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 rounded-xl bg-[#111827]/50 border border-white/8 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#D4A373]/30 hover:bg-[#D4A373]/10 transition-all"
                >
                  <Mail className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/8 pt-8 text-center text-[#94A3B8]">
        
          <p>
            &copy; 2026 Ahmed. Full-Stack Developer focused on building modern, scalable, and user-centered digital experiences.
          </p>

          </div>
        </div>
      </footer>
    </div>
  )
}
