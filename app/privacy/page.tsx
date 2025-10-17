import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Pill, ArrowLeft } from "lucide-react"

export default function PrivacyPage() {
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
        <h1 className="text-5xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">Last updated: January 2025</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-3xl font-bold mb-4">Your Privacy Matters</h2>
            <p className="text-muted-foreground">
              At DoseFlow, we take your privacy seriously. This policy explains how we collect, use, and protect your
              personal health information.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Information We Collect</h2>
            <p className="text-muted-foreground mb-4">We collect information that you provide directly to us:</p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Account information (name, email, password)</li>
              <li>Medication details (names, dosages, schedules)</li>
              <li>Dose logging data (taken, missed, snoozed)</li>
              <li>Optional notes and health observations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">Your information is used to:</p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Provide medication reminders and tracking</li>
              <li>Generate adherence analytics and reports</li>
              <li>Improve our services and user experience</li>
              <li>Send important updates about your account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Data Security</h2>
            <p className="text-muted-foreground">
              We implement industry-standard security measures to protect your data, including encryption, secure
              servers, and regular security audits. Your health information is stored securely and is never sold to
              third parties.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Your Rights</h2>
            <p className="text-muted-foreground mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Access your personal data</li>
              <li>Request data correction or deletion</li>
              <li>Export your data in a portable format</li>
              <li>Opt out of non-essential communications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
            <p className="text-muted-foreground">
              If you have questions about this privacy policy, please contact us at{" "}
              <a href="mailto:privacy@doseflow.app" className="text-primary hover:underline">
                privacy@doseflow.app
              </a>
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
