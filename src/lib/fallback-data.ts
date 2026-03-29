import type { SiteContent } from "@/types/content";

const now = new Date().toISOString();

export const fallbackContent: SiteContent = {
  source: "fallback",
  updatedAt: now,
  writing: [
    {
      id: "writing-1",
      section: "writing",
      title: "Midnight Studio Notes",
      author: "A. Student",
      summary:
        "A short reflection on deadlines, process, and finding confidence as a student writer.",
      imageUrl:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Writing", "Featured"],
      publishedAt: "2026-03-10",
    },
    {
      id: "writing-2",
      section: "writing",
      title: "Two Trains and a Poem",
      author: "M. Lee",
      summary:
        "Poetry snapshot from Auckland commutes and campus life, written during morning travel.",
      imageUrl:
        "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Writing", "Poetry"],
      publishedAt: "2026-03-06",
    },
    {
      id: "writing-3",
      section: "writing",
      title: "Draft Room 03",
      author: "K. Rana",
      summary:
        "Script fragment exploring voice, rhythm, and stage movement in short form scenes.",
      imageUrl:
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Writing", "Script"],
      publishedAt: "2026-02-28",
    },
  ],
  art: [
    {
      id: "art-1",
      section: "art",
      title: "Streetlight Layers",
      author: "R. Tane",
      summary:
        "Digital collage based on night buses, glow maps, and textured photography.",
      imageUrl:
        "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Art", "Digital"],
      publishedAt: "2026-03-09",
    },
    {
      id: "art-2",
      section: "art",
      title: "Gesture Blockouts",
      author: "J. Tran",
      summary:
        "Sketchbook pages focused on motion studies and silhouette composition.",
      imageUrl:
        "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Art", "Sketch"],
      publishedAt: "2026-03-02",
    },
    {
      id: "art-3",
      section: "art",
      title: "Pulse Board",
      author: "N. Singh",
      summary:
        "Mixed-media board testing color contrast and typography with urban references.",
      imageUrl:
        "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Art", "Mixed Media"],
      publishedAt: "2026-02-25",
    },
  ],
  music: [
    {
      id: "music-1",
      section: "music",
      title: "Corner Session 01",
      author: "L. Park",
      summary:
        "A collaborative set blending guitar loops and textured lo-fi percussion.",
      imageUrl:
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Music", "Live"],
      publishedAt: "2026-03-11",
    },
    {
      id: "music-2",
      section: "music",
      title: "Signals Demo",
      author: "T. Morgan",
      summary:
        "Experimental ambient demo with vocal chops and short piano motifs.",
      imageUrl:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Music", "Original"],
      publishedAt: "2026-03-04",
    },
    {
      id: "music-3",
      section: "music",
      title: "Open Mic Rehearsal",
      author: "S. Zhao",
      summary:
        "Pre-show rehearsal snippets and arrangement notes for student performers.",
      imageUrl:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
      link: "#",
      tags: ["Music", "Campus"],
      publishedAt: "2026-02-27",
    },
  ],
  upcoming: [
    {
      id: "event-1",
      title: "Flash Fiction Challenge",
      author: "Creative Committee",
      date: "2026-04-18",
      status: "comp-open",
      link: "#",
    },
    {
      id: "event-2",
      title: "Open Mic Night",
      author: "Events Team",
      date: "2026-04-26",
      status: "event-upcoming",
      link: "#",
    },
  ],
  winners: [
    {
      id: "winner-1",
      title: "Best Poem 2025: Harbor Lines",
      author: "J. Kim",
      date: "2025-11-22",
      link: "#",
    },
    {
      id: "winner-2",
      title: "Digital Art Winner 2025: Neon Rain",
      author: "M. Singh",
      date: "2025-11-14",
      link: "#",
    },
  ],
};
