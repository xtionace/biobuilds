import type { Lesson } from "@/types/course"
import { module6Lessons } from "../module-6"

// Course B Module 6: Capstone — Full Design Package
// Sources: M6-L4 (Full Design Brief) + adapted M6-L5 (What to Do Next)

export const designModule6Lessons: Lesson[] = [
  { ...module6Lessons[3], id: "d-lesson-1" }, // Your Project: Full Design Brief
  {
    id: "d-lesson-2",
    title: "What to Do Next: Design Skills",
    duration: "10 min",
    content: [
      {
        type: "overview",
        items: [
          "Explore advanced SketchUp, Blender, and FreeCAD learning resources",
          "Build a portfolio of sustainable building designs for clients and communities",
          "Connect with bamboo building organizations and communities",
          "Plan your path from digital design skills to real-world projects",
        ],
      },
      {
        type: "paragraph",
        text: "Completing this course gives you the digital design skills to model, render, and document bamboo and ricecrete buildings. Here are the best next steps to deepen your design abilities and build a portfolio.",
      },
      {
        type: "youtube",
        videoId: "FlmgpmDXaSI",
        title: "Bamboo U — Learning Bamboo Construction and Design",
        caption: "Bamboo U offers online and in-person courses on bamboo construction going well beyond what this course covers. Visit bamboou.com or search 'Bamboo U' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Continue Learning",
      },
      {
        type: "list",
        items: [
          "SketchUp Campus (learn.sketchup.com) — Official SketchUp training, free for many courses.",
          "Blender Guru YouTube channel — The best free Blender learning content, including architectural visualization tutorials.",
          "FreeCAD documentation (wiki.freecadweb.org) — Complete written and video tutorials for the BIM workbench.",
          "Polyfjord and CG Cookie — Additional Blender architecture tutorials for advanced techniques.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Build Your Portfolio",
      },
      {
        type: "paragraph",
        text: "Design more buildings. Design a home for yourself. Design a community center. Each project teaches you new things. Save your Blender renders, organize your FreeCAD drawing sets, and build a portfolio of sustainable building designs. This portfolio is your calling card — whether you're applying for architecture firms, pitching to clients, or sharing with your community.",
      },
      {
        type: "heading",
        level: 2,
        text: "Learn Building Science Too",
      },
      {
        type: "paragraph",
        text: "If you haven't already, check out our companion course — 'Building with Bamboo & Ecocrete'. It teaches the materials science, structural systems, and construction techniques behind the buildings you're designing. Understanding how bamboo and ricecrete actually work makes you a much better designer.",
      },
      {
        type: "heading",
        level: 2,
        text: "Connect with BioBuilds",
      },
      {
        type: "list",
        items: [
          "Email: sales@biobuildsystems.com — for pricing, availability, and project consultations",
          "Phone: (701) 581-7578",
          "BioBuilds supplies eco blocks and can advise on ricecrete mix ratios for the Philippine climate",
          "Share your project with us — we feature student projects on our website and social media",
        ],
      },
      {
        type: "tip",
        text: "Natural building in the Philippines is still early. You are part of a small but growing community of designers choosing sustainable materials. Every bamboo-ricecrete building you model and document makes the case for an entire industry.",
      },
    ],
  },
]
