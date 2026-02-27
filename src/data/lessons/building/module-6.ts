import type { Lesson } from "@/types/course"
import { module6Lessons } from "../module-6"

// Course A Module 6: Case Studies & Project Planning
// Sources: M6-L1, M6-L2, M6-L3 (case studies) + adapted M6-L5 (What to Do Next)

export const buildingModule6Lessons: Lesson[] = [
  { ...module6Lessons[1], id: "b-lesson-1" }, // Case Study: Ricecrete Family Home
  { ...module6Lessons[2], id: "b-lesson-2" }, // Case Study: Bamboo Grid-Shell Pavilion
  {
    id: "b-lesson-3",
    title: "What to Do Next: Building Knowledge",
    duration: "10 min",
    content: [
      {
        type: "overview",
        items: [
          "Discover advanced learning resources for bamboo and natural building",
          "Plan your first hands-on building project at any scale",
          "Explore the companion digital design course",
          "Connect with the BioBuilds community and industry",
        ],
      },
      {
        type: "paragraph",
        text: "Completing this course gives you a solid foundation in bamboo and ricecrete building materials, structural systems, and construction techniques. Here are the best next steps to deepen your building knowledge and start practicing.",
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
          "Bamboo U (bamboou.com) — Online and in-person bamboo construction courses. The gold standard for serious bamboo builders.",
          "INBAR (inbar.int) — International Bamboo and Rattan Organisation. Free technical manuals and research papers.",
          "ISO 22156 — International standard for bamboo structural design. Essential reference for engineered bamboo.",
          "National Building Code of the Philippines — Check local requirements for bamboo and alternative materials.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Build Something",
      },
      {
        type: "paragraph",
        text: "The best thing you can do after this course is build something — even small. A bamboo bench. A garden shade structure. A simple tool shed. Building at small scale teaches you about materials, connections, and construction sequence in a way no course can. Your first build will be imperfect, but it will be real — and infinitely more educational than another month of online learning.",
      },
      {
        type: "heading",
        level: 2,
        text: "Learn Digital Design Too",
      },
      {
        type: "paragraph",
        text: "If you haven't already, check out our companion course — '3D Design for Natural Building'. It teaches you to create 3D models, photorealistic renderings, and technical drawings of the bamboo and ricecrete structures you've learned about in this course. The digital skills complement the building knowledge perfectly.",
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
        text: "Natural building in the Philippines is still early. You are part of a small but growing community of builders choosing sustainable materials. Every bamboo-ricecrete building you design and build is proof of concept for an entire industry.",
      },
    ],
  },
]
