import { Section } from "@/components/Section"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is this course really free?",
    answer:
      "Yes! This course is 100% free as part of BioBuilds' mission to promote sustainable building practices in the Philippines. All tools we teach — SketchUp Free, Blender, and FreeCAD — are also free to download and use.",
  },
  {
    question: "Do I need prior 3D design experience?",
    answer:
      "No prior experience needed! The course starts from the basics in Module 1. If you can use a computer and are interested in sustainable building, you can learn these tools. We'll walk you through every step.",
  },
  {
    question: "What software do I need to install?",
    answer:
      "You'll need SketchUp Free (browser-based, no install needed), Blender (free download), and FreeCAD (free download). We'll guide you through setup in Module 1. Total install size is approximately 1–2 GB.",
  },
  {
    question: "How long does the course take to complete?",
    answer:
      "The course includes approximately 12 hours of content across 6 modules. You can learn at your own pace — some students complete it in a weekend, others spread it over a few weeks.",
  },
  {
    question: "Will I get a certificate?",
    answer:
      "Currently, this is an informal educational resource. We're exploring options for certificates or badges in future versions based on student feedback.",
  },
  {
    question: "Can I design my own bamboo or ricecrete project?",
    answer:
      "Absolutely — that's the goal! By the end of the course, you'll have the skills to design your own sustainable building projects. Module 6 includes project templates to get you started.",
  },
  {
    question: "I'm based outside the Philippines — can I still take the course?",
    answer:
      "Yes! The design principles and tools apply globally. While BioBuilds is Philippine-based, bamboo and natural building materials are used worldwide. The techniques you'll learn work anywhere.",
  },
  {
    question: "What if I get stuck or have questions?",
    answer:
      "Reach out to us at sales@biobuildsystems.com. We're building a community of natural building enthusiasts and are happy to help you along the way.",
  },
]

export function CourseFAQ() {
  return (
    <Section id="faq" variant="muted">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Frequently Asked Questions
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Everything you need to know about the Digital Design for Sustainable
          Building course.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible>
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}
