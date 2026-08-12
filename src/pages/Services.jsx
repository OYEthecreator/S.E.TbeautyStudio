import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "../components/Layout";

const STORAGE_KEY = "setbeauty_services_page_v1";

const SERVICE_IMAGE_QUERIES = {
  "lash-normal-classic":
    "classic eyelash extensions natural lashes beauty",
  "lash-normal-hybrid":
    "hybrid eyelash extensions wispy lashes beauty",
  "lash-wispy-hybrid":
    "wispy hybrid eyelash extensions beauty",
  "lash-cat-eye-hybrid":
    "cat eye hybrid eyelash extensions beauty",

  "mp-manicure-classic":
    "classic manicure natural nails nail polish salon",

  "mp-pedicure-basic":
    "basic pedicure feet nail polish salon",
  "mp-pedicure-classic":
    "classic pedicure foot scrub massage nail salon",
  "mp-pedicure-gel":
    "gel pedicure toenails gel polish salon",
  "mp-pedicure-jelly":
    "jelly pedicure jelly foot soak salon",

  "hair-installation":
    "lace wig hair installation woman salon",
  "hair-360-installation":
    "360 lace frontal wig installation hairstyle",
  "hair-ponytail-basic":
    "sleek ponytail hairstyle woman",
  "hair-frontal-ponytail":
    "frontal ponytail hairstyle lace frontal",
  "hair-half-half-frontal-ponytail":
    "half up half down frontal ponytail hairstyle",
  "hair-half-half-ponytail":
    "half up half down ponytail hairstyle",
  "hair-basic-sewin":
    "sew in weave hairstyle woman hair salon",
  "hair-c-part-sewin":
    "C part sew in weave hairstyle",
  "hair-versatile-sewin":
    "versatile sew in hairstyle woman",
  "hair-styling-of-sewin":
    "sew in hairstyle styling hair salon",
  "hair-installation-touchup":
    "wig installation touch up hair salon",
  "hair-natural-straightening":
    "natural hair straightening silk press salon",
  "hair-wig-styling-curl":
    "curly wig styling woman hair salon",
  "hair-wig-styling-straight":
    "straight wig styling woman hair salon",
  "hair-revamping":
    "wig revamping restoration hair salon",

  "hair-bleaching":
    "hair bleaching lightening salon",
  "hair-dye":
    "hair dye coloring salon woman",
  "hair-black-colour":
    "black hair color salon",
  "hair-extra-colour":
    "multicolor hair coloring salon",

  "hair-without-relaxer":
    "natural hair salon treatment woman",
  "hair-with-our-relaxer-1":
    "hair relaxing treatment salon",
  "hair-with-our-relaxer-2":
    "hair relaxer salon treatment",
  "hair-texturizing-without-product":
    "natural hair texturizing salon",
  "hair-texturizing-with-product":
    "hair texturizing treatment salon",

  "hair-loosening":
    "hair loosening natural hair salon",
  "hair-wash-dry":
    "hair wash blow dry salon",
  "hair-steaming":
    "hair steaming treatment salon",
  "hair-trimming":
    "hair trimming salon woman",
  "hair-wash-didi":
    "hair wash didi hairstyle salon",
  "hair-didi-only":
    "didi hairstyle Nigerian hair braiding",

  "hair-cornrow-10":
    "cornrow hairstyle ten cornrows",
  "hair-cornrow-above-10":
    "multiple cornrow braids hairstyle",
  "hair-wash-cornrows-10":
    "washed natural hair cornrows",
  "hair-wash-cornrows-above-10":
    "natural hair wash cornrows braiding",
  "hair-natural-wash-blowdry":
    "natural hair wash blow dry cornrows",

  "nails-acrylic-short-design":
    "short acrylic nails nail art design",
  "nails-gel-stickon-design":
    "gel press on stick on nails nail art",
  "nails-gel-polish-toes":
    "gel polish toenails pedicure",
  "nails-plain-acrylic-short":
    "short plain acrylic nails",
  "nails-acrylic-toe-plain":
    "acrylic toenails plain",
  "nails-acrylic-plain-medium":
    "medium length acrylic nails plain",
  "nails-gel-polish-medium-french":
    "medium gel nails French tip",
  "nails-gel-polish-natural":
    "gel polish natural nails",
};

const img = (id) => {
  const query =
    SERVICE_IMAGE_QUERIES[id] ||
    "professional luxury beauty salon";

  return `https://loremflickr.com/400/300/${encodeURIComponent(
    query
  )}?lock=${encodeURIComponent(id)}`;
};

const mkStyle = (id, name, price, opts = {}) => ({
  id,
  name,
  price,
  duration: opts.duration || "N/A",
  maintenance: opts.maintenance || "N/A",
  desc: opts.desc || "",
  includes: opts.includes || [],
  image: opts.image || img(id),
});

