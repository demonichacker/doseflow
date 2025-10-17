import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Pill, ArrowLeft } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
              <Pill className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold">DoseFlow</span>
          </Link>

          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-5xl font-bold mb-6">About DoseFlow</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Empowering patients to take control of their medication adherence
        </p>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground mb-8">
            DoseFlow was created to solve a critical healthcare challenge: medication non-adherence. Studies show that
            nearly 50% of patients don't take their medications as prescribed, leading to worse health outcomes and
            increased healthcare costs.
          </p>

          <h2 className="text-3xl font-bold mb-4">Why We Built This</h2>
          <p className="text-muted-foreground mb-8">
            We believe that technology can bridge the gap between prescription and adherence. DoseFlow combines smart
            reminders, visual tracking, and comprehensive analytics to help patients stay on track with their
            medications while providing healthcare providers with valuable insights.
          </p>

          <h2 className="text-3xl font-bold mb-4">Our Approach</h2>
          <p className="text-muted-foreground mb-4">DoseFlow is built with three core principles:</p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-8">
            <li>
              <strong>Privacy First:</strong> Your health data belongs to you and stays under your control
            </li>
            <li>
              <strong>Accessibility:</strong> Works offline and on any device, ensuring everyone can benefit
            </li>
            <li>
              <strong>Evidence-Based:</strong> Built on proven behavioral science principles to improve adherence
            </li>
          </ul>

          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted-foreground">
            Have questions or feedback? We'd love to hear from you at{" "}
            <a href="mailto:hello@doseflow.app" className="text-primary hover:underline">
              hello@doseflow.app
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}
