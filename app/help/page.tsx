import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Pill, ArrowLeft, Mail } from "lucide-react"

export default function HelpPage() {
  const faqs = [
    {
      question: "How do I add a new medication?",
      answer:
        'Navigate to the Medications page and click "Add Medication". Enter the medication name, dosage, and schedule, then save.',
    },
    {
      question: "Can I use DoseFlow offline?",
      answer:
        "Yes! DoseFlow is a Progressive Web App that works offline. Your data is stored locally and syncs when you reconnect.",
    },
    {
      question: "How do I share reports with my doctor?",
      answer:
        'Go to the Reports page, generate a report for your desired time period, and use the "Share" button to create a shareable link or export as PDF.',
    },
    {
      question: "What if I miss a dose?",
      answer:
        'Simply log it as "Missed" in the app. DoseFlow will track this in your adherence statistics and help you identify patterns.',
    },
    {
      question: "Is my health data secure?",
      answer:
        "Absolutely. We use industry-standard encryption and never sell your data. See our Privacy Policy for full details.",
    },
    {
      question: "Can I set custom reminder times?",
      answer: "Yes! When adding or editing a medication, you can set specific times or intervals for reminders.",
    },
  ]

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
        <h1 className="text-5xl font-bold mb-6">Help Center</h1>
        <p className="text-xl text-muted-foreground mb-12">Find answers to common questions about DoseFlow</p>

        <div className="space-y-6 mb-16">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-xl border border-border bg-surface p-6">
              <h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
              <p className="text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl gradient-primary p-8 text-white text-center">
          <Mail className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Still Need Help?</h2>
          <p className="text-lg mb-6 opacity-90">
            Our support team is here to assist you with any questions or issues.
          </p>
          <Button size="lg" variant="secondary">
            Contact Support
          </Button>
        </div>
      </main>
    </div>
  )
}