const DEFAULT_SERVICES = [
  {
    id: "lashes",
    title: "Lash Extensions",
    video: "/lashes.mp4",
    styles: [
      mkStyle(
        "lash-normal-classic",
        "Normal Classic Lash",
        "₦20,000",
        {
          duration: "2 hrs",
          maintenance: "Every 2–3 weeks",
          desc:
            "One extension per natural lash for a clean, defined look. Perfect for first-timers seeking a natural mascara effect without the daily application.",
          includes: [
            "Patch test",
            "Aftercare kit",
            "Lash comb",
          ],
        }
      ),
      mkStyle(
        "lash-normal-hybrid",
        "Normal Hybrid Lash",
        "₦30,000",
        {
          duration: "2.5 hrs",
          maintenance: "Every 2–3 weeks",
          desc:
            "A blend of classic and volume techniques delivering textured, wispy lashes with natural dimension and depth.",
          includes: [
            "Consultation",
            "Aftercare kit",
            "Lash comb",
          ],
        }
      ),
      mkStyle(
        "lash-wispy-hybrid",
        "Wispy Hybrid Lash",
        "₦35,000",
        {
          duration: "2.5 hrs",
          maintenance: "Every 2–3 weeks",
          desc:
            "Staggered spiky lashes alternating long and short for a feathery, editorial-level result.",
          includes: [
            "Consultation",
            "Aftercare kit",
            "Lash comb",
          ],
        }
      ),
      mkStyle(
        "lash-cat-eye-hybrid",
        "Cat Eye Hybrid Lash",
        "₦35,000",
        {
          duration: "2.5 hrs",
          maintenance: "Every 2–3 weeks",
          desc:
            "Extensions are longest at the outer corners to elongate and lift the eye into an elegant, feline shape.",
          includes: [
            "Consultation",
            "Aftercare kit",
            "Lash comb",
          ],
        }
      ),
    ],
  },
  {
    id: "mani-pedi",
    title: "Manicure & Pedicure",
    video: "/mandp.mp4",
    categories: [
      {
        id: "manicure",
        name: "MANICURE",
        styles: [
          mkStyle(
            "mp-manicure-classic",
            "Classic Manicure",
            "₦10,000",
            {
              duration: "45 min",
              maintenance: "Every 2–3 weeks",
              desc:
                "A classic hand manicure — shaping, cuticle care, and polish for a clean, well-kept finish.",
              includes: [
                "Cuticle care",
                "Hand massage",
                "Polish of choice",
              ],
            }
          ),
        ],
      },
      {
        id: "pedicure",
        name: "PEDICURE",
        styles: [
          mkStyle(
            "mp-pedicure-basic",
            "Pedicure — Basic",
            "₦15,000",
            {
              duration: "45 min",
              maintenance: "Every 3–4 weeks",
              desc:
                "Foot soak, nail shaping, cuticle care, and polish for a fresh, tidy finish.",
              includes: [
                "Foot soak",
                "Cuticle care",
                "Polish",
              ],
            }
          ),
          mkStyle(
            "mp-pedicure-classic",
            "Pedicure — Classic",
            "₦20,000",
            {
              duration: "1 hr",
              maintenance: "Every 3–4 weeks",
              desc:
                "Everything in Basic plus exfoliation and a relaxing foot massage.",
              includes: [
                "Foot soak",
                "Scrub",
                "Massage",
                "Polish",
              ],
            }
          ),
          mkStyle(
            "mp-pedicure-gel",
            "Pedicure — Gel",
            "₦22,000",
            {
              duration: "1.25 hrs",
              maintenance: "Every 3–4 weeks",
              desc:
                "The Classic pedicure finished with long-lasting, chip-free gel polish.",
              includes: [
                "Foot soak",
                "Scrub",
                "Massage",
                "Gel polish",
              ],
            }
          ),
          mkStyle(
            "mp-pedicure-jelly",
            "Pedicure — Jelly",
            "₦20,000",
            {
              duration: "1 hr",
              maintenance: "Every 3–4 weeks",
              desc:
                "A soothing jelly soak pedicure with exfoliation, massage, and polish.",
              includes: [
                "Jelly soak",
                "Scrub",
                "Massage",
                "Polish",
              ],
            }
          ),
        ],
      },
    ],
  },
  {
    id: "hair",
    title: "Hair Studio",
    video: "/servicehero.mp4",
    categories: [
      {
        id: "styling",
        name: "STYLING",
        styles: [
          mkStyle(
            "hair-installation",
            "Installation",
            "₦38,000",
            {
              desc:
                "Professional hair installation for a secure, polished finish.",
            }
          ),
          mkStyle(
            "hair-360-installation",
            "360 Installation",
            "₦73,000",
            {
              desc:
                "Full 360-degree hair installation with a seamless finish.",
            }
          ),
          mkStyle(
            "hair-ponytail-basic",
            "Ponytail (Basic)",
            "₦28,000",
            {
              desc:
                "A classic ponytail installation styled for a clean, elegant finish.",
            }
          ),
          mkStyle(
            "hair-frontal-ponytail",
            "Frontal Ponytail",
            "₦48,000",
            {
              desc:
                "Frontal ponytail installation with a sleek, seamless finish.",
            }
          ),
          mkStyle(
            "hair-half-half-frontal-ponytail",
            "Half and Half Frontal Ponytail",
            "₦53,000",
            {
              desc:
                "Half-and-half frontal ponytail styling with a polished finish.",
            }
          ),
          mkStyle(
            "hair-half-half-ponytail",
            "Half and Half Ponytail",
            "₦33,000",
            {
              desc:
                "Half-and-half ponytail styling designed for a neat, stylish look.",
            }
          ),
          mkStyle(
            "hair-basic-sewin",
            "Basic Sew-in",
            "₦28,000",
            {
              desc:
                "Classic sew-in installation for a secure and polished hairstyle.",
            }
          ),
          mkStyle(
            "hair-c-part-sewin",
            "C Part Sew-in",
            "₦33,000",
            {
              desc:
                "C-part sew-in installation with a defined and flattering part.",
            }
          ),
          mkStyle(
            "hair-versatile-sewin",
            "Versatile Sew-in",
            "₦38,000",
            {
              desc:
                "Versatile sew-in installation that allows for multiple styling options.",
            }
          ),
          mkStyle(
            "hair-styling-of-sewin",
            "Styling of Sew-in",
            "₦18,000",
            {
              desc:
                "Professional styling of an existing sew-in installation.",
            }
          ),
          mkStyle(
            "hair-installation-touchup",
            "Installation Touch Up & Styling",
            "₦23,000",
            {
              desc:
                "Touch-up and styling service to refresh an existing installation.",
            }
          ),
          mkStyle(
            "hair-natural-straightening",
            "Natural Hair Straightening",
            "₦8,000",
            {
              desc:
                "Professional straightening of natural hair for a smooth finish.",
            }
          ),
          mkStyle(
            "hair-wig-styling-curl",
            "Wig Styling (Curling)",
            "₦18,000",
            {
              desc:
                "Wig styling with curls for a polished, finished look.",
            }
          ),
          mkStyle(
            "hair-wig-styling-straight",
            "Wig Styling (Straight)",
            "₦15,000",
            {
              desc:
                "Wig styling with a sleek, straight finish.",
            }
          ),
          mkStyle(
            "hair-revamping",
            "Revamping",
            "₦20,000",
            {
              desc:
                "Professional hair revamping to refresh and restore the style.",
            }
          ),
        ],
      },
      {
        id: "coloring",
        name: "COLORING",
        styles: [
          mkStyle(
            "hair-bleaching",
            "Hair Bleaching",
            "₦10,000",
            {
              desc:
                "Professional hair bleaching service.",
            }
          ),
          mkStyle(
            "hair-dye",
            "Hair Dye",
            "₦25,000",
            {
              desc:
                "Hair colouring using the selected dye shade.",
            }
          ),
          mkStyle(
            "hair-black-colour",
            "Black Colour",
            "₦15,000",
            {
              desc:
                "Professional black hair colouring service.",
            }
          ),
          mkStyle(
            "hair-extra-colour",
            "Extra Colour",
            "₦15,000 per colour",
            {
              desc:
                "Additional colour applied at the listed price per colour.",
            }
          ),
        ],
      },
      {
        id: "relaxing",
        name: "RELAXING",
        styles: [
          mkStyle(
            "hair-without-relaxer",
            "Without Relaxer",
            "₦4,500",
            {
              desc:
                "Relaxing service without the salon's relaxer product.",
            }
          ),
          mkStyle(
            "hair-with-our-relaxer-1",
            "With Our Relaxer (1)",
            "₦7,000",
            {
              desc:
                "Relaxing service using the salon's relaxer product.",
            }
          ),
          mkStyle(
            "hair-with-our-relaxer-2",
            "With Our Relaxer (2)",
            "₦8,500",
            {
              desc:
                "Relaxing service using the salon's relaxer product, second listed option.",
            }
          ),
          mkStyle(
            "hair-texturizing-without-product",
            "Texturizing Without Our Product",
            "₦5,000",
            {
              desc:
                "Texturizing service without the salon's product.",
            }
          ),
          mkStyle(
            "hair-texturizing-with-product",
            "Texturizing With Our Product",
            "from ₦12,000",
            {
              desc:
                "Texturizing service using the salon's product.",
            }
          ),
        ],
      },
      {
        id: "loosening",
        name: "LOOSENING",
        styles: [
          mkStyle(
            "hair-loosening",
            "Loosening",
            "₦2,000",
            {
              desc:
                "Hair loosening service.",
            }
          ),
          mkStyle(
            "hair-wash-dry",
            "Wash and Dry",
            "₦5,000",
            {
              desc:
                "Hair wash and dry service.",
            }
          ),
          mkStyle(
            "hair-steaming",
            "Steaming",
            "₦15,000",
            {
              desc:
                "Professional hair steaming treatment.",
            }
          ),
          mkStyle(
            "hair-trimming",
            "Hair Trimming",
            "₦4,000",
            {
              desc:
                "Hair trimming service.",
            }
          ),
          mkStyle(
            "hair-wash-didi",
            "Wash & Didi",
            "₦12,000",
            {
              desc:
                "Wash and didi hair service.",
            }
          ),
          mkStyle(
            "hair-didi-only",
            "Didi Only",
            "₦8,000",
            {
              desc:
                "Didi styling service.",
            }
          ),
        ],
      },
      {
        id: "braiding",
        name: "BRAIDING",
        styles: [
          mkStyle(
            "hair-cornrow-10",
            "Cornrow (10 Cornrows)",
            "₦5,000",
            {
              desc:
                "Cornrow styling with up to 10 cornrows.",
            }
          ),
          mkStyle(
            "hair-cornrow-above-10",
            "Cornrow (Above 10 Cornrows)",
            "₦6,000 - ₦8,000",
            {
              desc:
                "Cornrow styling with more than 10 cornrows.",
            }
          ),
          mkStyle(
            "hair-wash-cornrows-10",
            "Wash & Cornrows (10 Cornrows)",
            "₦10,000",
            {
              desc:
                "Wash and cornrow service for 10 cornrows.",
            }
          ),
          mkStyle(
            "hair-wash-cornrows-above-10",
            "Wash & Cornrows (Above 10 Cornrows)",
            "₦11,000 - ₦13,000",
            {
              desc:
                "Wash and cornrow service for more than 10 cornrows.",
            }
          ),
          mkStyle(
            "hair-natural-wash-blowdry",
            "Natural Wash & Blow Dry (10 Cornrows)",
            "₦18,000",
            {
              desc:
                "Natural hair wash and blow-dry service for 10 cornrows.",
            }
          ),
        ],
      },
    ],
  },
  {
    id: "nails",
    title: "Nail Lounge",
    video: "/nails.mp4",
    styles: [
      mkStyle(
        "nails-acrylic-short-design",
        "Acrylic Short (with design on every finger)",
        "₦23,000",
        {
          duration: "1.5 hrs",
          maintenance: "Every 2–3 weeks",
          desc:
            "Short acrylic extensions with a hand-painted design on every finger.",
          includes: [
            "Shaping & filing",
            "Design of choice",
            "Top coat",
          ],
        }
      ),
      mkStyle(
        "nails-gel-stickon-design",
        "Gel Stick-on (with design)",
        "₦18,000",
        {
          duration: "1.25 hrs",
          maintenance: "Every 1–2 weeks",
          desc:
            "Gel stick-on nails with a hand-painted or custom design finish.",
          includes: [
            "Sizing & filing",
            "Design of choice",
            "Top coat",
          ],
        }
      ),
      mkStyle(
        "nails-gel-polish-toes",
        "Gel Polish (Toes)",
        "₦7,000",
        {
          duration: "40 min",
          maintenance: "Every 3–4 weeks",
          desc:
            "Long-lasting gel polish applied to natural toenails.",
          includes: [
            "Cuticle care",
            "Gel polish",
            "Top coat",
          ],
        }
      ),
      mkStyle(
        "nails-plain-acrylic-short",
        "Plain Acrylic Short",
        "₦18,000",
        {
          duration: "1 hr",
          maintenance: "Every 2–3 weeks",
          desc:
            "A clean, plain short acrylic set in your choice of polish colour.",
          includes: [
            "Shaping & filing",
            "Polish of choice",
          ],
        }
      ),
      mkStyle(
        "nails-acrylic-toe-plain",
        "Acrylic Toe (Plain)",
        "₦12,000",
        {
          duration: "45 min",
          maintenance: "Every 3–4 weeks",
          desc:
            "Plain acrylic overlay for the toes finished with polish.",
          includes: [
            "Shaping & filing",
            "Polish of choice",
          ],
        }
      ),
      mkStyle(
        "nails-acrylic-plain-medium",
        "Acrylic Plain (Medium)",
        "₦21,000",
        {
          duration: "1.5 hrs",
          maintenance: "Every 2–3 weeks",
          desc:
            "Medium-length plain acrylic extensions finished with polish.",
          includes: [
            "Shaping & filing",
            "Polish of choice",
          ],
        }
      ),
      mkStyle(
        "nails-gel-polish-medium-french",
        "Gel Polish Medium (with French Tip)",
        "₦21,000",
        {
          duration: "1.25 hrs",
          maintenance: "Every 2–3 weeks",
          desc:
            "Medium-length gel polish set finished with a classic French tip.",
          includes: [
            "Shaping & filing",
            "Gel polish",
            "French tip",
          ],
        }
      ),
      mkStyle(
        "nails-gel-polish-natural",
        "Gel Polish (Natural Fingers)",
        "₦8,000",
        {
          duration: "30 min",
          maintenance: "Every 3–4 weeks",
          desc:
            "Long-lasting gel polish applied directly to natural nails.",
          includes: [
            "Cuticle care",
            "Gel polish",
            "Top coat",
          ],
        }
      ),
    ],
  },
];

