const revealItems = document.querySelectorAll(".reveal");
const moodTabs = document.querySelectorAll(".mood-tab");
const moodKicker = document.getElementById("mood-kicker");
const moodTitle = document.getElementById("mood-title");
const moodCopy = document.getElementById("mood-copy");
const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const catalogGrid = document.getElementById("catalog-grid");
const accessoryGrid = document.getElementById("accessory-grid");
const moodBenefit = document.getElementById("mood-benefit");
const moodCta = document.getElementById("mood-cta");
const swatches = document.querySelectorAll(".swatch");
const productVisual = document.getElementById("product-visual");
const colorLabel = document.getElementById("color-label");

const moodContent = {
  evening: {
    kicker: "Evening mood",
    title: "A refined look for dressier plans.",
    copy: "The catalog shifts into a polished edit with richer tones, elevated layers, and finishing accessories.",
    product: { name: "Handwoven Noor Shawl", price: "$128" },
    wear: [
      {
        name: "Handwoven Noor Shawl",
        description: "Drape it over a tonal slip dress or tailored black set for a softer, elevated finish.",
        price: "$128"
      },
      {
        name: "Satin Column Dress",
        description: "A clean evening base layer that lets the weave texture stay central.",
        price: "$94"
      },
      {
        name: "Structured Heel Sandals",
        description: "Adds shape and polish without competing with the shawl.",
        price: "$72"
      }
    ],
    accessories: [
      {
        name: "Silk Belt Accent",
        description: "Defines the silhouette and turns the shawl into a styled statement.",
        price: "$34"
      },
      {
        name: "Mini Clasp Bag",
        description: "A compact finishing piece for dinner, events, or wedding edits.",
        price: "$58"
      }
    ],
    benefit: "Gives the shopper a complete evening look from the catalog instead of making them style the hero piece alone.",
    cta: "Shop the evening edit"
  },
  work: {
    kicker: "Work mood",
    title: "A calm, practical outfit for everyday wear.",
    copy: "The page becomes more functional, recommending easy layers and accessories that feel office-ready.",
    product: { name: "Handwoven Noor Shawl", price: "$128" },
    wear: [
      {
        name: "Handwoven Noor Shawl",
        description: "Use it as a soft top layer over neutrals for a polished workday finish.",
        price: "$128"
      },
      {
        name: "Cotton Poplin Shirt",
        description: "Creates a sharp, easy base that balances the handcrafted texture.",
        price: "$46"
      },
      {
        name: "Wide-Leg Tailored Trousers",
        description: "Keeps the look structured and comfortable through the day.",
        price: "$68"
      }
    ],
    accessories: [
      {
        name: "Neutral Tote",
        description: "A practical carry-all that fits the understated office direction.",
        price: "$64"
      },
      {
        name: "Minimal Leather Loafers",
        description: "Grounds the outfit with clean lines and repeat-wear appeal.",
        price: "$76"
      }
    ],
    benefit: "Shows how the product fits a real weekday outfit, making the purchase feel useful instead of occasional.",
    cta: "Shop the work edit"
  },
  gift: {
    kicker: "Gift mood",
    title: "A thoughtful set that feels easy to give.",
    copy: "The catalog turns into a gift-ready edit with softer pairings and add-ons that feel complete.",
    product: { name: "Handwoven Noor Shawl", price: "$128" },
    wear: [
      {
        name: "Handwoven Noor Shawl",
        description: "A premium hero gift that feels personal without needing size complexity.",
        price: "$128"
      },
      {
        name: "Relaxed Lounge Set",
        description: "A soft companion piece that makes the gift feel generous and usable.",
        price: "$82"
      },
      {
        name: "Everyday Ballet Flats",
        description: "Adds a light, wearable touch to the full gift look.",
        price: "$54"
      }
    ],
    accessories: [
      {
        name: "Gift Wrap Sleeve",
        description: "Premium presentation with no extra effort from the shopper.",
        price: "$18"
      },
      {
        name: "Keepsake Note Card",
        description: "Makes the experience more personal at checkout.",
        price: "$8"
      }
    ],
    benefit: "Transforms the page into a ready-made gift suggestion, which lowers friction and speeds up decisions.",
    cta: "Shop the gift edit"
  },
  travel: {
    kicker: "Travel mood",
    title: "A versatile look for light packing and movement.",
    copy: "The catalog becomes lighter and more flexible, recommending pieces that layer easily across different settings.",
    product: { name: "Handwoven Noor Shawl", price: "$128" },
    wear: [
      {
        name: "Handwoven Noor Shawl",
        description: "Works as a travel layer for flights, cool evenings, and compact packing.",
        price: "$128"
      },
      {
        name: "Soft Rib Tank Dress",
        description: "An easy base piece that moves from airport to dinner without effort.",
        price: "$62"
      },
      {
        name: "Lightweight White Sneakers",
        description: "Keeps the outfit comfortable and practical for long days out.",
        price: "$70"
      }
    ],
    accessories: [
      {
        name: "Compact Care Pouch",
        description: "Keeps the weave protected while traveling.",
        price: "$22"
      },
      {
        name: "Crossbody Travel Bag",
        description: "Supports a hands-free, easy-to-style travel mood.",
        price: "$61"
      }
    ],
    benefit: "Connects the featured product to real movement and packing needs, which makes the styling advice feel immediately useful.",
    cta: "Shop the travel edit"
  }
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function renderCatalogItems(container, items) {
  container.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "catalog-card";
    card.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <p>${item.description}</p>
      </div>
      <span>${item.price}</span>
    `;
    container.appendChild(card);
  });
}

function setMood(key) {
  const content = moodContent[key];

  if (!content) {
    return;
  }

  moodTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.mood === key);
  });

  moodKicker.textContent = content.kicker;
  moodTitle.textContent = content.title;
  moodCopy.textContent = content.copy;
  productName.textContent = content.product.name;
  productPrice.textContent = content.product.price;
  renderCatalogItems(catalogGrid, content.wear);
  renderCatalogItems(accessoryGrid, content.accessories);
  moodBenefit.textContent = content.benefit;
  moodCta.textContent = content.cta;
}

function updateProductColor(name, hex) {
  swatches.forEach((swatch) => {
    swatch.classList.toggle("active", swatch.dataset.color === name);
  });

  productVisual.style.setProperty("--fabric-color", hex);
  colorLabel.textContent = name;
}

moodTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setMood(tab.dataset.mood);
  });
});

swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    updateProductColor(swatch.dataset.color, swatch.dataset.hex);
  });
});

setMood("evening");
updateProductColor("Rose Dune", "#b65f53");
