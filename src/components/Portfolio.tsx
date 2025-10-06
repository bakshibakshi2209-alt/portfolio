import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code, 
  Rocket,
  Star,
  ArrowRight,
  Send,
  MapPin,
  Calendar,
  Clock
} from "lucide-react";

// CSS-based 3D Scene Component
function CSSThreeScene() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Floating Spheres */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className={`absolute w-4 h-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full opacity-60 animate-float3d`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${6 + i}s`
          }}
        />
      ))}
      
      {/* Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={`particle-${i}`}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.2}s`
          }}
        />
      ))}
    </div>
  );
}

// Animated Text Component
function AnimatedText({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Floating Card Component
function FloatingCard({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
      animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.8, rotateY: -30 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className={`transform-3d ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      title: "Bolt.new",
      description: "Next.js • TypeScript • React • OpenAI • Vercel",
      link: "#",
      status: "Read More →"
    },
    {
      title: "Podcastr - AI-Powered Podcast Platform",
      description: "Next.js • TypeScript • React • OpenAI • Vercel",
      link: "#",
      status: "Read More →"
    },
    {
      title: "Brainly Application",
      description: "Next.js • TypeScript • React • OpenAI • Vercel",
      link: "#",
      status: "Read More →"
    },
    {
      title: "Inventory Management App",
      description: "Next.js • React • Node.js • PostgreSQL • MongoDB • Vercel",
      link: "#",
      status: "Read More →"
    },
    {
      title: "ExcalidrawWhiteboard",
      description: "Next.js • TypeScript • React • WebSockets",
      link: "#",
      status: "Read More →"
    },
    {
      title: "ChatGPT Clone (Mobile-first)",
      description: "Next.js • TypeScript • React • OpenAI • Vercel",
      link: "#",
      status: "Read More →"
    },
    {
      title: "LinkedInConnect - LinkedIn Clone",
      description: "Next.js • TypeScript • React • MongoDB • Vercel",
      link: "#",
      status: "Read More →"
    },
    {
      title: "TravelBooker - Online Travel Platform",
      description: "Next.js • TypeScript • React • MongoDB • Stripe • Next Auth",
      link: "#",
      status: "Read More →"
    }
  ];

  const certifications = [
    {
      year: "2024",
      title: "The Complete 2024 Web Development Bootcamp",
      description: "Comprehensive course covering HTML, CSS, JavaScript, React, Node.js and full-stack development with modern frameworks and deployment strategies."
    },
    {
      year: "Aug 2022 - Sep 2022", 
      title: "Java Fullstack Internship Certification",
      description: "Intensive Java programming and web development using Java, Spring framework, Hibernate, and MySQL database management and development."
    },
    {
      year: "Aug 2022 - Sep 2022",
      title: "MERN Fullstack Internship Certification", 
      description: "Focused on building applications using MongoDB, Express.js, React, and Node.js with emphasis on modern development and deployment."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Manager at TechCorp",
      text: "Himanshu is an exceptional developer who consistently delivers high-quality work. His attention to detail and problem-solving skills are outstanding.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah&backgroundColor=6366f1"
    },
    {
      name: "Mike Chen", 
      role: "CTO at StartupXYZ",
      text: "Working with Himanshu was a game-changer for our project. His technical expertise and creative solutions helped us launch ahead of schedule.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike&backgroundColor=8b5cf6"
    },
    {
      name: "Emily Rodriguez",
      role: "Lead Designer at CreativeStudio",
      text: "Himanshu brings designs to life with pixel-perfect precision. His collaboration skills and technical knowledge make him a valuable team member.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily&backgroundColor=06b6d4"
    },
    {
      name: "David Park",
      role: "Founder at InnovateLab",
      text: "Exceptional work quality and professional approach. Himanshu delivered a robust, scalable solution that exceeded our expectations.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david&backgroundColor=10b981"
    },
    {
      name: "Lisa Wang",
      role: "Tech Lead at DataFlow",
      text: "Himanshu's expertise in full-stack development and his ability to understand complex requirements make him an ideal development partner.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa&backgroundColor=f59e0b"
    },
    {
      name: "Alex Thompson",
      role: "CEO at DigitalVentures",
      text: "Professional, reliable, and incredibly skilled. Himanshu transformed our vision into a beautiful, functional web application.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex&backgroundColor=ef4444"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      {/* CSS-based 3D Background Scene */}
      <div className="fixed inset-0 z-0">
        <CSSThreeScene />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 glass-dark"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="text-xl font-display animate-text-glow"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Himanshu
            </motion.div>
            <div className="hidden md:flex items-center space-x-8">
              {["About", "Projects", "Certifications", "Contact"].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-white transition-colors font-body"
                  whileHover={{ scale: 1.1, color: "#a855f7" }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 pt-20 perspective-2000">
        {/* Animated Background Orbs */}
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-0 overflow-hidden"
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse3d"></div>
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse3d" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse3d" style={{ animationDelay: '2s' }}></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            style={{ y: textY }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <AnimatedText delay={0.2}>
                <h1 className="text-5xl md:text-7xl font-display leading-tight">
                  <span className="text-white">Hi I'm </span>
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent animate-gradient animate-text-glow">
                    Himanshu
                  </span>
                </h1>
              </AnimatedText>
              
              <AnimatedText delay={0.4}>
                <h2 className="text-2xl md:text-4xl font-heading text-white leading-tight">
                  A Developer<br />
                  Dedicated to Crafting<br />
                  <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                    Secure
                  </span><br />
                  Web Solutions.
                </h2>
              </AnimatedText>
            </div>
            
            <AnimatedText delay={0.6}>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full transition-all duration-300 hover-glow font-body"
                  >
                    Let's Work Together
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-purple-500 text-purple-400 hover:bg-purple-500/10 px-8 py-3 rounded-full transition-all duration-300 glass font-body"
                  >
                    View Projects
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
              </div>
            </AnimatedText>
          </motion.div>

          {/* Right Content - Enhanced 3D Astronaut */}
          <AnimatedText delay={0.8}>
            <div className="relative perspective-1000">
              <motion.div 
                className="relative w-full h-96 lg:h-[500px]"
                whileHover={{ rotateY: 10, rotateX: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="absolute inset-0 glass rounded-3xl border border-purple-500/30 transform-3d animate-float3d">
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-4">
                      <motion.div 
                        className="w-32 h-32 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center animate-rotate3d"
                        whileHover={{ scale: 1.2 }}
                      >
                        <Rocket className="w-16 h-16 text-white" />
                      </motion.div>
                      <motion.div 
                        className="text-6xl"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        🚀
                      </motion.div>
                      <p className="text-gray-300 font-body">Floating in the digital space</p>
                    </div>
                  </div>
                </div>
                
                {/* Enhanced Floating Elements */}
                <motion.div 
                  className="absolute top-10 right-10 w-4 h-4 bg-purple-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                    y: [0, -10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div 
                  className="absolute bottom-20 left-10 w-3 h-3 bg-blue-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.7, 1, 0.7],
                    x: [0, 10, 0]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                />
                <motion.div 
                  className="absolute top-1/2 left-5 w-2 h-2 bg-orange-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.8, 1],
                    opacity: [0.6, 1, 0.6],
                    rotate: [0, 360]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                />
              </motion.div>
            </div>
          </AnimatedText>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedText>
            <h2 className="text-4xl md:text-5xl font-display mb-16 text-center animate-text-glow">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                About Me
              </span>
            </h2>
          </AnimatedText>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <FloatingCard delay={0.2}>
                <Card className="bg-gray-800/50 border-gray-700 p-6 h-full glass hover-lift">
                  <CardContent className="p-0">
                    <div className="text-center space-y-4">
                      <motion.div 
                        className="w-32 h-32 mx-auto relative"
                        whileHover={{ scale: 1.1, rotateY: 180 }}
                        transition={{ duration: 0.6 }}
                      >
                        <img 
                          src="https://api.dicebear.com/7.x/avataaars/svg?seed=himanshu&backgroundColor=1e293b&clothesColor=3b82f6"
                          alt="Himanshu"
                          className="w-full h-full rounded-full border-4 border-purple-500/30"
                        />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-heading text-white">Hi, I'm Himanshu Patil</h3>
                        <p className="text-gray-400 font-body">Full Stack Developer</p>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed font-body">
                        I'm a passionate full-stack developer with expertise in creating secure, scalable web solutions. 
                        With a strong foundation in modern technologies and a creative approach to problem-solving.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </FloatingCard>
            </div>

            {/* Skills & Info Cards */}
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
              {/* Skills Card */}
              <FloatingCard delay={0.4}>
                <Card className="bg-gray-800/50 border-gray-700 p-6 glass hover-lift">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <motion.div 
                        className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Code className="w-4 h-4 text-white" />
                      </motion.div>
                      <h3 className="text-lg font-heading text-white">Tech Stack</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {["React", "Node.js", "TypeScript", "Next.js", "MongoDB", "PostgreSQL", "Tailwind", "AWS"].map((tech, index) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Badge variant="outline" className="border-purple-500/30 text-purple-300 justify-center py-1 font-body hover-glow">
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </FloatingCard>

              {/* Time Zone Card */}
              <FloatingCard delay={0.6}>
                <Card className="bg-gray-800/50 border-gray-700 p-6 glass hover-lift">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-3 mb-4">
                      <motion.div 
                        className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      >
                        <Clock className="w-4 h-4 text-white" />
                      </motion.div>
                      <h3 className="text-lg font-heading text-white">Time Zone</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-300 font-body">India (GMT+5:30)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-300 font-body">Available Mon-Fri</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FloatingCard>

              {/* CTA Card */}
              <FloatingCard delay={0.8}>
                <Card className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-purple-500/30 p-6 md:col-span-2 glass hover-lift">
                  <CardContent className="p-0">
                    <div className="text-center space-y-4">
                      <h3 className="text-xl font-heading text-white">Do you want to start a project together?</h3>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-2 rounded-full font-body hover-glow">
                          Let's chat online
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </FloatingCard>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedText>
            <h2 className="text-4xl md:text-5xl font-display mb-16 text-center animate-text-glow">
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent animate-gradient">
                My Selected Projects
              </span>
            </h2>
          </AnimatedText>
          
          <div className="space-y-6">
            {projects.map((project, index) => (
              <FloatingCard key={index} delay={index * 0.1}>
                <Card className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 group glass hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-heading text-white mb-2">{project.title}</h3>
                        <p className="text-gray-400 font-body">{project.description}</p>
                      </div>
                      <motion.div whileHover={{ x: 10 }}>
                        <Button 
                          variant="ghost" 
                          className="text-purple-400 hover:bg-purple-500/10 transition-all duration-300 group-hover:text-purple-300 font-body"
                        >
                          {project.status}
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <AnimatedText>
            <h2 className="text-4xl md:text-5xl font-display mb-16 text-center animate-text-glow">
              <span className="bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                My Certifications
              </span>
            </h2>
          </AnimatedText>
          
          <div className="space-y-12">
            {certifications.map((cert, index) => (
              <FloatingCard key={index} delay={index * 0.2}>
                <div className="flex gap-8 group">
                  <div className="flex-shrink-0">
                    <motion.div 
                      className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center text-white font-display text-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {cert.year.split(' ')[0]}
                    </motion.div>
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-4">
                      <h3 className="text-2xl font-heading text-white">{cert.title}</h3>
                      <Badge variant="outline" className="border-orange-500/30 text-orange-300 font-body">
                        {cert.year}
                      </Badge>
                    </div>
                    <p className="text-gray-300 leading-relaxed font-body">{cert.description}</p>
                  </div>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <AnimatedText>
            <h2 className="text-4xl md:text-5xl font-display mb-16 text-center animate-text-glow">
              <span className="bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent animate-gradient">
                Hear From My Clients
              </span>
            </h2>
          </AnimatedText>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <FloatingCard key={index} delay={index * 0.1}>
                <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 glass hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <motion.img 
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full border-2 border-blue-500/30"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      />
                      <div>
                        <h4 className="font-heading text-white">{testimonial.name}</h4>
                        <p className="text-sm text-gray-400 font-body">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-sm font-body">{testimonial.text}</p>
                  </CardContent>
                </Card>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 relative z-10">
        <div className="max-w-2xl mx-auto">
          <AnimatedText>
            <h2 className="text-4xl md:text-5xl font-display mb-16 text-center animate-text-glow">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                Let's Talk
              </span>
            </h2>
          </AnimatedText>
          
          <FloatingCard delay={0.2}>
            <Card className="glass border-gray-700 hover-lift">
              <CardContent className="p-8">
                <p className="text-gray-300 text-center mb-8 font-body">
                  Ready to start working together? Get in touch and let's discuss your project.
                </p>
                
                <form className="space-y-6">
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <label className="block text-sm font-medium text-gray-300 mb-2 font-body">Full Name</label>
                    <input 
                      type="text"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none text-white transition-colors font-body"
                      placeholder="Your full name"
                    />
                  </motion.div>
                  
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <label className="block text-sm font-medium text-gray-300 mb-2 font-body">Email</label>
                    <input 
                      type="email"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none text-white transition-colors font-body"
                      placeholder="your.email@example.com"
                    />
                  </motion.div>
                  
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <label className="block text-sm font-medium text-gray-300 mb-2 font-body">Message</label>
                    <textarea 
                      rows={5}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none text-white transition-colors resize-none font-body"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </motion.div>
                  
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg transition-all duration-300 hover-glow font-body"
                    >
                      Send Message
                      <Send className="ml-2 w-4 h-4" />
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </FloatingCard>
          
          <motion.div 
            className="flex justify-center gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {[
              { icon: Github, color: "purple" },
              { icon: Linkedin, color: "blue" },
              { icon: Mail, color: "orange" }
            ].map(({ icon: Icon, color }, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button variant="ghost" size="sm" className={`text-gray-400 hover:text-${color}-400`}>
                  <Icon className="w-5 h-5" />
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="py-8 px-6 border-t border-gray-800 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 font-body">© 2025 Himanshu. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <span className="text-gray-400 font-body">Privacy Policy</span>
            <span className="text-gray-400 font-body">Terms of Service</span>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

export default Portfolio;