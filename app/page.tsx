"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import HomePage from "@/components/pages/home-page"
import AssistantPage from "@/components/pages/assistant-page"
import ImageDiagnosisPage from "@/components/pages/image-diagnosis-page"
import FeaturesPage from "@/components/pages/features-page"
import LanguagesPage from "@/components/pages/languages-page"
import AboutPage from "@/components/pages/about-page"
import ContactPage from "@/components/pages/contact-page"

export default function App() {
  const [currentPage, setCurrentPage] = useState("home")

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />
      case "assistant":
        return <AssistantPage />
      case "diagnosis":
        return <ImageDiagnosisPage />
      case "market-yard":
        // Navigate to the dedicated route
        if (typeof window !== 'undefined') {
          window.location.href = '/market-yard'
        }
        return null
      case "features":
        return <FeaturesPage />
      case "languages":
        return <LanguagesPage />
      case "about":
        return <AboutPage />
      case "contact":
        return <ContactPage />
      default:
        return <HomePage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  )
}