function getServices() {
  if (typeof window === "undefined") {
    return DEFAULT_SERVICES;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return DEFAULT_SERVICES;
    }

    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed) && parsed.length) {
      return parsed;
    }

    return DEFAULT_SERVICES;
  } catch {
    return DEFAULT_SERVICES;
  }
}

function saveServices(services) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(services)
    );
  } catch {}
}

function updateStyle(
  services,
  catalogId,
  subId,
  styleId,
  changes
) {
  const next = services.map((cat) => {
    if (cat.id !== catalogId) {
      return cat;
    }

    if (subId == null) {
      return {
        ...cat,
        styles: (cat.styles || []).map((s) =>
          s.id === styleId
            ? { ...s, ...changes }
            : s
        ),
      };
    }

    return {
      ...cat,
      categories: (cat.categories || []).map((sub) =>
        sub.id !== subId
          ? sub
          : {
              ...sub,
              styles: (sub.styles || []).map((s) =>
                s.id === styleId
                  ? { ...s, ...changes }
                  : s
              ),
            }
      ),
    };
  });

  saveServices(next);
  return next;
}

function addStyle(
  services,
  catalogId,
  subId,
  newStyle
) {
  const next = services.map((cat) => {
    if (cat.id !== catalogId) {
      return cat;
    }

    if (subId == null) {
      return {
        ...cat,
        styles: [
          ...(cat.styles || []),
          newStyle,
        ],
      };
    }

    return {
      ...cat,
      categories: (cat.categories || []).map(
        (sub) =>
          sub.id === subId
            ? {
                ...sub,
                styles: [
                  ...(sub.styles || []),
                  newStyle,
                ],
              }
            : sub
      ),
    };
  });

  saveServices(next);
  return next;
}

