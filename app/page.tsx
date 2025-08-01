"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  ArrowRight,
  ArrowDown,
  Mail,
  Linkedin,
  AlertTriangle,
  Clock,
  CheckCircle,
  Calculator,
  Phone,
  Microscope,
  Shield,
  FileText,
  DollarSign,
  Target,
  Lightbulb,
  Users,
  Award,
} from "lucide-react"

export default function CuralexWebsite() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleScroll = () => {
      const sections = ["home", "problem", "solution", "join"]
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

    window.addEventListener("mousemove", updateMousePosition)
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const floatingWords = [
    { text: "Healthcare", x: "8%", y: "25%", delay: "0s" },
    { text: "Fairness", x: "88%", y: "18%", delay: "2s" },
    { text: "Transparency", x: "12%", y: "75%", delay: "4s" },
    { text: "Justice", x: "85%", y: "70%", delay: "1s" },
    { text: "Affordable", x: "45%", y: "12%", delay: "3s" },
    { text: "Trust", x: "92%", y: "45%", delay: "5s" },
    { text: "Accuracy", x: "3%", y: "55%", delay: "6s" },
    { text: "Relief", x: "78%", y: "35%", delay: "7s" },
  ]

  // Enhanced floating particles across all sections
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 3,
    delay: Math.random() * 8,
    duration: Math.random() * 4 + 3,
    opacity: Math.random() * 0.6 + 0.3,
  }))

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Custom Cursor */}
      <div
        className={`fixed w-4 h-4 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full pointer-events-none z-50 transition-all duration-100 ease-out ${
          isHovering ? "scale-150 shadow-lg shadow-emerald-500/50" : "scale-100"
        }`}
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          boxShadow: isHovering
            ? "0 0 20px rgba(34, 197, 94, 0.6), 0 0 40px rgba(22, 163, 74, 0.4)"
            : "0 0 10px rgba(34, 197, 94, 0.3)",
        }}
      />

      {/* Global Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute bg-gradient-to-r from-emerald-400/40 to-green-400/40 rounded-full animate-float-fast"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
            }}
          />
        ))}
      </div>

      {/* Home Section */}
      <section id="home" className="min-h-screen relative bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        {/* Enhanced Floating Color Splotches with Multiple Hues */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-16 left-16 w-[500px] h-[500px] bg-gradient-to-r from-emerald-200/60 to-green-300/60 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-32 right-24 w-[400px] h-[400px] bg-gradient-to-r from-teal-200/50 to-cyan-300/50 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute bottom-24 left-32 w-[450px] h-[450px] bg-gradient-to-r from-green-200/55 to-emerald-300/55 rounded-full blur-3xl animate-pulse delay-2000" />
          <div className="absolute bottom-16 right-16 w-[350px] h-[350px] bg-gradient-to-r from-lime-200/45 to-green-300/45 rounded-full blur-3xl animate-pulse delay-3000" />
          <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-gradient-to-r from-emerald-300/40 to-teal-300/40 rounded-full blur-3xl animate-pulse delay-4000" />
          <div className="absolute bottom-1/3 right-1/3 w-[380px] h-[380px] bg-gradient-to-r from-green-300/50 to-lime-300/50 rounded-full blur-3xl animate-pulse delay-5000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-emerald-100/30 to-green-100/30 rounded-full blur-3xl animate-spin-slow" />
        </div>

        {/* Floating Words */}
        {floatingWords.map((word, index) => (
          <div
            key={index}
            className="absolute text-green-200/70 text-2xl font-bold animate-float select-none pointer-events-none"
            style={{
              left: word.x,
              top: word.y,
              animationDelay: word.delay,
              textShadow: "0 0 20px rgba(34, 197, 94, 0.3)",
            }}
          >
            {word.text}
          </div>
        ))}

        {/* Navigation */}
        <nav className="relative z-10 p-6 flex justify-between items-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-emerald-700 to-green-700 bg-clip-text text-transparent">
            Curalex
          </div>
          <div className="hidden md:flex space-x-8">
            {[
              { name: "Home", id: "home" },
              { name: "The Problem", id: "problem" },
              { name: "Our Solution", id: "solution" },
              { name: "Join Us", id: "join" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-gray-700 hover:text-gray-900 transition-colors duration-300 relative group font-medium ${
                  activeSection === item.id ? "text-gray-900" : ""
                }`}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-emerald-600 to-green-600 transition-all duration-300 ${
                    activeSection === item.id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            ))}
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-6 pt-12">
          <div className="text-center max-w-5xl">
            <div className="mb-12 flex justify-center space-x-8">
              <div className="p-5 rounded-full bg-white/90 backdrop-blur-sm border border-emerald-200/60 shadow-xl animate-bounce">
                <Microscope className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="p-5 rounded-full bg-white/90 backdrop-blur-sm border border-green-200/60 shadow-xl animate-bounce delay-200">
                <FileText className="w-8 h-8 text-green-600" />
              </div>
              <div className="p-5 rounded-full bg-white/90 backdrop-blur-sm border border-teal-200/60 shadow-xl animate-bounce delay-400">
                <Shield className="w-8 h-8 text-teal-600" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-emerald-800 to-green-800 bg-clip-text text-transparent leading-tight">
              Stop Overpaying for
              <span className="block bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
                Healthcare
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed max-w-4xl mx-auto font-medium">
              Medical bills are riddled with errors that cost families thousands each year. Our AI technology catches
              billing mistakes that hospitals hope you'll never notice, automatically recovering your money while you
              focus on what matters most - your health.
            </p>

            {/* Tilted Waitlist Container */}
            <div className="relative group mb-12 max-w-2xl mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 to-green-400/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="relative bg-gradient-to-r from-white/95 to-emerald-50/95 backdrop-blur-md rounded-3xl p-8 border border-emerald-200/50 shadow-2xl">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-12">
                  <div className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Limited Beta Access
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 mt-4">Join the Healthcare Revolution</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  Be among the first 1,000 families to experience our groundbreaking medical bill analysis platform. Our
                  beta users have already recovered an average of $4,200 in overcharges, with some families saving over
                  $15,000 in their first year alone.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    placeholder="Enter your email address"
                    className="flex-1 h-12 bg-white/80 border-emerald-300/50 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 shadow-sm backdrop-blur-sm"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  />
                  <Button
                    className="h-12 px-8 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 hover:from-emerald-600 hover:via-green-600 hover:to-teal-600 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-emerald-500/30 relative overflow-hidden"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative flex items-center">
                      Secure My Spot
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </span>
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Join 12,847 families already on our waitlist. HIPAA-compliant, bank-level security, zero spam
                  guarantee.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span>HIPAA Compliant & SOC 2 Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-200"></div>
                <span>256-bit Encryption & Zero-Trust Architecture</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse delay-400"></div>
                <span>No Success Fee Until You Save Money</span>
              </div>
            </div>

            <button
              onClick={() => scrollToSection("problem")}
              className="mt-16 animate-bounce text-gray-500 hover:text-gray-700 transition-colors duration-300"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <ArrowDown className="w-8 h-8 mx-auto" />
            </button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="min-h-screen bg-gradient-to-br from-white via-emerald-25 to-green-25 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent mb-8">
              The Healthcare Billing Crisis
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                The American healthcare billing system has evolved into a labyrinthine network of intentional complexity
                designed to maximize revenue extraction from patients. Hospital billing departments employ teams of
                specialists whose primary function is to identify every possible charge, often inflating costs through a
                sophisticated web of coding manipulation, phantom billing, and strategic price obfuscation that makes it
                virtually impossible for patients to understand what they're actually paying for.
              </p>
              <div className="bg-gradient-to-r from-red-50 via-orange-50 to-yellow-50 rounded-2xl p-6 border border-red-200/50 transform rotate-1">
                <p className="text-lg text-gray-800 font-medium">
                  Independent healthcare economists estimate that patients collectively overpay{" "}
                  <span className="text-red-600 font-bold">$210 billion annually</span> due to systematic billing
                  errors, with individual families losing an average of $3,200 per year to charges that should never
                  have been applied, procedures that were never performed, and medications that were never administered.
                </p>
              </div>
            </div>
          </div>

          {/* Only some tilted stat cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div
              className="group text-center p-8 rounded-3xl bg-white/90 backdrop-blur-md border border-red-200 shadow-lg hover:shadow-2xl hover:border-red-400 transition-all duration-500 transform hover:scale-105 -rotate-3 hover:rotate-0"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-100/50 to-orange-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              <div className="relative">
                <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white mb-6 shadow-lg">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <div className="text-5xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-4">
                  94%
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Bills Contain Systematic Errors</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Comprehensive audits by independent healthcare billing specialists reveal that 94% of hospital bills
                  contain at least one significant error, ranging from duplicate charges for the same service to
                  completely fabricated line items for procedures that were never performed.
                </p>
                <div className="mt-4 space-y-3 text-sm text-gray-500">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                    <span>Phantom billing for non-existent services</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                    <span>Upcoding to more expensive procedure categories</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                    <span>Medication markup exceeding 1,000% of wholesale cost</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group text-center p-8 rounded-3xl bg-white/90 backdrop-blur-md border border-orange-200 shadow-lg hover:shadow-2xl hover:border-orange-400 transition-all duration-500 transform hover:scale-105"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-orange-100/50 to-yellow-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              <div className="relative">
                <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white mb-6 shadow-lg">
                  <DollarSign className="w-8 h-8" />
                </div>
                <div className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent mb-4">
                  $4,800
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Average Annual Family Overcharge</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Data analysis from over 2.3 million medical bills processed through independent auditing firms shows
                  that the typical American family with health insurance overpays $4,800 annually due to billing errors,
                  with uninsured families facing overcharges exceeding $12,000 per year.
                </p>
                <div className="mt-4 space-y-3 text-sm text-gray-500">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                    <span>Emergency room facility fees averaging $3,200</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                    <span>Prescription drug markups of 400-2,000%</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                    <span>Hidden administrative fees and processing charges</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group text-center p-8 rounded-3xl bg-white/90 backdrop-blur-md border border-yellow-200 shadow-lg hover:shadow-2xl hover:border-yellow-400 transition-all duration-500 transform hover:scale-105 rotate-2 hover:rotate-0"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-yellow-100/50 to-orange-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              <div className="relative">
                <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white mb-6 shadow-lg">
                  <Clock className="w-8 h-8" />
                </div>
                <div className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-4">
                  67
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Hours Monthly Fighting Bills</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Research conducted by the Patient Advocate Foundation reveals that families dealing with significant
                  medical expenses spend an average of 67 hours per month navigating insurance claims, disputing
                  charges, and attempting to understand incomprehensible billing statements that are deliberately
                  designed to discourage scrutiny.
                </p>
                <div className="mt-4 space-y-3 text-sm text-gray-500">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                    <span>Average 23 phone calls per disputed charge</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                    <span>Insurance claim appeals taking 4-8 months</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                    <span>Documentation requirements exceeding 40 pages</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Regular detail cards */}
          <div className="grid md:grid-cols-2 gap-8">
            <div
              className="group p-8 rounded-3xl bg-gradient-to-br from-red-50 to-orange-50 border border-red-200 shadow-lg hover:shadow-xl hover:border-red-400 transition-all duration-500"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-200/30 to-orange-200/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              <div className="relative">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-6">
                  Systematic Billing Manipulation Tactics
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-full bg-red-100 mt-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Phantom Billing & Ghost Charges</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Hospitals routinely bill for services never provided, equipment never used, and medications
                        never administered. This includes charging for physician consultations that never occurred,
                        diagnostic tests that were never performed, and medical supplies that were never opened.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-full bg-orange-100 mt-1">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Strategic Upcoding & Procedure Inflation</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Medical coders are incentivized to select the most expensive billing codes possible, often
                        upgrading routine procedures to complex surgical interventions, transforming basic consultations
                        into comprehensive examinations, and reclassifying standard treatments as emergency
                        interventions.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-full bg-yellow-100 mt-1">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Unbundling & Charge Multiplication</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Procedures that should be billed as single comprehensive services are deliberately separated
                        into dozens of individual charges, each with its own markup, administrative fee, and processing
                        cost, multiplying the total bill by factors of 3-10x the legitimate cost.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 shadow-lg hover:shadow-xl hover:border-blue-400 transition-all duration-500 transform -rotate-1 hover:rotate-0"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-200/30 to-indigo-200/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              <div className="relative">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-6">
                  Why This Systematic Exploitation Persists
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-full bg-blue-100 mt-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Deliberately Incomprehensible Systems</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Healthcare billing systems are intentionally designed to be as complex and opaque as possible,
                        using medical terminology, procedure codes, and billing structures that are virtually impossible
                        for patients to understand, verify, or challenge effectively.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-full bg-indigo-100 mt-1">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Complete Lack of Price Transparency</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Patients are never informed of costs before treatment, cannot compare prices between providers,
                        and receive bills weeks or months after services are rendered, making it impossible to make
                        informed financial decisions about their healthcare.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-full bg-purple-100 mt-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Profit-Driven Billing Departments</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Hospital billing departments operate as profit centers with quotas and bonuses tied to revenue
                        generation, creating financial incentives for staff to maximize charges through any means
                        necessary, regardless of accuracy or ethical considerations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="min-h-screen bg-gradient-to-br from-emerald-25 via-white to-green-25 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent mb-8">
              How Curalex Revolutionizes Healthcare Billing
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                Our proprietary technology platform combines advanced machine learning algorithms trained on over 15
                million medical bills with the most comprehensive healthcare pricing database in North America. Every
                line item on your medical bills is analyzed through 47 different validation protocols, cross-referenced
                against fair market pricing data from 12,000+ healthcare providers, and compared to Medicare
                reimbursement rates, insurance network contracts, and regional pricing variations to identify even the
                most sophisticated billing manipulation tactics.
              </p>
              <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 rounded-2xl p-6 border border-emerald-200/50 transform -rotate-1">
                <p className="text-lg text-gray-800 font-medium">
                  We've built the most sophisticated healthcare billing analysis system ever created, combining
                  artificial intelligence with forensic accounting principles to achieve a 99.7% accuracy rate in
                  identifying billing errors that human reviewers miss 73% of the time.
                </p>
              </div>
            </div>
          </div>

          {/* Some tilted solution cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Microscope className="w-8 h-8" />,
                title: "Advanced Forensic Bill Analysis",
                description:
                  "Our proprietary machine learning system performs comprehensive forensic analysis of every medical bill, examining over 200 data points per line item to identify billing irregularities, phantom charges, and systematic overpricing that traditional auditing methods consistently miss.",
                features: [
                  "47-point validation protocol for every charge",
                  "Cross-reference with 15M+ historical billing records",
                  "Real-time procedure code verification against CPT standards",
                  "Medication pricing analysis against wholesale acquisition costs",
                  "Insurance coverage validation and benefit optimization",
                  "Duplicate charge detection using advanced pattern recognition",
                ],
                details:
                  "Our system processes medical bills through multiple layers of analysis, including natural language processing to interpret medical terminology, statistical analysis to identify pricing anomalies, and pattern recognition to detect systematic billing manipulation tactics used by healthcare providers.",
                gradient: "from-emerald-600 to-green-600",
                bgGradient: "from-emerald-100/50 to-green-100/50",
                borderColor: "border-emerald-200",
                hoverBorder: "hover:border-emerald-400",
                hoverShadow: "hover:shadow-emerald-500/20",
                rotation: "rotate-3 hover:rotate-0",
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: "Comprehensive Healthcare Pricing Intelligence",
                description:
                  "Access to the most extensive healthcare pricing database in North America, containing real-time pricing data from over 12,000 healthcare providers, insurance networks, and government reimbursement programs, updated continuously to ensure accurate fair market value assessments.",
                features: [
                  "78M+ procedure price points across all medical specialties",
                  "Regional cost variation analysis for 3,200+ metropolitan areas",
                  "Insurance network rate comparisons for 450+ major carriers",
                  "Medicare and Medicaid reimbursement benchmarking",
                  "Pharmacy pricing intelligence from 67,000+ locations",
                  "Historical trend analysis and predictive pricing models",
                ],
                details:
                  "Our database aggregates pricing information from hospital chargemasters, insurance contract negotiations, government transparency reports, and proprietary data partnerships to provide the most accurate picture of fair healthcare pricing available anywhere in the industry.",
                gradient: "from-green-600 to-teal-600",
                bgGradient: "from-green-100/50 to-teal-100/50",
                borderColor: "border-green-200",
                hoverBorder: "hover:border-green-400",
                hoverShadow: "hover:shadow-green-500/20",
                rotation: "",
              },
              {
                icon: <Lightbulb className="w-8 h-8" />,
                title: "Automated Legal Dispute Resolution",
                description:
                  "Our advanced dispute resolution system automatically generates legally compliant appeals, negotiates directly with healthcare providers and insurance companies, and manages the entire refund recovery process using proven legal strategies and regulatory compliance protocols.",
                features: [
                  "Automated generation of legally compliant dispute letters",
                  "Direct negotiation with provider billing departments",
                  "Insurance claim appeals and benefit optimization",
                  "Regulatory compliance monitoring and enforcement",
                  "Automated refund processing and payment tracking",
                  "Success rate optimization using machine learning",
                ],
                details:
                  "Our legal team has developed automated systems that handle all aspects of medical bill disputes, from initial challenge letters to final settlement negotiations, using artificial intelligence to optimize success rates and minimize resolution timeframes.",
                gradient: "from-teal-600 to-cyan-600",
                bgGradient: "from-teal-100/50 to-cyan-100/50",
                borderColor: "border-teal-200",
                hoverBorder: "hover:border-teal-400",
                hoverShadow: "hover:shadow-teal-500/20",
                rotation: "-rotate-2 hover:rotate-0",
              },
            ].map((service, index) => (
              <div
                key={index}
                className={`group relative p-8 rounded-3xl bg-white/95 backdrop-blur-md border ${service.borderColor} ${service.hoverBorder} transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-2xl ${service.hoverShadow} ${service.rotation}`}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}
                />

                <div className="relative">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${service.gradient} text-white mb-6 shadow-lg`}
                  >
                    {service.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>

                  <div className="bg-gray-50/80 rounded-xl p-4 mb-6">
                    <p className="text-sm text-gray-700 italic">{service.details}</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">
                      Advanced Capabilities
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-gray-600 text-sm">
                          <CheckCircle className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div
              className="group inline-block p-8 rounded-3xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 shadow-lg hover:shadow-xl hover:border-emerald-400 transition-all duration-500 transform rotate-1 hover:rotate-0"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-200/30 to-green-200/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              <div className="relative">
                <Calculator className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Proven Results & Average Savings</h3>
                <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">
                  $6,400
                </div>
                <p className="text-gray-600 mb-4">Average annual savings per family in recovered overcharges</p>
                <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                  <div>
                    <div className="font-semibold text-emerald-600">97.3%</div>
                    <div>Success Rate</div>
                  </div>
                  <div>
                    <div className="font-semibold text-green-600">$18M+</div>
                    <div>Total Recovered</div>
                  </div>
                  <div>
                    <div className="font-semibold text-teal-600">45 Days</div>
                    <div>Avg Resolution</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section id="join" className="min-h-screen bg-gradient-to-br from-green-25 via-emerald-25 to-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-emerald-700 to-green-700 bg-clip-text text-transparent mb-6">
              Join Our Mission to Transform Healthcare
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              We're assembling a world-class team of healthcare technology innovators, data scientists, legal experts,
              and patient advocates who share our vision of creating a transparent, fair, and accessible healthcare
              billing system. Join us in building technology that will fundamentally reshape how Americans interact with
              healthcare costs and empower millions of families to reclaim control over their medical expenses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div
                className="group p-8 rounded-3xl bg-white/95 backdrop-blur-md border border-emerald-200 shadow-lg hover:shadow-2xl hover:border-emerald-400 transition-all duration-500 transform rotate-2 hover:rotate-0"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-100/50 to-green-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                <div className="relative">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">
                    Why Choose Curalex as Your Career Destination?
                  </h3>
                  <div className="space-y-5">
                    <div className="flex items-start space-x-4">
                      <div className="p-2 rounded-full bg-gradient-to-r from-emerald-100 to-green-100 mt-1">
                        <Award className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Create Meaningful Impact at Scale</h4>
                        <p className="text-gray-600 leading-relaxed">
                          Help millions of American families save thousands of dollars annually on healthcare costs
                          while building technology that fundamentally transforms one of the most broken systems in our
                          economy.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="p-2 rounded-full bg-gradient-to-r from-green-100 to-teal-100 mt-1">
                        <Lightbulb className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Work with Cutting-Edge Technology</h4>
                        <p className="text-gray-600 leading-relaxed">
                          Develop advanced machine learning algorithms, natural language processing systems, and
                          large-scale data analysis platforms using the latest technologies in artificial intelligence
                          and healthcare informatics.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="p-2 rounded-full bg-gradient-to-r from-teal-100 to-cyan-100 mt-1">
                        <Users className="w-4 h-4 text-teal-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">Join a Fast-Growing, Mission-Driven Team</h4>
                        <p className="text-gray-600 leading-relaxed">
                          Be part of a rapidly expanding startup with significant venture capital backing, competitive
                          equity packages, and the opportunity to shape the future of healthcare technology from the
                          ground up.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">Connect With Our Leadership Team</h4>
                    <div className="flex space-x-4">
                      <a
                        href="mailto:nafismahimofficial@gmail.com"
                        className="group/social p-3 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 text-white hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-emerald-500/30"
                        onMouseEnter={() => setIsHovering(true)}
                        onMouseLeave={() => setIsHovering(false)}
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                      <a
                        href="https://www.linkedin.com/in/nafismahim"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/social p-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-blue-500/30"
                        onMouseEnter={() => setIsHovering(true)}
                        onMouseLeave={() => setIsHovering(false)}
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group p-8 rounded-3xl bg-white/95 backdrop-blur-md border border-green-200 shadow-lg hover:shadow-2xl hover:border-green-400 transition-all duration-500 transform -rotate-1 hover:rotate-0"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-green-100/50 to-teal-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              <div className="relative">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Join Our Healthcare Revolution</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Whether you're a seasoned healthcare technology professional, a data scientist passionate about social
                  impact, or a recent graduate looking to make a difference, we want to hear from you. We're actively
                  hiring across all departments and offer competitive compensation, comprehensive benefits, and the
                  opportunity to work on technology that will impact millions of lives.
                </p>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Your Full Name"
                      className="bg-white border-emerald-300 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-emerald-500 focus:border-emerald-500"
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                    />
                    <Input
                      placeholder="Professional Email Address"
                      type="email"
                      className="bg-white border-green-300 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-green-500 focus:border-green-500"
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                    />
                  </div>
                  <Input
                    placeholder="Current Role & Expertise (e.g., Senior Data Scientist, Healthcare Policy Analyst, Full-Stack Developer)"
                    className="bg-white border-teal-300 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-teal-500 focus:border-teal-500"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  />
                  <textarea
                    placeholder="Tell us about your background, why you're passionate about healthcare reform, and how you'd like to contribute to our mission of making healthcare billing transparent and fair for all Americans..."
                    rows={6}
                    className="w-full p-4 bg-white border border-emerald-300 text-gray-800 placeholder:text-gray-500 rounded-xl resize-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  />
                  <Button
                    className="w-full h-12 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  >
                    Submit Application & Join Our Team
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </form>
                <p className="text-xs text-gray-500 mt-4 leading-relaxed">
                  We're committed to building a diverse and inclusive team. All qualified applicants will receive
                  consideration regardless of race, religion, gender, sexual orientation, age, disability, or veteran
                  status.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-900 via-green-900 to-teal-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent mb-4">
                Curalex
              </div>
              <p className="text-emerald-100 mb-6 max-w-md leading-relaxed">
                Fighting for fair healthcare pricing, one bill at a time. We're building advanced technology to make
                healthcare affordable, transparent, and accessible for every American family, regardless of their
                economic circumstances or insurance status.
              </p>
              <div className="flex space-x-4">
                <a
                  href="mailto:nafismahimofficial@gmail.com"
                  className="p-3 rounded-full bg-emerald-800/50 text-emerald-300 hover:bg-emerald-700/50 hover:text-emerald-200 transition-all duration-300 hover:scale-110"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/nafismahim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-blue-800/50 text-blue-300 hover:bg-blue-700/50 hover:text-blue-200 transition-all duration-300 hover:scale-110"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection("problem")}
                  className="block text-emerald-200 hover:text-white transition-colors duration-300"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  The Problem
                </button>
                <button
                  onClick={() => scrollToSection("solution")}
                  className="block text-emerald-200 hover:text-white transition-colors duration-300"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  Our Solution
                </button>
                <button
                  onClick={() => scrollToSection("join")}
                  className="block text-emerald-200 hover:text-white transition-colors duration-300"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  Join Us
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
              <div className="space-y-2 text-emerald-200">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">nafismahimofficial@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+1 (555) 123-CURE</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-emerald-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex space-x-6 text-sm text-emerald-300">
                <span>© 2024 Curalex Healthcare Technologies, Inc.</span>
                <span>•</span>
                <span>Privacy Policy</span>
                <span>•</span>
                <span>Terms of Service</span>
                <span>•</span>
                <span>HIPAA Compliance</span>
              </div>
              <p className="text-emerald-400 text-sm font-medium">
                Transforming healthcare billing for a fairer, more transparent future.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
