"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const categories = [
  { id: "all", label: "All Products", labelBn: "সব পণ্য" },
  { id: "for-my-babu", label: "For My Babu", labelBn: "বাবুর জন্য 💙" },
  { id: "for-my-sona", label: "For My Sona", labelBn: "সোনার জন্য ⭐" },
  { id: "for-both", label: "For Both", labelBn: "দুজনের জন্য 💕" },
  { id: "seasonal", label: "Seasonal", labelBn: "উৎসব 🎁" },
];

const priceRanges = [
  { id: "all", label: "All Prices" },
  { id: "under-1000", label: "Under ৳1,000" },
  { id: "1000-2000", label: "৳1,000 – ৳2,000" },
  { id: "2000-3000", label: "৳2,000 – ৳3,000" },
  { id: "above-3000", label: "Above ৳3,000" },
];

const sortOptions = [
  { id: "bestselling", label: "Best Selling" },
  { id: "newest", label: "Newest First" },
  { id: "price-low", label: "Price: Low to High" },
  { id: "price-high", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div
      style={{
        borderBottom: "1px solid #e8ddd5",
        paddingBottom: "16px",
        marginBottom: "16px",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: "0 0 12px",
          fontFamily: "var(--font-dm-sans)",
          fontWeight: "700",
          fontSize: "11px",
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          color: "#0A0A3E",
        }}
      >
        {title}
        {open ? (
          <ChevronUp size={14} color="#7a6e65" />
        ) : (
          <ChevronDown size={14} color="#7a6e65" />
        )}
      </button>
      {open && children}
    </div>
  );
}

interface FilterSidebarProps {
  selectedCategory: string;
  selectedPrice: string;
  selectedSort: string;
  onCategoryChange: (id: string) => void;
  onPriceChange: (id: string) => void;
  onSortChange: (id: string) => void;
}

export function FilterSidebar({
  selectedCategory,
  selectedPrice,
  selectedSort,
  onCategoryChange,
  onPriceChange,
  onSortChange,
}: FilterSidebarProps) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "20px",
        padding: "24px",
        border: "1px solid #e8ddd5",
        position: "sticky",
        top: "100px",
        boxShadow: "0 4px 24px rgba(10,10,62,0.06)",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "1.1rem",
          fontWeight: "700",
          color: "#0A0A3E",
          marginBottom: "20px",
        }}
      >
        Filter & Sort
      </h3>

      {/* Sort */}
      <Section title="Sort By">
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {sortOptions.map((opt) => (
            <label
              key={opt.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "13px",
                color: selectedSort === opt.id ? "#E8470A" : "#7a6e65",
                fontWeight: selectedSort === opt.id ? "600" : "400",
              }}
            >
              <input
                type="radio"
                name="sort"
                checked={selectedSort === opt.id}
                onChange={() => onSortChange(opt.id)}
                style={{ accentColor: "#E8470A" }}
              />
              {opt.label}
            </label>
          ))}
        </div>
      </Section>

      {/* Category */}
      <Section title="Category">
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {categories.map((cat) => (
            <label
              key={cat.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "13px",
                color: selectedCategory === cat.id ? "#E8470A" : "#7a6e65",
                fontWeight: selectedCategory === cat.id ? "600" : "400",
              }}
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === cat.id}
                onChange={() => onCategoryChange(cat.id)}
                style={{ accentColor: "#E8470A" }}
              />
              <span>{cat.label}</span>
              <span
                style={{
                  fontFamily: "var(--font-hind)",
                  fontSize: "11px",
                  color: "#c9a84c",
                  marginLeft: "auto",
                }}
              >
                {cat.labelBn}
              </span>
            </label>
          ))}
        </div>
      </Section>

      {/* Price */}
      <Section title="Price Range">
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {priceRanges.map((range) => (
            <label
              key={range.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "13px",
                color: selectedPrice === range.id ? "#E8470A" : "#7a6e65",
                fontWeight: selectedPrice === range.id ? "600" : "400",
              }}
            >
              <input
                type="radio"
                name="price"
                checked={selectedPrice === range.id}
                onChange={() => onPriceChange(range.id)}
                style={{ accentColor: "#E8470A" }}
              />
              {range.label}
            </label>
          ))}
        </div>
      </Section>

      {/* Special */}
      <Section title="Special">
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            fontFamily: "var(--font-dm-sans)",
            fontSize: "13px",
            color: "#7a6e65",
          }}
        >
          <input type="checkbox" style={{ accentColor: "#E8470A" }} />✨ Bespoke
          / Personalizable
        </label>
      </Section>
    </div>
  );
}