function deleteStyle(
  services,
  catalogId,
  subId,
  styleId
) {
  const next = services.map((cat) => {
    if (cat.id !== catalogId) {
      return cat;
    }

    if (subId == null) {
      return {
        ...cat,
        styles: (cat.styles || []).filter(
          (s) => s.id !== styleId
        ),
      };
    }

    return {
      ...cat,
      categories: (cat.categories || []).map(
        (sub) =>
          sub.id === subId
            ? {
                ...sub,
                styles: (sub.styles || []).filter(
                  (s) => s.id !== styleId
                ),
              }
            : sub
      ),
    };
  });

  saveServices(next);
  return next;
}

function addSubCategory(
  services,
  catalogId,
  newSubCategory
) {
  const next = services.map((cat) =>
    cat.id === catalogId
      ? {
          ...cat,
          categories: [
            ...(cat.categories || []),
            newSubCategory,
          ],
        }
      : cat
  );

  saveServices(next);
  return next;
}

function deleteSubCategory(
  services,
  catalogId,
  subId
) {
  const next = services.map((cat) =>
    cat.id === catalogId
      ? {
          ...cat,
          categories: (
            cat.categories || []
          ).filter(
            (s) => s.id !== subId
          ),
        }
      : cat
  );

  saveServices(next);
  return next;
}

function addCatalog(
  services,
  newCatalog
) {
  const next = [
    ...services,
    newCatalog,
  ];

  saveServices(next);
  return next;
}

