"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Bell, Calendar, BarChart3, FileText, Shield, Smartphone, Check, ArrowRight, Pill, ChevronDown, Star, Users, Clock, Award } from "lucide-react"
import { useState, useEffect } from "react"

export default function LandingPage() {
  const [stars, setStars] = useState<{
    small: Array<{ top: string; left: string; duration: string; delay: string; opacity: number }>;
    medium: Array<{ top: string; left: string; duration: string; delay: string; opacity: number }>;
    bright: Array<{ top: string; left: string; duration: string; delay: string; opacity: number }>;
  }>({
    small: [],
    medium: [],
    bright: []
  });

  useEffect(() => {
    setStars({
      small: [...Array(50)].map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        duration: `${2 + Math.random() * 3}s`,
        delay: `${Math.random() * 5}s`,
        opacity: 0.3 + Math.random() * 0.7,
      })),
      medium: [...Array(30)].map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        duration: `${3 + Math.random() * 4}s`,
        delay: `${Math.random() * 5}s`,
        opacity: 0.4 + Math.random() * 0.6,
      })),
      bright: [...Array(15)].map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        duration: `${2 + Math.random() * 3}s`,
        delay: `${Math.random() * 5}s`,
        opacity: 0.6 + Math.random() * 0.4,
      }))
    });
  }, []);

  const features = [
    {
      icon: Bell,
      title: "Smart Reminders",
      description: "Never miss a dose with intelligent notifications that adapt to your schedule.",
    },
    {
      icon: Calendar,
      title: "Visual Tracking",
      description: "See your adherence at a glance with beautiful calendars and heatmaps.",
    },
    {
      icon: BarChart3,
      title: "Detailed Analytics",
      description: "Understand your patterns with comprehensive charts and insights.",
    },
    {
      icon: FileText,
      title: "Medical Reports",
      description: "Generate and share professional reports with your healthcare provider.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your health data stays private and secure, always under your control.",
    },
    {
      icon: Smartphone,
      title: "Works Offline",
      description: "Track your medications anywhere, even without an internet connection.",
    },
  ]

  const steps = [
    { number: "01", title: "Add Medications", description: "Enter your prescriptions and set custom schedules" },
    { number: "02", title: "Get Reminders", description: "Receive timely notifications for each dose" },
    { number: "03", title: "Track Progress", description: "Monitor adherence and share insights with doctors" },
  ]

  const testimonials = [
    {
      quote:
        "DoseFlow has completely changed how I manage my diabetes medications. I haven't missed a dose in 3 months!",
      author: "Maria S.",
      condition: "Type 2 Diabetes",
      rating: 5,
    },
    {
      quote:
        "As a caregiver, this app helps me ensure my mother takes her medications on time. The reports are invaluable.",
      author: "James K.",
      condition: "Caregiver",
      rating: 5,
    },
    {
      quote:
        "The analytics helped me identify patterns and discuss them with my doctor. It's like having a health assistant.",
      author: "Priya M.",
      condition: "Hypertension",
      rating: 5,
    },
  ]

  const stats = [
    { number: "50K+", label: "Active Users", icon: Users },
    { number: "98%", label: "Adherence Rate", icon: Award },
    { number: "24/7", label: "Smart Reminders", icon: Clock },
    { number: "4.9", label: "User Rating", icon: Star },
  ]

  const faqs = [
    {
      question: "How does DoseFlow ensure medication adherence?",
      answer: "DoseFlow uses intelligent algorithms to send personalized reminders based on your medication schedule, location, and habits. Our smart notifications adapt to your routine for maximum effectiveness."
    },
    {
      question: "Is my health data secure?",
      answer: "Absolutely. We use end-to-end encryption and follow HIPAA guidelines. Your data is stored securely and never shared without your explicit consent."
    },
    {
      question: "Can I use DoseFlow offline?",
      answer: "Yes! DoseFlow works as a Progressive Web App, allowing you to track medications and receive reminders even without an internet connection."
    },
    {
      question: "How do I share reports with my doctor?",
      answer: "You can generate comprehensive adherence reports directly in the app and export them as PDF or share them securely with your healthcare provider."
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
              <Pill className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">DoseFlow</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-cyan-100/70 hover:text-white transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-cyan-100/70 hover:text-white transition-colors">
              How It Works
            </Link>
            <Link href="#testimonials" className="text-sm text-cyan-100/70 hover:text-white transition-colors">
              Testimonials
            </Link>
            <Link href="/about" className="text-sm text-cyan-100/70 hover:text-white transition-colors">
              About
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                Log In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="gradient-primary text-white hover:opacity-90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 min-h-screen">
        {/* Universe Background */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900">
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-950/50 via-cyan-950/30 to-teal-950/50" />

          {/* Large nebula effects */}
          <motion.div
            className="absolute top-0 left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-violet-600/20 via-purple-600/10 to-transparent blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-1/3 right-1/4 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-cyan-500/20 via-teal-500/10 to-transparent blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
          <motion.div
            className="absolute bottom-0 left-1/2 h-[700px] w-[700px] rounded-full bg-gradient-to-br from-blue-600/15 via-indigo-600/10 to-transparent blur-3xl"
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4,
            }}
          />

          {/* Floating geometric shapes */}
          <motion.div
            className="absolute top-1/4 right-1/3 w-32 h-32 border border-cyan-400/30 rounded-lg rotate-45"
            animate={{
              rotate: [45, 135, 45],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 left-1/3 w-24 h-24 border border-violet-400/30 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 5,
            }}
          />
          <motion.div
            className="absolute top-1/2 right-1/4 w-16 h-16 bg-gradient-to-br from-cyan-400/20 to-transparent rounded-lg rotate-12"
            animate={{
              rotate: [12, 72, 12],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 8,
            }}
          />

          {/* Stars layer 1 - small stars */}
          <div className="absolute inset-0">
            {stars.small.map((star, i) => (
              <div
                key={`star-small-${i}`}
                className="absolute h-0.5 w-0.5 rounded-full bg-white animate-pulse"
                style={{
                  top: star.top,
                  left: star.left,
                  animationDuration: star.duration,
                  animationDelay: star.delay,
                  opacity: star.opacity,
                }}
              />
            ))}
          </div>

          {/* Stars layer 2 - medium stars */}
          <div className="absolute inset-0">
            {stars.medium.map((star, i) => (
              <div
                key={`star-medium-${i}`}
                className="absolute h-1 w-1 rounded-full bg-cyan-200 animate-pulse"
                style={{
                  top: star.top,
                  left: star.left,
                  animationDuration: star.duration,
                  animationDelay: star.delay,
                  opacity: star.opacity,
                }}
              />
            ))}
          </div>

          {/* Stars layer 3 - bright stars */}
          <div className="absolute inset-0">
            {stars.bright.map((star, i) => (
              <div
                key={`star-bright-${i}`}
                className="absolute h-1.5 w-1.5 rounded-full bg-white shadow-lg shadow-white/50 animate-pulse"
                style={{
                  top: star.top,
                  left: star.left,
                  animationDuration: star.duration,
                  animationDelay: star.delay,
                  opacity: star.opacity,
                }}
              />
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm text-white"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              Now available as a Progressive Web App
            </motion.div>

            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl text-white">
              Stay on Track. <span className="gradient-text">Stay Healthy.</span>
            </h1>

            <p className="mb-10 text-xl text-cyan-100/90 md:text-2xl">
              Smart reminders and insights that help you never miss a dose.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="gradient-primary text-white hover:opacity-90 hover:scale-105 transition-all duration-300 text-lg px-8 shadow-lg hover:shadow-xl">
                  Start Tracking
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300"
              >
                Learn More
                <ChevronDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-16"
            >
              <div className="rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm p-2 shadow-2xl">
                <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="text-center">
                    <Pill className="h-20 w-20 mx-auto mb-4 text-cyan-400" />
                    <p className="text-cyan-100/70">App Preview</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why DoseFlow Works</h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to manage your medications with confidence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative rounded-2xl border border-border bg-background p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl gradient-primary group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-6 w-6 text-white group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple 3-Step Process</h2>
            <p className="text-xl text-muted-foreground">Get started in minutes and take control of your health</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-center">
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full gradient-primary text-2xl font-bold text-white">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-secondary" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Built For Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Built for Patients & Providers</h2>
                <p className="text-xl text-muted-foreground mb-8">
                  DoseFlow bridges the gap between patients and healthcare providers with comprehensive tracking and
                  professional reporting.
                </p>
                <ul className="space-y-4">
                  {[
                    "Generate detailed adherence reports",
                    "Share insights with your doctor",
                    "Export data in multiple formats",
                    "HIPAA-compliant data handling",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-background p-8">
                <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <FileText className="h-32 w-32 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by Patients</h2>
            <p className="text-xl text-muted-foreground">See how DoseFlow is helping people stay on track</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border bg-surface p-8 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-lg mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.condition}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Everything you need to know about DoseFlow</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border bg-background p-6 hover:border-primary/30 transition-colors duration-300"
              >
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary text-white text-sm font-bold">
                    {index + 1}
                  </div>
                  {faq.question}
                </h3>
                <p className="text-muted-foreground pl-11">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offline Ready */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-3xl gradient-primary p-12 text-white"
            >
              <Smartphone className="h-16 w-16 mx-auto mb-6" />
              <h2 className="text-4xl font-bold mb-4">Works Anywhere, Anytime</h2>
              <p className="text-xl mb-8 opacity-90">
                Install DoseFlow as a Progressive Web App and track your medications even without internet connection.
              </p>
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Install Now
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Take Control?</h2>
            <p className="text-xl text-muted-foreground mb-10">
              Join thousands of patients who never miss a dose with DoseFlow
            </p>
            <Link href="/signup">
              <Button size="lg" className="gradient-primary text-white hover:opacity-90 hover:scale-105 transition-all duration-300 text-lg px-8 shadow-lg hover:shadow-xl">
                Start Tracking for Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                  <Pill className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold">DoseFlow</span>
              </div>
              <p className="text-sm text-muted-foreground">Smart medication tracking for better health outcomes.</p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#how-it-works" className="hover:text-foreground transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/help" className="hover:text-foreground transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 DoseFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
