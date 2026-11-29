import { useState } from "react";
import "./shoeSearch.css";

export default function BlogPage() {
  const [query, setQuery] = useState("");

  const [results, setResults] = useState([]);

  return (

  )
};

// When a user lands on your site:

// They see the TopBar — flag, blog title, skyline, tagline
// Below that they see the FilterBar — All is active by default
// Below the FilterBar they see all 14 photos in the scrapbook layout (Layout 3) — freeform, asymmetric blocks with captions and text
// They click a category button — say Night
// The FilterBar highlights Night as active
// The scrapbook layout disappears and is replaced by a clean grid showing only the 3 night photos
// They click All again
// The grid disappears and the full scrapbook comes back with all 14 photos
// They scroll through, read captions, enjoy the blog

// That's the entire user flow. Two states: All = scrapbook, any filter = grid.



  // Rename ShoeSearch.jsx → BlogPage.jsx and shoeSearch.css → blogPage.css
  // Build FilterBar — the row of category buttons (All, Parks, Skyline, Night, Food & Eats), basic structure only
  // Build PhotoSection — the reusable block: photo, caption, and text. Basic structure only
  // Build PhotoGrid — the grid layout that holds multiple PhotoSections. Basic structure only
  // Build BlogPage — brings FilterBar + PhotoSections together in the scrapbook arrangement, using all 14 photos
  // Style everything to match Layout 3 — the asymmetric blocks, navy/red/cream palette, Playfair + Inter fonts, photo sizing, spacing
  // Wire up the filter logic — clicking a category hides non-matching photos and switches from scrapbook layout to PhotoGrid
  // Swap in your real photos and write your captions and blog text


// 🌳 Parks & Nature (4 photos)

// ParkView.jpg
// Duck.jpg
// Flowers.jpg
// HighRises.jpg

// 🏙️ Skyline (3 photos)

// CindysBalcony.jpg
// SearsTower.jpg
// WinterRooftop.jpg

// 🌙 Night (3 photos)

// MercedesBenz.jpg
// NightView.jpg
// ChristmasDecor.jpg

// 🍽️ Food & Eats (4 photos)

// Avil_in_the_Park.jpg
// Latte.jpg
// SmokedSalmonBreakfast.jpg
// WholeFoods.jpg