function deleteCatalog(
  services,
  catalogId
) {
  const next = services.filter(
    (c) => c.id !== catalogId
  );

  saveServices(next);
  return next;
}

function StyleModal({
  item,
  category,
  onClose,
  onBook,
}) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        background: "rgba(5,10,28,0.9)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        animation: "fadeIn 0.25s ease",
        boxSizing: "border-box",
      }}
    >
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes slideUp {
            from {
              transform: translateY(28px) scale(0.96);
              opacity: 0;
            }
            to {
              transform: translateY(0) scale(1);
              opacity: 1;
            }
          }

          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }

          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');
        `}
      </style>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 500,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#0D1B3E",
          border:
            "1px solid rgba(255,255,255,0.1)",
          borderRadius: 28,
          animation:
            "slideUp 0.35s cubic-bezier(0.16,1,0.3,1)",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            height: 220,
            backgroundColor: "#0a1030",
            borderRadius: "28px 28px 0 0",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {item.image && !imgError ? (
            <>
              {!imgLoaded && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#0a1030",
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      border:
                        "2px solid rgba(196,23,90,0.3)",
                      borderTopColor: "#C4175A",
                      borderRadius: "50%",
                      animation:
                        "spin 0.8s linear infinite",
                    }}
                  />
                </div>
              )}

              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: imgLoaded
                    ? "block"
                    : "none",
                }}
                onLoad={() =>
                  setImgLoaded(true)
                }
                onError={() => {
                  setImgError(true);
                  setImgLoaded(false);
                }}
              />
            </>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.05,
                  backgroundImage:
                    "radial-gradient(circle at 30% 50%, #C4175A 0%, transparent 60%), radial-gradient(circle at 70% 50%, #C4A35A 0%, transparent 60%)",
                }}
              />

              <span
                style={{
                  fontSize: 48,
                  opacity: 0.2,
                  userSelect: "none",
                }}
              >
                💅
              </span>

              <span
                style={{
                  fontSize: 12,
                  color:
                    "rgba(255,255,255,0.3)",
                }}
              >
                {item.name}
              </span>
            </div>
          )}
        </div>

        <div
          style={{
            padding: "28px 28px 32px",
          }}
        >
          <p
            style={{
              fontSize: 10,
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color:
                "rgba(255,255,255,0.3)",
              marginBottom: 8,
              fontFamily: "sans-serif",
            }}
          >
            {category}
          </p>

          <h3
            style={{
              fontFamily:
                "'Playfair Display', serif",
              fontSize: 28,
              fontWeight: 400,
              color: "#fff",
              marginBottom: 8,
              lineHeight: 1.2,
            }}
          >
            {item.name}
          </h3>

          <p
            style={{
              fontSize: 24,
              fontWeight: 600,
              color: "#C4A35A",
              marginBottom: 18,
              fontFamily: "sans-serif",
            }}
          >
            {item.price}
          </p>

          <p
            style={{
              fontSize: 13.5,
              color:
                "rgba(255,255,255,0.55)",
              lineHeight: 1.85,
              marginBottom: 22,
              fontFamily: "sans-serif",
            }}
          >
            {item.desc}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(2, minmax(0, 1fr))",
              gap: 10,
              marginBottom: 22,
            }}
          >
            {[
              {
                label: "Duration",
                value: item.duration,
              },
              {
                label: "Maintenance",
                value: item.maintenance,
              },
            ].map((d) => (
              <div
                key={d.label}
                style={{
                  background:
                    "rgba(255,255,255,0.04)",
                  border:
                    "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14,
                  padding: "12px 16px",
                  minWidth: 0,
                  boxSizing: "border-box",
                }}
              >
                <p
                  style={{
                    fontSize: 10,
                    letterSpacing: "1.2px",
                    textTransform:
                      "uppercase",
                    color:
                      "rgba(255,255,255,0.28)",
                    marginBottom: 5,
                    fontFamily: "sans-serif",
                  }}
                >
                  {d.label}
                </p>

                <p
                  style={{
                    fontSize: 13.5,
                    color:
                      "rgba(255,255,255,0.8)",
                    fontFamily: "sans-serif",
                  }}
                >
                  {d.value}
                </p>
              </div>
            ))}
          </div>

          {item.includes?.length > 0 && (
            <div
              style={{
                marginBottom: 28,
              }}
            >
              <p
                style={{
                  fontSize: 10,
                  letterSpacing: "1.8px",
                  textTransform:
                    "uppercase",
                  color:
                    "rgba(255,255,255,0.28)",
                  marginBottom: 12,
                  fontFamily: "sans-serif",
                }}
              >
                What's Included
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                {item.includes.map(
                  (inc) => (
                    <span
                      key={inc}
                      style={{
                        fontSize: 12,
                        color:
                          "rgba(255,255,255,0.65)",
                        background:
                          "rgba(255,255,255,0.05)",
                        border:
                          "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 100,
                        padding: "5px 14px",
                        fontFamily:
                          "sans-serif",
                      }}
                    >
                      {inc}
                    </span>
                  )
                )}
              </div>
            </div>
          )}

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => onBook(item, category)}
              style={{
                flex: "1 1 180px",
                background: "#C4175A",
                color: "#fff",
                border: "none",
                borderRadius: 100,
                padding: "14px 20px",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "1.5px",
                textTransform:
                  "uppercase",
                cursor: "pointer",
                fontFamily: "sans-serif",
                transition:
                  "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background =
                  "#d91e68")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  "#C4175A")
              }
            >
              Book Appointment
            </button>

            <button
              onClick={onClose}
              style={{
                background:
                  "rgba(255,255,255,0.06)",
                border:
                  "1px solid rgba(255,255,255,0.1)",
                color: "white",
                borderRadius: 100,
                padding: "14px 20px",
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "sans-serif",
                transition:
                  "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "rgba(255,255,255,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  "rgba(255,255,255,0.06)";
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingPopup({
  onClose,
  onGetStarted,
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-5">
      <div
        className="absolute inset-0 bg-[#0A1128]/60 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-[#FAF9F7] rounded-[28px] p-8 sm:p-10 text-center shadow-[0_30px_100px_rgba(10,17,40,0.3)] animate-[popupIn_0.45s_ease-out]">
        <button
          onClick={onClose}
          aria-label="Close booking popup"
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-[#0A1128]/50 hover:text-[#0A1128] hover:bg-[#0A1128]/5 transition-all text-2xl"
        >
          ×
        </button>

        <div className="mx-auto mb-6 w-12 h-[2px] bg-[#C4175A]" />

        <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1128] tracking-tight">
          Almost there.
        </h3>

        <p className="mt-4 text-[15px] leading-7 text-[#0A1128]/60 max-w-sm mx-auto">
          Sign in to your existing account to book your appointment
          and continue your beauty experience with us.
        </p>

        <button
          onClick={onGetStarted}
          className="mt-8 inline-flex items-center gap-3 text-[#C4175A] font-bold text-[15px] group"
        >
          <span>Get Started</span>

          <ArrowRight
            size={22}
            strokeWidth={3}
            className="transition-transform duration-300 group-hover:translate-x-1.5"
          />
        </button>

        <style>
          {`
            @keyframes popupIn {
              from {
                opacity: 0;
                transform: translateY(20px) scale(0.96);
              }
              to {
                opacity: 1;
                transform: translateY(0) scale(1);
              }
            }
          `}
        </style>
      </div>
    </div>
  );
}

export default function Services() {
  const navigate = useNavigate();

  const video = "/servicehero.mp4";

  const [services, setServices] =
    useState(DEFAULT_SERVICES);

  const [openDropdown, setOpenDropdown] =
    useState(null);

  const [openSubCategory, setOpenSubCategory] =
    useState(null);

  const [modal, setModal] =
    useState(null);

  const [showBookingPopup, setShowBookingPopup] =
    useState(false);

  useEffect(() => {
    setServices(getServices());
  }, []);

  const toggleDropdown = (i) => {
    setOpenDropdown(
      openDropdown === i ? null : i
    );

    setOpenSubCategory(null);
  };

  const toggleSubCategory = (categoryKey) => {
    setOpenSubCategory(
      openSubCategory === categoryKey
        ? null
        : categoryKey
    );
  };

  const handleBook = (item, category) => {
    try {
      localStorage.setItem(
        "selectedService",
        JSON.stringify({
          service: category,
          style: item.name,
          price: item.price,
        })
      );
    } catch {}

    setModal(null);
    setShowBookingPopup(true);
  };

  const handleGetStarted = () => {
    setShowBookingPopup(false);
    navigate("/login");
  };

  return (
    <Layout>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;1,300;1,400&display=swap');

          * {
            box-sizing: border-box;
          }

          html,
          body {
            width: 100%;
            max-width: 100%;
            overflow-x: hidden;
          }

          @keyframes scrollFloat {
            0%, 100% {
              transform: translateY(0);
            }

            50% {
              transform: translateY(7px);
            }
          }
        `}
      </style>

      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-black w-full">
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1535]/70 via-[#0A1535]/60 to-black" />

        <div className="relative z-10 text-center px-6 w-full max-w-4xl mx-auto">
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black text-white leading-tight">
            Our{" "}
            <span className="text-[#C4175A] italic font-light">
              Luxury
            </span>{" "}
            Services
          </h1>

          <p className="mt-5 text-white/60 max-w-xl mx-auto text-sm">
            A complete beauty experience crafted with precision,
            elegance, and modern luxury aesthetics.
          </p>
        </div>

        <button
          onClick={() => {
            window.scrollTo({
              top: window.innerHeight * 0.85,
              behavior: "smooth",
            });
          }}
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 group flex flex-col items-center gap-2 z-20"
        >
          <span className="text-[9px] uppercase tracking-[0.35em] text-white/45 group-hover:text-[#C4175A] transition-colors duration-500">
            view
          </span>

          <span className="relative flex items-center justify-center w-11 h-11 bg-[#C4175A]/5 backdrop-blur-sm shadow-[0_0_25px_rgba(196,23,90,0.15)] group-hover:bg-[#C4175A]/10 group-hover:shadow-[0_0_35px_rgba(196,23,90,0.35)] transition-all duration-500 animate-[scrollFloat_2s_ease-in-out_infinite]">
            <span className="absolute inset-0 rounded-full bg-[#C4175A]/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative text-[#C4175A] group-hover:text-white transition-colors duration-300"
            >
              <path
                d="M12 5V19M12 19L6 13M12 19L18 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </section>

      <section className="bg-[#0A1535] text-white pt-20 pb-32 w-full overflow-hidden">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 box-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-full">
            {services.map((service, i) => {
              const dropdownMaxHeight =
                service.categories
                  ? openDropdown === i
                    ? 2000
                    : 0
                  : openDropdown === i
                  ? 700
                  : 0;

              return (
                <div
                  key={service.id}
                  className="w-full min-w-0 max-w-full"
                >
                  <div
                    className="relative rounded-3xl overflow-hidden w-full max-w-full min-w-0"
                    style={{
                      height:
                        "clamp(380px, 58vw, 440px)",
                      width: "100%",
                      maxWidth: "100%",
                      minWidth: 0,
                      boxSizing: "border-box",
                    }}
                  >
                    <video
                      src={service.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                        opacity: 0.45,
                        transform: "scale(1.08)",
                      }}
                    />

                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to bottom, rgba(8,17,46,0.05) 0%, rgba(8,17,46,0.3) 45%, rgba(8,17,46,0.92) 100%)",
                      }}
                    />

                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        width: "100%",
                        padding:
                          "clamp(20px, 4vw, 28px) clamp(18px, 4vw, 28px) clamp(22px, 4vw, 30px)",
                        boxSizing: "border-box",
                      }}
                    >
                      <h2
                        style={{
                          fontFamily:
                            "'Playfair Display', serif",
                          fontSize:
                            "clamp(1.55rem, 4vw, 2.3rem)",
                          fontWeight: 400,
                          color: "#ffffff",
                          letterSpacing: "0.2px",
                          lineHeight: 1.15,
                          marginBottom: 16,
                          textShadow:
                            "0 2px 20px rgba(0,0,0,0.8)",
                          maxWidth: "100%",
                          overflowWrap: "break-word",
                          wordBreak: "break-word",
                        }}
                      >
                        {service.title}
                      </h2>

                      <button
                        onClick={() =>
                          toggleDropdown(i)
                        }
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 8,
                          background:
                            "rgba(255,255,255,0.1)",
                          border:
                            "1px solid rgba(255,255,255,0.28)",
                          color: "#ffffff",
                          fontSize:
                            "clamp(9px, 1.8vw, 11px)",
                          letterSpacing:
                            "clamp(1.2px, 0.3vw, 2px)",
                          textTransform: "uppercase",
                          padding:
                            "11px clamp(16px, 4vw, 22px)",
                          borderRadius: 100,
                          cursor: "pointer",
                          backdropFilter: "blur(5px)",
                          WebkitBackdropFilter:
                            "blur(5px)",
                          transition: "all 0.25s",
                          fontFamily: "sans-serif",
                          maxWidth: "100%",
                          whiteSpace: "nowrap",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background =
                            "rgba(255,255,255,0.2)";

                          e.currentTarget.style.borderColor =
                            "rgba(255,255,255,0.55)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background =
                            "rgba(255,255,255,0.1)";

                          e.currentTarget.style.borderColor =
                            "rgba(255,255,255,0.28)";
                        }}
                      >
                        See All Styles

                        <span
                          style={{
                            display: "inline-block",
                            fontSize: 9,
                            transition:
                              "transform 0.3s",
                            transform:
                              openDropdown === i
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                          }}
                        >
                          ▼
                        </span>
                      </button>
                    </div>
                  </div>

                  <div
                    style={{
                      overflow: "hidden",
                      maxHeight: dropdownMaxHeight,
                      transition:
                        "max-height 0.5s cubic-bezier(0.16,1,0.3,1)",
                      width: "100%",
                      maxWidth: "100%",
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        background:
                          "rgba(255,255,255,0.03)",
                        border:
                          "1px solid rgba(255,255,255,0.08)",
                        borderTop: "none",
                        borderRadius:
                          "0 0 20px 20px",
                        padding:
                          "18px 20px 24px",
                        width: "100%",
                        boxSizing: "border-box",
                      }}
                    >
                      <p
                        style={{
                          fontSize: 10,
                          letterSpacing: "2px",
                          textTransform:
                            "uppercase",
                          color:
                            "rgba(255,255,255,0.25)",
                          marginBottom: 14,
                          fontFamily: "sans-serif",
                        }}
                      >
                        {service.categories
                          ? "Select a category to view its styles"
                          : "Select a style to view details & pricing"}
                      </p>

                      {service.categories ? (
                        service.categories.map(
                          (cat, catIdx) => {
                            const categoryKey = `${i}-${catIdx}`;

                            const isCatOpen =
                              openSubCategory ===
                              categoryKey;

                            return (
                              <div
                                key={cat.id}
                                style={{
                                  marginBottom:
                                    catIdx <
                                    service.categories
                                      .length -
                                      1
                                      ? 10
                                      : 0,
                                  border:
                                    "1px solid rgba(255,255,255,0.08)",
                                  borderRadius: 14,
                                  overflow:
                                    "hidden",
                                  width: "100%",
                                  boxSizing:
                                    "border-box",
                                }}
                              >
                                <button
                                  onClick={() =>
                                    toggleSubCategory(
                                      categoryKey
                                    )
                                  }
                                  style={{
                                    width: "100%",
                                    display: "flex",
                                    alignItems:
                                      "center",
                                    justifyContent:
                                      "space-between",
                                    background:
                                      isCatOpen
                                        ? "rgba(196,163,90,0.1)"
                                        : "rgba(255,255,255,0.03)",
                                    border: "none",
                                    padding:
                                      "13px 16px",
                                    cursor: "pointer",
                                    transition:
                                      "background 0.2s",
                                    boxSizing:
                                      "border-box",
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: 11,
                                      letterSpacing:
                                        "1.5px",
                                      textTransform:
                                        "uppercase",
                                      color:
                                        "#C4A35A",
                                      fontFamily:
                                        "sans-serif",
                                      fontWeight: 500,
                                    }}
                                  >
                                    {cat.name}
                                  </span>

                                  <span
                                    style={{
                                      display:
                                        "inline-block",
                                      fontSize: 9,
                                      color:
                                        "#C4A35A",
                                      transition:
                                        "transform 0.3s",
                                      transform:
                                        isCatOpen
                                          ? "rotate(180deg)"
                                          : "rotate(0deg)",
                                    }}
                                  >
                                    ▼
                                  </span>
                                </button>

                                <div
                                  style={{
                                    overflow:
                                      "hidden",
                                    maxHeight:
                                      isCatOpen
                                        ? 1200
                                        : 0,
                                    transition:
                                      "max-height 0.4s cubic-bezier(0.16,1,0.3,1)",
                                  }}
                                >
                                  <div
                                    style={{
                                      display:
                                        "grid",
                                      gridTemplateColumns:
                                        "repeat(2, minmax(0, 1fr))",
                                      gap: 8,
                                      padding:
                                        "12px 14px 14px",
                                      width:
                                        "100%",
                                      minWidth: 0,
                                      boxSizing:
                                        "border-box",
                                    }}
                                  >
                                    {(
                                      cat.styles ||
                                      []
                                    ).map(
                                      (style) => (
                                        <button
                                          key={
                                            style.id
                                          }
                                          onClick={() => {
                                            setModal({
                                              item: style,
                                              category: `${service.title} · ${cat.name}`,
                                            });

                                            setOpenDropdown(
                                              null
                                            );

                                            setOpenSubCategory(
                                              null
                                            );
                                          }}
                                          style={{
                                            width:
                                              "100%",
                                            minWidth:
                                              0,
                                            background:
                                              "rgba(255,255,255,0.04)",
                                            border:
                                              "1px solid rgba(255,255,255,0.08)",
                                            color:
                                              "rgba(255,255,255,0.75)",
                                            fontSize:
                                              12.5,
                                            padding:
                                              "10px 14px",
                                            borderRadius:
                                              12,
                                            cursor:
                                              "pointer",
                                            textAlign:
                                              "left",
                                            transition:
                                              "all 0.18s ease",
                                            fontFamily:
                                              "sans-serif",
                                            display:
                                              "flex",
                                            justifyContent:
                                              "space-between",
                                            alignItems:
                                              "center",
                                            gap: 8,
                                            boxSizing:
                                              "border-box",
                                          }}
                                          onMouseEnter={(
                                            e
                                          ) => {
                                            e.currentTarget.style.background =
                                              "rgba(196,23,90,0.12)";

                                            e.currentTarget.style.borderColor =
                                              "rgba(196,23,90,0.35)";

                                            e.currentTarget.style.color =
                                              "#fff";

                                            e.currentTarget.style.transform =
                                              "translateX(5px)";
                                          }}
                                          onMouseLeave={(
                                            e
                                          ) => {
                                            e.currentTarget.style.background =
                                              "rgba(255,255,255,0.04)";

                                            e.currentTarget.style.borderColor =
                                              "rgba(255,255,255,0.08)";

                                            e.currentTarget.style.color =
                                              "rgba(255,255,255,0.75)";

                                            e.currentTarget.style.transform =
                                              "translateX(0)";
                                          }}
                                        >
                                          <span
                                            style={{
                                              minWidth:
                                                0,
                                              overflowWrap:
                                                "break-word",
                                            }}
                                          >
                                            {
                                              style.name
                                            }
                                          </span>

                                          <span
                                            style={{
                                              fontSize: 11,
                                              color:
                                                "#C4A35A",
                                              flexShrink:
                                                0,
                                              fontWeight:
                                                500,
                                            }}
                                          >
                                            {
                                              style.price
                                            }
                                          </span>
                                        </button>
                                      )
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          }
                        )
                      ) : (
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns:
                              "repeat(2, minmax(0, 1fr))",
                            gap: 8,
                            width: "100%",
                            minWidth: 0,
                            boxSizing:
                              "border-box",
                          }}
                        >
                          {(
                            service.styles || []
                          ).map((style) => (
                            <button
                              key={style.id}
                              onClick={() => {
                                setModal({
                                  item: style,
                                  category:
                                    service.title,
                                });

                                setOpenDropdown(
                                  null
                                );

                                setOpenSubCategory(
                                  null
                                );
                              }}
                              style={{
                                width: "100%",
                                minWidth: 0,
                                background:
                                  "rgba(255,255,255,0.04)",
                                border:
                                  "1px solid rgba(255,255,255,0.08)",
                                color:
                                  "rgba(255,255,255,0.75)",
                                fontSize: 12.5,
                                padding:
                                  "10px 14px",
                                borderRadius: 12,
                                cursor: "pointer",
                                textAlign: "left",
                                transition:
                                  "all 0.18s ease",
                                fontFamily:
                                  "sans-serif",
                                display: "flex",
                                justifyContent:
                                  "space-between",
                                alignItems:
                                  "center",
                                gap: 8,
                                boxSizing:
                                  "border-box",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background =
                                  "rgba(196,23,90,0.12)";

                                e.currentTarget.style.borderColor =
                                  "rgba(196,23,90,0.35)";

                                e.currentTarget.style.color =
                                  "#fff";

                                e.currentTarget.style.transform =
                                  "translateX(5px)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background =
                                  "rgba(255,255,255,0.04)";

                                e.currentTarget.style.borderColor =
                                  "rgba(255,255,255,0.08)";

                                e.currentTarget.style.color =
                                  "rgba(255,255,255,0.75)";

                                e.currentTarget.style.transform =
                                  "translateX(0)";
                              }}
                            >
                              <span
                                style={{
                                  minWidth: 0,
                                  overflowWrap:
                                    "break-word",
                                }}
                              >
                                {style.name}
                              </span>

                              <span
                                style={{
                                  fontSize: 11,
                                  color:
                                    "#C4A35A",
                                  flexShrink: 0,
                                  fontWeight: 500,
                                }}
                              >
                                {style.price}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {modal && (
        <StyleModal
          item={modal.item}
          category={modal.category}
          onClose={() => setModal(null)}
          onBook={handleBook}
        />
      )}

      {showBookingPopup && (
        <BookingPopup
          onClose={() =>
            setShowBookingPopup(false)
          }
          onGetStarted={handleGetStarted}
        />
      )}
    </Layout>
  );
}

export {
  getServices,
  saveServices,
  addStyle,
  updateStyle,
  deleteStyle,
  addSubCategory,
  deleteSubCategory,
  addCatalog,
  deleteCatalog,
  DEFAULT_SERVICES,
};