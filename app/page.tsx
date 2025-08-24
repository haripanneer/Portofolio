"use client"

import type React from "react"
import { useState, useEffect, Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  Code,
  Globe,
  Award,
  Briefcase,
  GraduationCap,
  User,
  MessageSquare,
  Menu,
  X,
  Code2,
  Database,
  Palette,
  Server,
  GitBranch,
  Smartphone,
  FileCode,
  Terminal,
  Building2,
  Calendar,
  Trophy,
  Star,
  CheckCircle,
  Medal,
} from "lucide-react"

import LoadingAnimation from "@/components/loading-animation"
import Spline3DScene from "@/components/spline-3d-scene"
import GSAPScrollAnimations from "@/components/gsap-scroll-animations"
import Skills3DBackground from "@/components/3d-backgrounds/skills-3d-background"
import Experience3DBackground from "@/components/3d-backgrounds/experience-3d-background"
import Projects3DBackground from "@/components/3d-backgrounds/projects-3d-background"
import Contact3DBackground from "@/components/3d-backgrounds/contact-3d-background"

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true)
  const [activeSection, setActiveSection] = useState("about")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const skills = [
    {
      name: "HTML/CSS",
      level: 90,
      category: "Frontend",
      icon: FileCode,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/10",
      textColor: "text-orange-500",
    },
    {
      name: "JavaScript",
      level: 85,
      category: "Programming",
      icon: Code2,
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-500/10",
      textColor: "text-yellow-500",
    },
    {
      name: "React.js",
      level: 80,
      category: "Frontend",
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
      textColor: "text-blue-500",
    },
    {
      name: "TypeScript",
      level: 75,
      category: "Programming",
      icon: Terminal,
      color: "from-blue-600 to-indigo-600",
      bgColor: "bg-blue-600/10",
      textColor: "text-blue-600",
    },
    {
      name: "Bootstrap",
      level: 85,
      category: "Frontend",
      icon: Palette,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
      textColor: "text-purple-500",
    },
    {
      name: "MySQL",
      level: 70,
      category: "Database",
      icon: Database,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
      textColor: "text-green-500",
    },
    {
      name: "Spring Boot",
      level: 65,
      category: "Backend",
      icon: Server,
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-500/10",
      textColor: "text-emerald-500",
    },
    {
      name: "Git & GitHub",
      level: 80,
      category: "Tools",
      icon: GitBranch,
      color: "from-gray-600 to-gray-800",
      bgColor: "bg-gray-600/10",
      textColor: "text-gray-600",
    },
    {
      name: "Responsive Design",
      level: 90,
      category: "Frontend",
      icon: Smartphone,
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-pink-500/10",
      textColor: "text-pink-500",
    },
  ]

  const experiences = [
    {
      title: "Data Science Engineer",
      company: "VCODEZ",
      period: "2025 JUNE - 2025 SEPT (Current)",
      description:
        "Learning fundamentals of data science and analytics using Pandas/NumPy to model student portal usage datasets in Python and create summary statistics and visualizations. Training basic machine learning models using front-end interaction data.",
    },
    {
      title: "Junior Software Trainee",
      company: "NULL CLASS",
      period: "2025 JAN - 2025 MAR",
      description:
        "Created responsive user interface using React.js (Hooks, Context API, React Router) in MakeMyTrip style, complete with dynamic filterable listings and modular flight and hotel search interfaces.",
    },
    {
      title: "Junior Software Trainee",
      company: "EAGLE HI-TECH SOFTCLU PVT LTD",
      period: "2024 MAY - 2024 JUNE",
      description:
        "Recreated an e-commerce website using HTML, CSS, and JavaScript; worked with team to match features to wireframe. Improved visual coherence and responsiveness of the website.",
    },
  ]

  const projects = [
    {
      title: "Student Data Management System",
      description:
        "Full-stack portal built using Firebase Console as backend and React.js as frontend. Users can add, view, update, and delete student records with real-time UI updates and validation.",
      technologies: ["React.js", "Firebase", "JavaScript", "CSS"],
      link: "#",
    },
    {
      title: "QR-Code Generator",
      description:
        "React.js interface that uses REST API to generate QR codes and accept user input. Guaranteed quick rendering and printable results for event tokens and business cards.",
      technologies: ["React.js", "REST API", "JavaScript"],
      link: "#",
    },
    {
      title: "Validation Login Page",
      description:
        "Front-end login form with client-side validation using HTML, CSS, and JavaScript. Form prevents invalid submissions and shows live error messages for seamless user experience.",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "#",
    },
  ]

  const certifications = [
    'Infosys "Introduction to Frontend Development" (HTML, CSS, JavaScript)',
    "MongoDB Full Stack Course – Coursera",
    "NPTEL Elite: Python for Data Science",
    "NPTEL Elite: Data Science for Engineers",
  ]

  const achievements = [
    "Winner – Web Development at SRM Arts & Science College symposium",
    "Winner – Web Designing at Sairam College symposium",
    "Runner-up hackathon award (₹3,000 prize) for Saveetha College web application competition",
  ]

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    setIsMenuOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
      )
      const mailtoLink = `mailto:haripanneer07@gmail.com?subject=${subject}&body=${body}`

      // Open default email client
      window.location.href = mailtoLink

      // Reset form after a short delay
      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" })
        setIsSubmitting(false)
      }, 1000)
    } catch (error) {
      console.error("Error sending email:", error)
      setIsSubmitting(false)
    }
  }

  const downloadResume = () => {
    const resumeContent = `HARI P
Frontend Developer & Software Engineer

CONTACT INFORMATION
Email: haripanneer07@gmail.com
Phone: +91 6379478750
LinkedIn: https://www.linkedin.com/in/hari-p-293304258/
GitHub: https://github.com/haripanneer
Location: Chennai, India

PROFESSIONAL SUMMARY
A motivated and meticulous junior front-end developer with practical knowledge of HTML, CSS, JavaScript, React.js, and Bootstrap. Created responsive projects, such as a student data management portal powered by Firebase, and a QR-Code generator. Competent in working in Agile settings and keen to develop full-stack MySQL and Spring Boot skills.

EDUCATION
Bachelor of Technology in Information Technology
ST. JOSEPH'S INSTITUTE OF TECHNOLOGY, OMR, CHENNAI
Expected Graduation: 2026
Current CGPA: 8.489

Higher Secondary Education
ST. MARY'S ANGLO-INDIAN HIGHER SECONDARY SCHOOL, CHENNAI
2019 - 2022
10th Grade: 80% | 12th Grade: 74.83%

TECHNICAL SKILLS
Frontend Technologies:
• HTML5, CSS3, JavaScript (ES6+)
• React.js (Hooks, Context API, React Router)
• Bootstrap, Responsive Web Design
• TypeScript

Backend & Database:
• Spring Boot
• MySQL
• Firebase

Development Tools:
• Git & GitHub
• Agile Development Methodologies

Programming Languages:
• Core Java
• JavaScript
• TypeScript
• Python (Data Science)

PROFESSIONAL EXPERIENCE

Data Science Engineer | VCODEZ
June 2025 - September 2025 (Current)
• Learning fundamentals of data science and analytics using Pandas/NumPy
• Modeling student portal usage datasets in Python
• Creating summary statistics and visualizations
• Training basic machine learning models using front-end interaction data

Junior Software Trainee | NULL CLASS
January 2025 - March 2025
• Created responsive user interface using React.js (Hooks, Context API, React Router)
• Developed MakeMyTrip-style application with dynamic filterable listings
• Built modular flight and hotel search interfaces
• Implemented responsive design principles

Junior Software Trainee | EAGLE HI-TECH SOFTCLU PVT LTD
May 2024 - June 2024
• Recreated e-commerce website using HTML, CSS, and JavaScript
• Collaborated with team to match features to wireframe specifications
• Improved visual coherence and responsiveness of the website
• Gained experience in team-based development workflows

PROJECTS

Student Data Management System
• Full-stack portal built using Firebase Console as backend and React.js as frontend
• Implemented CRUD operations for student records with real-time UI updates
• Added form validation and error handling for seamless user experience
• Technologies: React.js, Firebase, JavaScript, CSS

QR-Code Generator
• React.js interface that uses REST API to generate QR codes
• Accepts user input and provides quick rendering with printable results
• Optimized for event tokens and business cards use cases
• Technologies: React.js, REST API, JavaScript

Validation Login Page
• Front-end login form with comprehensive client-side validation
• Implemented using vanilla HTML, CSS, and JavaScript
• Features live error messages and prevents invalid submissions
• Technologies: HTML5, CSS3, JavaScript

CERTIFICATIONS & TRAINING
• Infosys "Introduction to Frontend Development" (HTML, CSS, JavaScript)
• MongoDB Full Stack Course – Coursera
• NPTEL Elite: Python for Data Science
• NPTEL Elite: Data Science for Engineers

ACHIEVEMENTS & AWARDS
• Winner – Web Development Competition at SRM Arts & Science College Symposium
• Winner – Web Designing Competition at Sairam College Symposium
• Runner-up – Hackathon Competition at Saveetha College (₹3,000 prize)
  Web Application Development Competition

ADDITIONAL INFORMATION
• Strong problem-solving and analytical thinking skills
• Experience with Agile development methodologies
• Passionate about learning new technologies and frameworks
• Excellent communication and teamwork abilities
• Committed to writing clean, maintainable code

---
Generated on: ${new Date().toLocaleDateString()}
`

    const blob = new Blob([resumeContent], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "Hari_P_Resume_CV.txt"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "skills", "experience", "certifications", "projects", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (isLoading) {
    return <LoadingAnimation onComplete={() => setIsLoading(false)} />
  }

  return (
    <GSAPScrollAnimations>
      <div className="min-h-screen bg-background text-foreground scene-3d">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300 nav-3d-container">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="font-serif font-bold text-xl nav-logo-3d transition-transform duration-300">Hari P</div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex space-x-8">
                {[
                  { id: "about", label: "About", icon: User },
                  { id: "skills", label: "Skills", icon: Code },
                  { id: "experience", label: "Experience", icon: Briefcase },
                  { id: "certifications", label: "Certifications", icon: Award },
                  { id: "projects", label: "Projects", icon: Globe },
                  { id: "contact", label: "Contact", icon: MessageSquare },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-500 nav-item-3d ${
                      activeSection === id
                        ? "text-primary bg-primary/10 shadow-lg nav-item-active"
                        : "text-muted-foreground nav-item-inactive"
                    }`}
                  >
                    <Icon className="w-4 h-4 nav-icon-3d" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-foreground transition-all duration-300 mobile-menu-3d"
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          <div
            className={`md:hidden bg-background border-t border-border transition-all duration-500 ease-in-out mobile-nav-3d ${
              isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
            }`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                { id: "about", label: "About", icon: User },
                { id: "skills", label: "Skills", icon: Code },
                { id: "experience", label: "Experience", icon: Briefcase },
                { id: "certifications", label: "Certifications", icon: Award },
                { id: "projects", label: "Projects", icon: Globe },
                { id: "contact", label: "Contact", icon: MessageSquare },
              ].map(({ id, label, icon: Icon }, index) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`flex items-center space-x-2 w-full px-3 py-2 rounded-md text-base font-medium transition-all duration-500 mobile-nav-item-3d ${
                    activeSection === id ? "text-primary bg-primary/10" : "text-muted-foreground"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero Section with 3D Scene */}
        <section className="pt-16 min-h-screen flex items-center justify-center relative overflow-hidden perspective-2000">
          <div className="absolute inset-0 z-0">
            <Suspense
              fallback={
                <div className="w-full h-screen bg-gradient-to-br from-background via-background to-primary/5 animate-pulse-3d" />
              }
            >
              <Spline3DScene />
            </Suspense>
          </div>

          <div className="absolute inset-0 bg-black/20 z-10"></div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
            <div className="animate-float-3d" data-gsap-animation="fadeInUp" data-gsap-stagger="0.1s">
              <h1 className="text-5xl sm:text-7xl font-serif font-bold text-white mb-6 typewriter text-3d">Hari P</h1>
              <p
                className="text-xl sm:text-2xl text-white mb-8"
                data-gsap-animation="fadeInUp"
                data-gsap-stagger="0.2s"
              >
                Crafting Interactive Web Experiences
              </p>
              <p
                className="text-lg text-white/80 mb-12 max-w-2xl mx-auto"
                data-gsap-animation="fadeInUp"
                data-gsap-stagger="0.3s"
              >
                Junior Front-End Developer specializing in React.js, JavaScript, and modern web technologies
              </p>
              <div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                data-gsap-animation="scaleIn"
                data-gsap-stagger="0.4s"
              >
                <Button
                  onClick={() => scrollToSection("projects")}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 hover-lift-3d transition-all duration-300 shadow-lg hover:shadow-xl interactive-3d"
                >
                  View My Work
                </Button>
                <Button
                  onClick={() => scrollToSection("contact")}
                  variant="outline"
                  size="lg"
                  className="hover-tilt-3d transition-all duration-300 hover:shadow-lg border-white text-white hover:bg-white hover:text-black interactive-3d"
                >
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-card/30 perspective-1000">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2
                className="font-serif font-bold text-3xl sm:text-4xl mb-4 text-3d-hover"
                data-gsap-animation="fadeInUp"
              >
                About Me
              </h2>
              <div
                className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto animate-wave-3d"
                data-gsap-animation="scaleIn"
                data-gsap-stagger="0.1s"
              ></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div data-gsap-animation="fadeInLeft" data-gsap-stagger="0.2s">
                <div className="relative profile-image-container">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl profile-image-3d">
                    <img
                      src="/images/profile.jpg"
                      alt="Hari P"
                      className="w-full max-w-md mx-auto profile-image-float"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
                  </div>
                  <div className="absolute inset-0 rounded-2xl border-2 border-primary/30 profile-border-pulse"></div>
                  <div className="profile-particles">
                    <div className="particle particle-1"></div>
                    <div className="particle particle-2"></div>
                    <div className="particle particle-3"></div>
                    <div className="particle particle-4"></div>
                  </div>
                </div>
              </div>

              <div data-gsap-animation="fadeInRight" data-gsap-stagger="0.3s">
                <Card className="bg-card border-border hover:shadow-xl transition-all duration-500 card-3d">
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl text-3d-hover">Hello, I'm Hari</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      A motivated and meticulous junior front-end developer with practical knowledge of HTML, CSS,
                      JavaScript, React.js, and Bootstrap. I've created responsive projects, including a student data
                      management portal powered by Firebase and a QR-Code generator.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      I'm competent in working in Agile settings and keen to develop full-stack skills with MySQL and
                      Spring Boot. Currently pursuing B.Tech in Information Technology with a CGPA of 8.489.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                      <div className="flex items-center gap-2 text-sm hover:text-primary transition-colors duration-300 hover-tilt-3d">
                        <Mail className="w-4 h-4 text-primary animate-bounce-3d" />
                        <span>haripanneer07@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm hover:text-primary transition-colors duration-300 hover-tilt-3d">
                        <Phone className="w-4 h-4 text-primary animate-bounce-3d stagger-3d-1" />
                        <span>+91 6379478750</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm hover:text-primary transition-colors duration-300 hover-tilt-3d">
                        <MapPin className="w-4 h-4 text-primary animate-bounce-3d stagger-3d-2" />
                        <span>Chennai, India</span>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="hover-lift-3d transition-all duration-300 bg-transparent interactive-3d"
                      >
                        <a href="https://github.com/haripanneer" target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2 animate-spin-3d" />
                          GitHub
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="hover-lift-3d transition-all duration-300 bg-transparent interactive-3d"
                      >
                        <a
                          href="https://www.linkedin.com/in/hari-p-293304258/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Linkedin className="w-4 h-4 mr-2 animate-spin-3d stagger-3d-1" />
                          LinkedIn
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section with Tech 3D Background */}
        <section id="skills" className="py-20 relative overflow-hidden perspective-1500">
          <div className="absolute inset-0 z-0">
            <Skills3DBackground />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2
                className="font-serif font-bold text-3xl sm:text-4xl mb-4 text-3d-hover"
                data-gsap-animation="fadeInUp"
              >
                Skills & Expertise
              </h2>
              <div
                className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto animate-wave-3d"
                data-gsap-animation="scaleIn"
                data-gsap-stagger="0.1s"
              ></div>
            </div>

            {/* Skills Grid with enhanced 3D effects */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => {
                const IconComponent = skill.icon
                return (
                  <Card
                    key={skill.name}
                    className="bg-card border-border hover:shadow-xl transition-all duration-500 card-3d interactive-3d"
                    data-gsap-animation="rotateIn"
                    data-gsap-stagger={`${index * 0.1}s`}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-lg ${skill.bgColor} hover-rotate-3d transition-transform duration-300`}
                          >
                            <IconComponent className={`w-5 h-5 ${skill.textColor} animate-float-3d`} />
                          </div>
                          <CardTitle className="text-lg text-3d-hover">{skill.name}</CardTitle>
                        </div>
                        <Badge variant="secondary" className="text-xs hover-tilt-3d">
                          {skill.category}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Proficiency</span>
                          <span className={`font-medium ${skill.textColor}`}>{skill.level}%</span>
                        </div>
                        <div className="relative">
                          <Progress value={skill.level} className="h-3" />
                          <div
                            className={`absolute top-0 left-0 h-3 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out animate-pulse-3d`}
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Experience Section with Professional 3D Background */}
        <section id="experience" className="py-20 bg-card/30 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Experience3DBackground />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl mb-4">Professional Experience</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto"></div>
            </div>

            <div className="grid gap-8 lg:gap-12">
              {experiences.map((exp, index) => (
                <Card
                  key={index}
                  className={`experience-card-3d bg-gradient-to-br from-card to-card/80 border-border/50 backdrop-blur-sm animate-fade-in-up group`}
                  style={{ animationDelay: `${(index + 1) * 200}ms` }}
                >
                  <div className="card-inner-3d">
                    <CardHeader className="pb-4">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                        <div className="space-y-2">
                          <CardTitle className="font-serif text-xl lg:text-2xl text-foreground group-hover:text-primary transition-colors duration-300 animate-text-glow">
                            {exp.title}
                          </CardTitle>
                          <CardDescription className="text-primary font-semibold text-base flex items-center gap-2 animate-slide-in-left">
                            <Building2 className="w-4 h-4" />
                            {exp.company}
                          </CardDescription>
                        </div>
                        <Badge
                          variant="outline"
                          className="w-fit bg-primary/10 border-primary/30 text-primary hover:bg-primary/20 transition-all duration-300 animate-pulse-glow"
                        >
                          <Calendar className="w-3 h-3 mr-1" />
                          {exp.period}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed text-sm lg:text-base animate-fade-in-content">
                        {exp.description}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-xs text-primary/70 animate-slide-in-right">
                        <Briefcase className="w-3 h-3" />
                        <span>Professional Experience</span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl mb-4">Education</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-card border-border animate-slide-in-left hover:shadow-xl transition-all duration-500 hover:scale-105">
                <CardHeader>
                  <CardTitle className="font-serif text-xl flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Bachelor's Degree
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold text-lg mb-2">B.Tech in Information Technology</h3>
                  <p className="text-primary font-medium mb-2">ST. JOSEPH'S INSTITUTE OF TECHNOLOGY, OMR, CHENNAI</p>
                  <p className="text-muted-foreground mb-2">Expected: 2026</p>
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors duration-300">
                    CGPA: 8.489
                  </Badge>
                </CardContent>
              </Card>

              <Card
                className="bg-card border-border animate-fade-in-up hover:shadow-xl transition-all duration-500 hover:scale-105"
                style={{ animationDelay: "200ms" }}
              >
                <CardHeader>
                  <CardTitle className="font-serif text-xl flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    High School
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold text-lg mb-2">State Board</h3>
                  <p className="text-primary font-medium mb-2">
                    ST. MARY'S ANGLO-INDIAN HIGHER SECONDARY SCHOOL, CHENNAI
                  </p>
                  <p className="text-muted-foreground mb-2">2019 - 2022</p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                      10th: 80%
                    </Badge>
                    <Badge variant="outline" className="hover:bg-primary/10 transition-colors duration-300">
                      12th: 74.83%
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="py-20 bg-card/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl mb-4">Certifications & Achievements</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="font-serif font-semibold text-xl lg:text-2xl mb-8 flex items-center gap-3 animate-slide-in-left">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  Certifications
                </h3>
                <div className="space-y-6">
                  {certifications.map((cert, index) => (
                    <Card
                      key={index}
                      className={`certification-card-3d bg-gradient-to-br from-card to-card/80 border-border/50 backdrop-blur-sm animate-fade-in-up group`}
                      style={{ animationDelay: `${(index + 1) * 150}ms` }}
                    >
                      <div className="card-inner-3d">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg animate-float">
                              <GraduationCap className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm lg:text-base leading-relaxed text-foreground animate-text-reveal">
                                {cert}
                              </p>
                              <div className="mt-2 flex items-center gap-2 text-xs text-primary/70">
                                <CheckCircle className="w-3 h-3" />
                                <span>Certified</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif font-semibold text-xl lg:text-2xl mb-8 flex items-center gap-3 animate-slide-in-right">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Trophy className="w-6 h-6 text-primary" />
                  </div>
                  Achievements
                </h3>
                <div className="space-y-6">
                  {achievements.map((achievement, index) => (
                    <Card
                      key={index}
                      className={`achievement-card-3d bg-gradient-to-br from-card to-card/80 border-border/50 backdrop-blur-sm animate-fade-in-up group`}
                      style={{ animationDelay: `${(index + 1) * 150}ms` }}
                    >
                      <div className="card-inner-3d">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg animate-float">
                              <Star className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm lg:text-base leading-relaxed text-foreground animate-text-reveal">
                                {achievement}
                              </p>
                              <div className="mt-2 flex items-center gap-2 text-xs text-primary/70">
                                <Medal className="w-3 h-3" />
                                <span>Achievement</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section with Creative 3D Background */}
        <section id="projects" className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Projects3DBackground />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl mb-4" data-gsap-animation="fadeInUp">
                Featured Projects
              </h2>
              <div
                className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto"
                data-gsap-animation="scaleIn"
                data-gsap-stagger="0.1s"
              ></div>
            </div>

            {/* Simple Projects Grid without complex animations */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-4 group card-3d"
                  data-gsap-animation="fadeInUp"
                  data-gsap-stagger={`${index * 0.2}s`}
                >
                  <CardHeader>
                    <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs hover:bg-primary/20 transition-colors duration-300 hover-tilt-3d"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full bg-transparent hover:bg-primary/10 hover:scale-105 transition-all duration-300 interactive-3d"
                      asChild
                    >
                      <a href={project.link}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Project
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section with Communication 3D Background */}
        <section id="contact" className="py-20 bg-card/30 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Contact3DBackground />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl mb-4" data-gsap-animation="fadeInUp">
                Get In Touch
              </h2>
              <div
                className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto"
                data-gsap-animation="scaleIn"
                data-gsap-stagger="0.1s"
              ></div>
              <p className="text-muted-foreground mt-4" data-gsap-animation="fadeInUp" data-gsap-stagger="0.2s">
                Let's discuss your next project or opportunity
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div data-gsap-animation="fadeInLeft" data-gsap-stagger="0.3s">
                <h3 className="font-serif font-semibold text-xl mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 hover:text-primary transition-colors duration-300 cursor-pointer hover-tilt-3d">
                    <Mail className="w-5 h-5 text-primary animate-bounce-3d" />
                    <span>haripanneer07@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3 hover:text-primary transition-colors duration-300 cursor-pointer hover-tilt-3d">
                    <Phone className="w-5 h-5 text-primary animate-bounce-3d stagger-3d-1" />
                    <span>+91 6379478750</span>
                  </div>
                  <div className="flex items-center gap-3 hover:text-primary transition-colors duration-300 cursor-pointer hover-tilt-3d">
                    <MapPin className="w-5 h-5 text-primary animate-bounce-3d stagger-3d-2" />
                    <span>Chennai, India</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Button
                    onClick={downloadResume}
                    className="w-full bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl interactive-3d"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </Button>
                </div>
              </div>

              <Card
                className="bg-card border-border hover:shadow-xl transition-all duration-500 card-3d"
                data-gsap-animation="fadeInRight"
                data-gsap-stagger="0.4s"
              >
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Send Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="transition-all duration-300 focus:scale-105 hover-tilt-3d"
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="transition-all duration-300 focus:scale-105 hover-tilt-3d"
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder="Your Message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        className="transition-all duration-300 focus:scale-105 hover-tilt-3d"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl interactive-3d disabled:opacity-50"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-muted-foreground">
              <p>&copy; 2025 Hari P. All rights reserved.</p>
              <p className="text-sm mt-2">Built with React.js and modern web technologies</p>
            </div>
          </div>
        </footer>
      </div>
    </GSAPScrollAnimations>
  )
}
