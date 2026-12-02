"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { FilterSidebar } from "./FilterSidebar";

interface ProductGridProps {
  activeZone: "all" | "babu" | "sona";
}

export function ProductGrid({ activeZone }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedSort, setSelectedSort] = useState("bestselling");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    // Zone filter
    if (activeZone === "babu") {
      result = result.filter((p) => p.shopCategory.includes("for-my-babu"));
    } else if (activeZone === "sona") {
      result = result.filter((p) => p.shopCategory.includes("for-my-sona"));
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.shopCategory.includes(selectedCategory));
    }

    // Price filter
    if (selectedPrice === "under-1000") {
      result = result.filter((p) => p.price < 1000);
    } else if (selectedPrice === "1000-2000") {
      result = result.filter((p) => p.price >= 1000 && p.price <= 2000);
    } else if (selectedPrice === "2000-3000") {
      result = result.filter((p) => p.price > 2000 && p.price <= 3000);
    } else if (selectedPrice === "above-3000") {
      result = result.filter((p) => p.price > 3000);
    }

    // Sort
    if (selectedSort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (selectedSort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (selectedSort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (selectedSort === "newest") {
      result = result
        .filter((p) => p.isNew)
        .concat(result.filter((p) => !p.isNew));
    } else if (selectedSort === "bestselling") {
      result = result
        .filter((p) => p.isBestseller)
        .concat(result.filter((p) => !p.isBestseller));
    }

    return result;
  }, [activeZone, selectedCategory, selectedPrice, selectedSort]);

  return (
    <div>
      {/* Mobile Filter Toggle */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "24px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "13px",
            color: "#888",
          }}
        >
          Showing{" "}
          <strong style={{ color: "#1a1a1a" }}>{filtered.length}</strong>{" "}
          products
        </p>

        <button
          onClick={() => setMobileFilterOpen(true)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "white",
            border: "1.5px solid #e8e8e8",
            borderRadius: "25px",
            padding: "10px 20px",
            fontSize: "13px",
            fontWeight: "600",
            color: "#1a1a1a",
            cursor: "pointer",
            fontFamily: "var(--font-dm-sans)",
          }}
          className="show-mobile-filter"
        >
          <SlidersHorizontal size={15} color="#e91e8c" />
          Filter & Sort
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "240px 1fr",
          gap: "32px",
          alignItems: "start",
        }}
      >
        {/* Sidebar */}
        <div className="hide-filter-mobile">
          <FilterSidebar
            selectedCategory={selectedCategory}
            selectedPrice={selectedPrice}
            selectedSort={selectedSort}
            onCategoryChange={setSelectedCategory}
            onPriceChange={setSelectedPrice}
            onSortChange={setSelectedSort}
          />
        </div>

        {/* Products */}
        <div>
          {filtered.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "80px 20px",
                background: "#fafafa",
                borderRadius: "20px",
                border: "1px solid #f0f0f0",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🔍</div>
              <p
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "1.2rem",
                  fontWeight: "600",
                  color: "#1a1a1a",
                  marginBottom: "8px",
                }}
              >
                No products found
              </p>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "13px",
                  color: "#aaa",
                }}
              >
                Try adjusting your filters
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "20px",
              }}
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <>
          <div
            onClick={() => setMobileFilterOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.4)",
              zIndex: 300,
            }}
          />
          <div
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              background: "white",
              borderRadius: "24px 24px 0 0",
              padding: "24px",
              zIndex: 301,
              maxHeight: "80vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "20px",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "1.1rem",
                  fontWeight: "700",
                  color: "#1a1a1a",
                }}
              >
                Filter & Sort
              </h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <X size={20} color="#666" />
              </button>
            </div>
            <FilterSidebar
              selectedCategory={selectedCategory}
              selectedPrice={selectedPrice}
              selectedSort={selectedSort}
              onCategoryChange={(id) => {
                setSelectedCategory(id);
                setMobileFilterOpen(false);
              }}
              onPriceChange={(id) => {
                setSelectedPrice(id);
                setMobileFilterOpen(false);
              }}
              onSortChange={(id) => {
                setSelectedSort(id);
                setMobileFilterOpen(false);
              }}
            />
          </div>
        </>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hide-filter-mobile { display: none !important; }
          .show-mobile-filter { display: flex !important; }
          div[style*="grid-template-columns: 240px 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
