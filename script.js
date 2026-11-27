/**
 * TruePromo - Interactive JavaScript
 * Modern verified coupon & shopping deals portal
 * Features:
 * - 10 Verified Stores with store pages & SVGs
 * - Top Deals with Filter Pills (All, Codes, Sales)
 * - Coupon Reveal Modal with 1-Click Clipboard Copy & Toast
 * - High-Quality Visual Blog Articles with Full Reader Modal
 * - Interactive Affiliate Navbar Hover & Mobile Tap Tooltip
 * - First-Time Cookie Consent Banner with Preferences
 * - Live Instant Search & Category Accordion
 * - Support Contact Form Validation
 * - NO Social Media Links, NO WhatsApp widgets
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Data: 10 Verified Stores with Deals & FAQs
  // ==========================================
  const stores = [
    {
      id: 'amazon',
      name: 'Amazon',
      logo: 'assets/logos/amazon.svg',
      category: 'electronics',
      url: 'https://www.amazon.com',
      workingCount: '10 Working Codes',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'Does Amazon have seasonal sales events?',
          a: 'Yes, Amazon hosts major annual savings events including Amazon Prime Day, Prime Big Deal Days, and extensive Black Friday & Cyber Monday sales with up to 60% discounts.'
        },
        {
          q: 'How do I redeem an Amazon promo code?',
          a: 'Add eligible items to your Amazon cart and proceed to checkout. On the Payment method screen, enter your promo code into the "Add a gift card or promotion code" field and click Apply.'
        },
        {
          q: 'Can I get free shipping on Amazon without Prime?',
          a: 'Yes, orders of $35 or more of eligible items qualify for free standard shipping without an active Amazon Prime membership.'
        }
      ],
      deals: [
        { id: 101, type: 'code', discount: '42% OFF', title: '42% Off Portable Air Conditioner & Home Electronics', terms: 'Limit 1. Verified today.', code: 'AMZCOOL42', url: 'https://www.amazon.com' },
        { id: 102, type: 'code', discount: '20% OFF', title: '20% Off Amazon Echo & Smart Home Devices', terms: 'Limited time promotion.', code: 'ECHO20', url: 'https://www.amazon.com' },
        { id: 103, type: 'deal', discount: '$50 OFF', title: '$50 Off Kindle Paperwhite & Fire HD Tablet Bundles', terms: 'No promo code required.', code: '', url: 'https://www.amazon.com' },
        { id: 104, type: 'code', discount: 'FREE SHIP', title: 'Free 30-Day Prime Trial + Free 1-Day Delivery', terms: 'New members only.', code: 'PRIME30', url: 'https://www.amazon.com' },
        { id: 105, type: 'code', discount: '15% OFF', title: '15% Off Select Apparel, Luggage & Travel Accessories', terms: 'Applies at checkout.', code: 'AMZFASH15', url: 'https://www.amazon.com' },
        { id: 106, type: 'code', discount: '25% OFF', title: '25% Off Fire TV Sticks & Streaming Devices', terms: 'Applies at checkout.', code: 'FIRETV25', url: 'https://www.amazon.com' },
        { id: 107, type: 'deal', discount: '$30 OFF', title: '$30 Off Apple AirPods Pro with Coupon Clip', terms: 'Clip digital voucher on item page.', code: '', url: 'https://www.amazon.com' },
        { id: 108, type: 'code', discount: '10% OFF', title: '10% Off Everyday Essentials with Subscribe & Save', terms: 'Automated monthly delivery.', code: 'SAVINGS10', url: 'https://www.amazon.com' },
        { id: 109, type: 'deal', discount: '30% OFF', title: 'Up to 30% Off Kitchen & Cookware Lightning Deals', terms: 'Limited quantity available.', code: '', url: 'https://www.amazon.com' },
        { id: 110, type: 'code', discount: '20% OFF', title: '20% Off Amazon Basics Home & Tech Accessories', terms: 'Valid on qualifying orders.', code: 'BASICS20', url: 'https://www.amazon.com' }
      ]
    },
    {
      id: 'nike',
      name: 'Nike',
      logo: 'assets/logos/nike.svg',
      category: 'fashion',
      url: 'https://www.nike.com',
      workingCount: '8 Working Codes',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'How do Nike members get discounts?',
          a: 'Nike Members get early access to sales, free standard shipping on all orders, and exclusive seasonal member codes (typically 20% to 25% off).'
        },
        {
          q: 'Does Nike offer student and military discounts?',
          a: 'Yes, verified high school and college students, faculty, and military personnel receive a 10% discount on Nike.com via SheerID verification.'
        }
      ],
      deals: [
        { id: 201, type: 'code', discount: '25% OFF', title: '25% Off Nike Member Flash Sale & Sneakers', terms: 'Nike Members only. Limit 1.', code: 'MEMBER25', url: 'https://www.nike.com' },
        { id: 202, type: 'deal', discount: 'FREE SHIP', title: 'Free Shipping on All Orders for Nike Members', terms: 'No minimum order required.', code: '', url: 'https://www.nike.com' },
        { id: 203, type: 'deal', discount: '40% OFF', title: 'Up to 40% Off Running Shoes & Apparel Clearance', terms: 'Online clearance edit.', code: '', url: 'https://www.nike.com' },
        { id: 204, type: 'code', discount: '10% OFF', title: '10% Off Student & Military Verified Discount', terms: 'Verification required.', code: 'NIKEEDU10', url: 'https://www.nike.com' },
        { id: 205, type: 'code', discount: '20% OFF', title: '20% Off Air Max & Retro Lifestyle Shoes', terms: 'Select colorways only.', code: 'AIRMAX20', url: 'https://www.nike.com' },
        { id: 206, type: 'code', discount: '15% OFF', title: '15% Off First Nike App Order with Member Sign In', terms: 'First time app purchases.', code: 'APP15', url: 'https://www.nike.com' },
        { id: 207, type: 'deal', discount: '30% OFF', title: 'Up to 30% Off Kids Athletics & Backpacks', terms: 'Applies automatically.', code: '', url: 'https://www.nike.com' },
        { id: 208, type: 'code', discount: '20% OFF', title: '20% Off Select Dri-FIT Activewear & Hoodies', terms: 'Limited time coupon.', code: 'DRIFIT20', url: 'https://www.nike.com' }
      ]
    },
    {
      id: 'sephora',
      name: 'Sephora',
      logo: 'assets/logos/sephora.svg',
      category: 'beauty',
      url: 'https://www.sephora.com',
      workingCount: '9 Working Codes',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'When is the next Sephora Beauty Pass sale?',
          a: 'Sephora hosts two major tier sales each year: the Spring Savings Event in April and the Holiday Savings Event in November (up to 20% off for Rouge, 15% for VIB, and 10% for Insiders).'
        },
        {
          q: 'Can I get free samples on Sephora orders?',
          a: 'Yes, every order includes your choice of 2 free beauty samples at checkout, plus deluxe promotional gift with purchase codes on orders of $25 or $35+.'
        }
      ],
      deals: [
        { id: 301, type: 'code', discount: '20% OFF', title: '20% Off Sitewide Orders $50+ (Beauty Pass)', terms: 'Insiders & Rouge tier members.', code: 'BEAUTY20', url: 'https://www.sephora.com' },
        { id: 302, type: 'code', discount: 'FREE GIFT', title: 'Free Deluxe Sample Bag on Orders $35+', terms: 'While supplies last.', code: 'LUXEGLOW', url: 'https://www.sephora.com' },
        { id: 303, type: 'deal', discount: '50% OFF', title: 'Up to 50% Off Weekly Beauty Wow Deals', terms: 'Select prestige makeup & skincare.', code: '', url: 'https://www.sephora.com' },
        { id: 304, type: 'code', discount: 'FREE SHIP', title: 'Free Standard Shipping on All Orders', terms: 'No minimum spend.', code: 'FREESHIP', url: 'https://www.sephora.com' },
        { id: 305, type: 'code', discount: '15% OFF', title: '15% Off Your Entire Next Purchase with Beauty Insider Signup', terms: 'New Beauty Insider accounts only.', code: 'INSIDER15', url: 'https://www.sephora.com' },
        { id: 306, type: 'code', discount: 'FREE MINI', title: 'Free Mini Mascara & Lip Gloss Trio on Orders $45+', terms: 'While supplies last. Online only.', code: 'MINITRIO', url: 'https://www.sephora.com' },
        { id: 307, type: 'code', discount: '10% OFF', title: '10% Off Sitewide First In-App Order', terms: 'Valid in the Sephora mobile app.', code: 'APPBEAUTY', url: 'https://www.sephora.com' },
        { id: 308, type: 'code', discount: '$10 OFF', title: '$10 Off Prestige Skincare Orders $60+', terms: 'Valid on select premium skincare brands.', code: 'GLOWSKIN', url: 'https://www.sephora.com' },
        { id: 309, type: 'code', discount: 'FREE SAMPLE', title: 'Free Luxury Perfume Sample Set with Any $55+ Spend', terms: 'Includes 5 trial-size luxury designer perfumes.', code: 'SCENTSET', url: 'https://www.sephora.com' }
      ]
    },
    {
      id: 'zara',
      name: 'Zara',
      logo: 'assets/logos/zara.svg',
      category: 'fashion',
      url: 'https://www.zara.com',
      workingCount: '6 Working Codes',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'When does Zara have sales?',
          a: 'Zara hosts two major seasonal sales every year: the Summer Sale in late June and the Winter Sale in late December, with markdowns up to 70% off.'
        },
        {
          q: 'Does Zara offer promo codes?',
          a: 'Zara rarely issues public coupon codes; instead, they provide direct seasonal markdowns and app-exclusive preview sales.'
        }
      ],
      deals: [
        { id: 401, type: 'deal', discount: '50% OFF', title: 'Up to 50% Off Seasonal Markdown Collection', terms: 'App & online clearance.', code: '', url: 'https://www.zara.com' },
        { id: 402, type: 'code', discount: '15% OFF', title: '15% Off First App Order Over $70', terms: 'First time app users only.', code: 'ZARAAPP15', url: 'https://www.zara.com' },
        { id: 403, type: 'deal', discount: 'FREE SHIP', title: 'Free Standard Delivery on Orders Over $50', terms: 'Automatic at checkout.', code: '', url: 'https://www.zara.com' },
        { id: 404, type: 'deal', discount: '30% OFF', title: 'Up to 30% Off Women\'s Blazers & Tailored Coats', terms: 'Limited seasonal markdown.', code: '', url: 'https://www.zara.com' },
        { id: 405, type: 'deal', discount: '40% OFF', title: 'Up to 40% Off Men\'s Footwear & Leather Shoes', terms: 'Clearance catalog.', code: '', url: 'https://www.zara.com' },
        { id: 406, type: 'deal', discount: '20% OFF', title: '20% Off Select Knits & Transitional Sweaters', terms: 'Online exclusive promotion.', code: '', url: 'https://www.zara.com' }
      ]
    },
    {
      id: 'shein',
      name: 'SHEIN',
      logo: 'assets/logos/shein.svg',
      category: 'fashion',
      url: 'https://www.shein.com',
      workingCount: '12 Working Codes',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'Can you stack coupons on SHEIN?',
          a: 'Yes! SHEIN allows stacking bonus points, wallet credits, and verified promo discount codes at final checkout.'
        }
      ],
      deals: [
        { id: 501, type: 'code', discount: '20% OFF', title: '20% Off Any Order $79+ Sitewide', terms: 'Valid on entire clothing catalog.', code: 'SHEIN20', url: 'https://www.shein.com' },
        { id: 502, type: 'code', discount: '15% OFF', title: '15% Off Orders $39+ for Smart Shoppers', terms: 'No brand exclusions.', code: 'SAVE15', url: 'https://www.shein.com' },
        { id: 503, type: 'deal', discount: 'FREE SHIP', title: 'Free Express Shipping on Orders Over $29', terms: 'Sundays & Flash promotions.', code: '', url: 'https://www.shein.com' },
        { id: 504, type: 'code', discount: '25% OFF', title: '25% Off Orders $129+ Flash Voucher', terms: 'Limited time sitewide savings.', code: 'SHEIN25', url: 'https://www.shein.com' },
        { id: 505, type: 'code', discount: '10% OFF', title: '10% Off Any Order with No Minimum Spend', terms: 'Valid across all categories.', code: 'SHE10', url: 'https://www.shein.com' },
        { id: 506, type: 'code', discount: '$30 OFF', title: '$30 Off Orders $169+ Big Haul Savings', terms: 'Applies at final checkout.', code: 'HAUL30', url: 'https://www.shein.com' },
        { id: 507, type: 'code', discount: '15% OFF', title: '15% Off Students Discount via Student Beans', terms: 'Instant student verification.', code: 'STUDENT15', url: 'https://www.shein.com' },
        { id: 508, type: 'deal', discount: '50% OFF', title: 'Up to 50% Off Trending Dresses & Evening Wear', terms: 'Seasonal flash promotion.', code: '', url: 'https://www.shein.com' },
        { id: 509, type: 'code', discount: '20% OFF', title: '20% Off Home & Living Decor Essentials', terms: 'Valid on decor & storage.', code: 'HOME20', url: 'https://www.shein.com' },
        { id: 510, type: 'code', discount: '15% OFF', title: '15% Off In-App Exclusive First Time Order', terms: 'First mobile app order.', code: 'APPAWAY', url: 'https://www.shein.com' },
        { id: 511, type: 'deal', discount: 'BUY 2 GET 1', title: 'Buy 2 Get 1 Free on Select Accessories & Jewelry', terms: 'Discount applies to item of equal or lesser value.', code: '', url: 'https://www.shein.com' },
        { id: 512, type: 'code', discount: '$10 OFF', title: '$10 Off Shoes & Handbags Orders $60+', terms: 'Valid on footwear collection.', code: 'STEP10', url: 'https://www.shein.com' }
      ]
    },
    {
      id: 'asos',
      name: 'ASOS',
      logo: 'assets/logos/asos.svg',
      category: 'fashion',
      url: 'https://www.asos.com',
      workingCount: '7 Working Codes',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'Does ASOS have a student discount?',
          a: 'Yes, ASOS offers an official 10% to 15% student discount year-round through UNiDAYS or Student Beans.'
        }
      ],
      deals: [
        { id: 601, type: 'code', discount: '20% OFF', title: '20% Off Everything (App Exclusive Sale)', terms: 'Use code in ASOS mobile app.', code: 'APPLOVE', url: 'https://www.asos.com' },
        { id: 602, type: 'code', discount: '15% OFF', title: '15% Off First Order for New Customers', terms: 'Requires account creation.', code: 'HIFRIEND', url: 'https://www.asos.com' },
        { id: 603, type: 'code', discount: '10% OFF', title: '10% Off Student Discount Year-Round', terms: 'Verified via UNiDAYS.', code: 'UNIDAYS10', url: 'https://www.asos.com' },
        { id: 604, type: 'deal', discount: 'FREE SHIP', title: 'Free Standard Shipping on Orders Over $50', terms: 'Automatic at checkout.', code: '', url: 'https://www.asos.com' },
        { id: 605, type: 'deal', discount: '50% OFF', title: 'Up to 50% Off ASOS Outlet Designer Clearance', terms: 'Over 10,000 styles.', code: '', url: 'https://www.asos.com' },
        { id: 606, type: 'code', discount: '25% OFF', title: '25% Off Partywear & Formal Event Dresses', terms: 'Limited time event code.', code: 'PARTY25', url: 'https://www.asos.com' },
        { id: 607, type: 'code', discount: '20% OFF', title: '20% Off Top Brands (Nike, adidas & New Balance)', terms: 'Selected brand styles.', code: 'BRANDS20', url: 'https://www.asos.com' }
      ]
    },
    {
      id: 'apple',
      name: 'Apple',
      logo: 'assets/logos/apple.svg',
      category: 'electronics',
      url: 'https://www.apple.com',
      workingCount: '5 Working Deals',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'Does Apple have coupon codes?',
          a: 'Apple does not use traditional coupon promo codes. Instead, savings are offered via Apple Certified Refurbished, Trade-In credits, and Education pricing.'
        }
      ],
      deals: [
        { id: 701, type: 'deal', discount: 'UP TO $150', title: 'Up to $150 Apple Gift Card with Education Pricing', terms: 'For students, teachers & staff.', code: '', url: 'https://www.apple.com' },
        { id: 702, type: 'deal', discount: 'UP TO $650', title: 'Up to $650 Trade-In Credit for iPhone Upgrades', terms: 'Valid on iPhone 12 or newer trade-ins.', code: '', url: 'https://www.apple.com' },
        { id: 703, type: 'deal', discount: 'FREE SHIP', title: 'Free Next-Day Delivery on All In-Stock Mac & iPhone', terms: 'Standard delivery on all orders.', code: '', url: 'https://www.apple.com' },
        { id: 704, type: 'deal', discount: 'FREE TRIAL', title: 'Free 3 Months of Apple TV+ with New Device Purchase', terms: 'Redeem within 90 days.', code: '', url: 'https://www.apple.com' },
        { id: 705, type: 'deal', discount: 'SAVE 15%', title: 'Up to 15% Off Apple Certified Refurbished Macs & iPads', terms: 'Backed by official 1-year warranty.', code: '', url: 'https://www.apple.com' }
      ]
    },
    {
      id: 'glossier',
      name: 'Glossier',
      logo: 'assets/logos/glossier.svg',
      category: 'beauty',
      url: 'https://www.glossier.com',
      workingCount: '6 Working Codes',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'Does Glossier have coupon codes for new shoppers?',
          a: 'Yes, new customers get 10% to 15% off their first order when subscribing to their newsletter or using an influencer code.'
        }
      ],
      deals: [
        { id: 801, type: 'code', discount: '15% OFF', title: '15% Off Skincare & Cloud Paint Favorites', terms: 'First-time orders over $40.', code: 'GLOW15', url: 'https://www.glossier.com' },
        { id: 802, type: 'deal', discount: 'FREE SHIP', title: 'Free Shipping on All Orders Over $40', terms: 'Automatic standard shipping.', code: '', url: 'https://www.glossier.com' },
        { id: 803, type: 'code', discount: '10% OFF', title: '10% Off First Order with Newsletter Email Signup', terms: 'One-time voucher per email.', code: 'FIRST10', url: 'https://www.glossier.com' },
        { id: 804, type: 'code', discount: 'FREE BAG', title: 'Free Limited Edition Pink Pouch with $60+ Order', terms: 'While supplies last.', code: 'PINKPOUCH', url: 'https://www.glossier.com' },
        { id: 805, type: 'deal', discount: '20% OFF', title: '20% Off Balm Dotcom & Boy Brow Bundles', terms: 'Pre-bundled sets.', code: '', url: 'https://www.glossier.com' },
        { id: 806, type: 'code', discount: '15% OFF', title: '15% Off Fragrance You & Body Hero Duos', terms: 'Select fragrances.', code: 'YOU15', url: 'https://www.glossier.com' }
      ]
    },
    {
      id: 'ulta',
      name: 'Ulta Beauty',
      logo: 'assets/logos/ulta.svg',
      category: 'beauty',
      url: 'https://www.ulta.com',
      workingCount: '8 Working Codes',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'What is the popular Ulta $3.50 off coupon?',
          a: 'Ulta regularly runs a $3.50 off qualifying purchases of $15 or more on non-prestige cosmetics, haircare, and beauty tools.'
        }
      ],
      deals: [
        { id: 901, type: 'code', discount: '$3.50 OFF', title: '$3.50 Off Qualifying Purchase of $15+', terms: 'Excludes prestige cosmetics.', code: 'ULTA350', url: 'https://www.ulta.com' },
        { id: 902, type: 'code', discount: '20% OFF', title: '20% Off Any Single Qualifying Haircare Item', terms: 'Limited time promotion.', code: 'HAIR20', url: 'https://www.ulta.com' },
        { id: 903, type: 'deal', discount: 'FREE SHIP', title: 'Free Standard Shipping on Orders Over $35', terms: 'Applies automatically.', code: '', url: 'https://www.ulta.com' },
        { id: 904, type: 'code', discount: 'FREE GIFT', title: 'Free 12-Piece Deluxe Beauty Bag with $75 Purchase', terms: 'While supplies last.', code: 'BEAUTYBAG', url: 'https://www.ulta.com' },
        { id: 905, type: 'deal', discount: '50% OFF', title: 'Up to 50% Off 21 Days of Beauty Daily Deals', terms: 'Limited 24-hour deals.', code: '', url: 'https://www.ulta.com' },
        { id: 906, type: 'code', discount: '$10 OFF', title: '$10 Off $50+ Prestige Makeup or Fragrance Code', terms: 'Valid on qualifying brands.', code: 'PRESTIGE10', url: 'https://www.ulta.com' },
        { id: 907, type: 'code', discount: '15% OFF', title: '15% Off First App Purchase for Ultamate Rewards', terms: 'New mobile app users.', code: 'ULTAAPP', url: 'https://www.ulta.com' },
        { id: 908, type: 'deal', discount: 'BUY 1 GET 1', title: 'Buy 1 Get 1 40% Off Select Skincare Brands', terms: 'Automatic at checkout.', code: '', url: 'https://www.ulta.com' }
      ]
    },
    {
      id: 'nordstrom',
      name: 'Nordstrom',
      logo: 'assets/logos/nordstrom.svg',
      category: 'fashion',
      url: 'https://www.nordstrom.com',
      workingCount: '7 Working Deals',
      lastUpdated: 'Nov 26, 2026',
      faqs: [
        {
          q: 'Does Nordstrom offer free shipping and returns?',
          a: 'Yes, Nordstrom provides free standard shipping and free returns on almost all orders with no minimum purchase requirement.'
        }
      ],
      deals: [
        { id: 1001, type: 'deal', discount: 'UP TO 60%', title: 'Up to 60% Off Designer Clearance & Luxury Footwear', terms: 'While supplies last.', code: '', url: 'https://www.nordstrom.com' },
        { id: 1002, type: 'deal', discount: 'FREE SHIP', title: 'Free Shipping & Free Returns on Every Single Order', terms: 'No minimum order required.', code: '', url: 'https://www.nordstrom.com' },
        { id: 1003, type: 'deal', discount: '40% OFF', title: 'Up to 40% Off Women\'s Cashmere Sweaters & Denim', terms: 'Clearance event.', code: '', url: 'https://www.nordstrom.com' },
        { id: 1004, type: 'deal', discount: 'FREE GIFT', title: 'Free 7-Piece Clinique or Estee Lauder Gift with $45+ Beauty', terms: 'While stocks last.', code: '', url: 'https://www.nordstrom.com' },
        { id: 1005, type: 'deal', discount: '25% OFF', title: 'Up to 25% Off Home Decor, Bedding & Le Creuset Cookware', terms: 'Limited time promotion.', code: '', url: 'https://www.nordstrom.com' },
        { id: 1006, type: 'deal', discount: '30% OFF', title: 'Up to 30% Off Men\'s Designer Suits & Dress Shirts', terms: 'Designer sale collection.', code: '', url: 'https://www.nordstrom.com' },
        { id: 1007, type: 'deal', discount: '$20 NOTE', title: '$20 Nordstrom Note Bonus with Nordy Club Signup', terms: 'Earn bonus points on first purchase.', code: '', url: 'https://www.nordstrom.com' }
      ]
    }
  ];

  // ==========================================
  // 2. Curated Blog Articles with High-Quality Photos
  // ==========================================
  const blogArticlesData = {
    '1': {
      id: '1',
      title: '10 Proven Ways to Stack Coupons & Double Your Savings Online',
      category: 'Smart Shopping',
      date: 'November 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80',
      excerpt: 'Learn how experienced shoppers combine store coupon codes, newsletter signups, free shipping perks, and seasonal promotions to save up to 50% more.',
      content: `
        <p>Online shopping has changed dramatically over the last few years. While casual shoppers often settle for retail prices or a meager 5% off, savvy coupon stackers routinely walk away with 30% to 50% savings on top brands.</p>
        
        <h3>1. The Golden Rule of Coupon Stacking</h3>
        <p>Coupon stacking refers to applying multiple discounts to a single purchase. The most common combination involves pairing an automatic merchant sale price with an active percentage-off coupon code and free shipping.</p>
        
        <blockquote>"Always test multiple promo codes before finalizing checkout. Many stores allow a general discount code alongside a free gift or free shipping voucher."</blockquote>
        
        <h3>2. Welcome Newsletter & First-Order Discounts</h3>
        <p>Nearly 85% of modern retailers offer an instant 10% to 20% discount code when you enter your email in their newsletter popup. If you are making a substantial purchase, sign up before adding items to your cart.</p>
        
        <h3>3. Cart Abandonment Strategy</h3>
        <p>Place your desired items in your cart, ensure you are logged into your store account, and navigate away from the tab for 12 to 24 hours. Merchants frequently send an automated "Did you forget something?" email accompanied by an exclusive 10% to 15% discount code to encourage completion.</p>
        
        <h3>4. Look for Price Matching Opportunities</h3>
        <p>Major retailers such as Amazon, Nordstrom, and Target honor competitor pricing. If you find a legitimate lower price from an authorized seller, contact their support chat for an immediate price match coupon.</p>
      `
    },
    '2': {
      id: '2',
      title: 'The Sephora & Ulta Beauty Playbook: When to Buy for Max Discounts',
      category: 'Beauty & Skincare',
      date: 'November 2026',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80',
      excerpt: 'Never pay full price for cosmetics again. Discover the secret calendar of Ulta\'s 21 Days of Beauty, Sephora Beauty Pass sales, and sample bundle codes.',
      content: `
        <p>Prestige cosmetics and luxury skincare rarely go on clearance, but knowing the precise promotional windows at Sephora and Ulta allows you to replenish your makeup bag at wholesale-like prices.</p>
        
        <h3>The Sephora Savings Schedule</h3>
        <p>Sephora hosts two major tier sales per year for Beauty Insider members:</p>
        <ul>
          <li><strong>Spring Savings Event (April):</strong> Rouge members get 20% off, VIB gets 15%, and Insiders receive 10%.</li>
          <li><strong>Holiday Savings Event (November):</strong> Matching discounts sitewide right before holiday gift season.</li>
          <li><strong>Sephora Collection:</strong> Always discounted 30% during both major sales events.</li>
        </ul>
        
        <h3>Ulta's 21 Days of Beauty</h3>
        <p>Ulta's marquee event occurs twice annually (March and September), where top prestige items from brands like Clinique, Anastasia Beverly Hills, and Benefit drop by 50% for 24 hours each day.</p>
        
        <blockquote>Tip: Look out for Ulta's iconic $3.50 off $15 coupon, which is valid year-round on non-prestige cosmetics and tools!</blockquote>
      `
    },
    '3': {
      id: '3',
      title: 'How to Spot Real vs. Expired Promo Codes in 2026',
      category: 'Smart Shopping',
      date: 'November 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80',
      excerpt: 'Tired of fake coupons that fail at checkout? Here is an inside look at how promo codes are verified, why auto-scrapers fail, and how to verify real deals instantly.',
      content: `
        <p>We've all experienced the frustration of copying five different promo codes from a coupon site, only for the checkout page to flash red: <em>"Invalid Coupon Code"</em>.</p>
        
        <h3>Why Do Most Coupon Sites Have Expired Codes?</h3>
        <p>Many legacy coupon aggregators rely on automated web crawlers that scrape random coupon codes from outdated forum posts or user submissions. They rarely verify whether the code actually works before listing it.</p>
        
        <h3>Our Verification Workflow at TruePromo</h3>
        <p>At TruePromo, our editorial team manually tests promo codes against actual checkout baskets daily. When a merchant modifies minimum spend limits or terminates a promo code early, our system updates or archives the code within hours.</p>
        
        <h3>Quick Checklist Before You Apply a Code</h3>
        <ul>
          <li>Check the minimum cart value requirement (e.g. $50 minimum spend).</li>
          <li>Verify whether your cart items belong to brand exclusions (e.g. Dyson, Apple, prestige fragrance).</li>
          <li>Confirm whether the code is for first-time shoppers or existing accounts.</li>
        </ul>
      `
    },
    '4': {
      id: '4',
      title: 'Fashion on a Budget: How to Score Zara, ASOS & Shein Sales Year-Round',
      category: 'Fashion & Style',
      date: 'November 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
      excerpt: 'Master high-street shopping with timing tricks. When does Zara start its bi-annual markdown? How can you unlock 15% student discounts at ASOS and Shein?',
      content: `
        <p>Curating a stylish wardrobe doesn't require a designer budget. Fast fashion and high-street retailers have predictable discount cycles that you can use to your advantage.</p>
        
        <h3>Zara's Bi-Annual Sales Timing</h3>
        <p>Zara does not offer traditional coupon codes. Their major discounts occur twice a year:</p>
        <ul>
          <li><strong>Summer Sale:</strong> Commences late June on the app first, then online and in-store.</li>
          <li><strong>Winter Clearance:</strong> Commences December 25th on the app, running through January.</li>
        </ul>
        
        <h3>ASOS Student & App Exclusives</h3>
        <p>ASOS consistently offers 10% to 15% student discounts via UNiDAYS. Furthermore, ASOS regularly pushes app-only coupons like <code>APPLOVE</code> for 20% off during seasonal fashion drops.</p>
        
        <blockquote>Always browse the "Sale & Outlet" tab on ASOS before browsing new arrivals. Many staple items are marked down 40% to 70%.</blockquote>
      `
    },
    '5': {
      id: '5',
      title: 'Smart Tech Savings: Student, Trade-In & Refurbished Deals at Apple & Amazon',
      category: 'Tech & Electronics',
      date: 'November 2026',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
      excerpt: 'Electronics rarely have steep coupon discounts, but trade-ins, educational pricing, and Amazon certified refurbished products can save you up to $250.',
      content: `
        <p>When purchasing laptops, tablets, or smartphones, finding a direct 50% coupon code is virtually impossible. However, smart tech shoppers use structural discount avenues that yield hundreds of dollars in savings.</p>
        
        <h3>Apple Education Pricing</h3>
        <p>Current college students, newly accepted students, and educators can buy MacBooks and iPads at $100 to $150 off standard retail via the Apple Education Store, often bundled with a gift card or free AirPods during Back-to-School season.</p>
        
        <h3>Amazon Renewed / Certified Refurbished</h3>
        <p>Amazon Renewed products undergo comprehensive diagnostic testing and inspection. Buying an "Excellent Condition" renewed iPhone or iPad often saves 30% to 40% compared to brand new MSRP, backed by a 90-day replacement guarantee.</p>
      `
    },
    '6': {
      id: '6',
      title: 'The Retail Sales Calendar: Key Shopping Dates You Shouldn\'t Miss',
      category: 'Seasonal Sales',
      date: 'November 2026',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1200&q=80',
      excerpt: 'A month-by-month roadmap of the deepest retail discounts of the year: from Prime Day to Black Friday, Cyber Week, and January Clearance.',
      content: `
        <p>Timing your major purchases according to retail seasonality is the single most effective way to protect your wallet. Here is the calendar breakdown of when to buy:</p>
        
        <h3>Q1: January Clearance & President\'s Day</h3>
        <p>January brings deep post-holiday clearance on apparel, winter coats, and fitness gear. February is optimal for mattresses, home furniture, and winter electronics.</p>
        
        <h3>Q2: Memorial Day & Spring Beauty</h3>
        <p>Late May brings heavy discounts on outdoor furniture, grills, and appliances. Spring fashion begins its first round of 30% markdowns.</p>
        
        <h3>Q3: Prime Day & Back-to-School</h3>
        <p>July features Amazon Prime Day and matching sales across Target, Best Buy, and Walmart. August is prime time for laptops, tech accessories, and student apparel.</p>
        
        <h3>Q4: Black Friday & Cyber Week</h3>
        <p>November is the undisputed king of retail discounts, offering the year\'s absolute lowest prices on TVs, audio equipment, toys, and luxury beauty sets.</p>
      `
    }
  };

  // Flattened Top Deals
  const allDeals = [
    { storeName: 'Amazon', storeId: 'amazon', logo: 'assets/logos/amazon.svg', type: 'code', discount: '42% OFF', title: '42% Off Portable Air Conditioner & Home Electronics', terms: 'Limit 1. Verified today.', code: 'AMZCOOL42', url: 'https://www.amazon.com' },
    { storeName: 'Nike', storeId: 'nike', logo: 'assets/logos/nike.svg', type: 'code', discount: '25% OFF', title: '25% Off Nike Member Flash Sale & Sneakers', terms: 'Nike Members only.', code: 'MEMBER25', url: 'https://www.nike.com' },
    { storeName: 'Sephora', storeId: 'sephora', logo: 'assets/logos/sephora.svg', type: 'code', discount: '20% OFF', title: '20% Off Sitewide Orders $50+ (Beauty Pass)', terms: 'Insiders & Rouge tier members.', code: 'BEAUTY20', url: 'https://www.sephora.com' },
    { storeName: 'SHEIN', storeId: 'shein', logo: 'assets/logos/shein.svg', type: 'code', discount: '20% OFF', title: '20% Off Any Order $79+ Sitewide', terms: 'Valid on entire clothing catalog.', code: 'SHEIN20', url: 'https://www.shein.com' },
    { storeName: 'ASOS', storeId: 'asos', logo: 'assets/logos/asos.svg', type: 'code', discount: '20% OFF', title: '20% Off Everything (App Exclusive Sale)', terms: 'Use code in ASOS mobile app.', code: 'APPLOVE', url: 'https://www.asos.com' },
    { storeName: 'Zara', storeId: 'zara', logo: 'assets/logos/zara.svg', type: 'deal', discount: '50% OFF', title: 'Up to 50% Off Seasonal Markdown Collection', terms: 'App & online clearance.', code: '', url: 'https://www.zara.com' },
    { storeName: 'Apple', storeId: 'apple', logo: 'assets/logos/apple.svg', type: 'deal', discount: 'UP TO $150', title: 'Up to $150 Apple Gift Card with Education Pricing', terms: 'For students and educators.', code: '', url: 'https://www.apple.com' },
    { storeName: 'Glossier', storeId: 'glossier', logo: 'assets/logos/glossier.svg', type: 'code', discount: '15% OFF', title: '15% Off Skincare & Cloud Paint Favorites', terms: 'First-time orders over $40.', code: 'GLOW15', url: 'https://www.glossier.com' },
    { storeName: 'Ulta Beauty', storeId: 'ulta', logo: 'assets/logos/ulta.svg', type: 'code', discount: '$3.50 OFF', title: '$3.50 Off Qualifying Purchase of $15+', terms: 'Excludes prestige cosmetics.', code: 'ULTA350', url: 'https://www.ulta.com' },
    { storeName: 'Nordstrom', storeId: 'nordstrom', logo: 'assets/logos/nordstrom.svg', type: 'deal', discount: 'UP TO 60%', title: 'Up to 60% Off Designer Clearance & Footwear', terms: 'While supplies last.', code: '', url: 'https://www.nordstrom.com' }
  ];

  // ==========================================
  // 3. Render Stores on Homepage
  // ==========================================
  const storeGrid = document.getElementById('storeGrid');
  if (storeGrid) {
    storeGrid.innerHTML = stores.map(store => `
      <a href="store.html?id=${store.id}" class="store-card">
        <div class="store-card__logo-wrap">
          <img src="${store.logo}" alt="${store.name} Promo Codes" class="store-card__logo" loading="lazy" />
        </div>
        <h3 class="store-card__name">${store.name}</h3>
        <span class="store-card__count">${store.workingCount}</span>
      </a>
    `).join('');
  }

  // ==========================================
  // 4. Render Top Deals on Homepage
  // ==========================================
  const dealGrid = document.getElementById('dealGrid');
  const dealFilterPills = document.querySelectorAll('.pill-filter');

  function renderDeals(filter = 'all') {
    if (!dealGrid) return;
    
    let filtered = allDeals;
    if (filter === 'codes') {
      filtered = allDeals.filter(d => d.type === 'code');
    } else if (filter === 'sales') {
      filtered = allDeals.filter(d => d.type === 'deal');
    }

    dealGrid.innerHTML = filtered.map(deal => `
      <div class="deal-card">
        <div>
          <div class="deal-card__header">
            <span class="deal-card__badge ${deal.type === 'code' ? 'deal-card__badge--code' : 'deal-card__badge--deal'}">
              ${deal.type === 'code' ? 'Verified Code' : 'Direct Deal'}
            </span>
            <span class="deal-card__discount">${deal.discount}</span>
          </div>
          <h3 class="deal-card__title">${deal.title}</h3>
          <p class="deal-card__terms">${deal.terms}</p>
        </div>
        <div class="deal-card__footer">
          <a href="store.html?id=${deal.storeId}" class="deal-store-tag">
            <img src="${deal.logo}" alt="${deal.storeName}" />
            <span>${deal.storeName}</span>
          </a>
          ${deal.type === 'code' ? `
            <button type="button" class="coupon-trigger-btn" data-code="${deal.code}" data-title="${deal.title}" data-store="${deal.storeName}" data-logo="${deal.logo}" data-url="${deal.url}">
              <span class="corner-tag"></span>
              <span>Show Code</span>
            </button>
          ` : `
            <a href="${deal.url}" target="_blank" rel="noopener noreferrer" class="deal-direct-btn">
              <span>Get Deal &rarr;</span>
            </a>
          `}
        </div>
      </div>
    `).join('');

    bindCouponButtons();
  }

  if (dealGrid) {
    renderDeals('all');
  }

  dealFilterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      dealFilterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.getAttribute('data-filter');
      renderDeals(filter);
    });
  });

  // ==========================================
  // 5. Render Blog Articles on blog.html & Homepage
  // ==========================================
  const blogGrid = document.getElementById('blogGrid');
  const blogPills = document.querySelectorAll('#blogPills .pill-filter');

  function renderBlogArticles(category = 'all') {
    if (!blogGrid) return;
    
    let articles = Object.values(blogArticlesData);
    if (category !== 'all') {
      articles = articles.filter(a => a.category.toLowerCase().includes(category.toLowerCase()));
    }

    blogGrid.innerHTML = articles.map(art => `
      <article class="blog-card" data-category="${art.category}">
        <div class="blog-card__image-box">
          <img src="${art.image}" alt="${art.title}" class="blog-card__img" loading="lazy" />
          <span class="blog-card__category-badge">${art.category}</span>
        </div>
        <div class="blog-card__body">
          <div>
            <div class="blog-card__meta">
              <span>${art.date}</span>
              <span>&bull;</span>
              <span>${art.readTime}</span>
            </div>
            <h2 class="blog-card__title">${art.title}</h2>
            <p class="blog-card__excerpt">${art.excerpt}</p>
          </div>
          <div>
            <button type="button" class="blog-read-btn" data-blog-id="${art.id}">
              <span>Read Full Guide</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>
      </article>
    `).join('');

    bindArticleButtons();
  }

  if (blogGrid) {
    renderBlogArticles('all');
  }

  blogPills.forEach(pill => {
    pill.addEventListener('click', () => {
      blogPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const cat = pill.getAttribute('data-category');
      renderBlogArticles(cat);
    });
  });

  // Featured Blogs on Homepage if element exists
  const featuredBlogGrid = document.getElementById('featuredBlogGrid');
  if (featuredBlogGrid) {
    const featuredList = Object.values(blogArticlesData).slice(0, 3);
    featuredBlogGrid.innerHTML = featuredList.map(art => `
      <article class="blog-card">
        <div class="blog-card__image-box">
          <img src="${art.image}" alt="${art.title}" class="blog-card__img" loading="lazy" />
          <span class="blog-card__category-badge">${art.category}</span>
        </div>
        <div class="blog-card__body">
          <div>
            <div class="blog-card__meta">
              <span>${art.date}</span>
              <span>&bull;</span>
              <span>${art.readTime}</span>
            </div>
            <h3 class="blog-card__title">${art.title}</h3>
            <p class="blog-card__excerpt">${art.excerpt}</p>
          </div>
          <div>
            <button type="button" class="blog-read-btn" data-blog-id="${art.id}">
              <span>Read Full Guide &rarr;</span>
            </button>
          </div>
        </div>
      </article>
    `).join('');
    bindArticleButtons();
  }

  // ==========================================
  // 6. Interactive Blog Reader Modal with Photo
  // ==========================================
  const articleReaderModal = document.getElementById('articleReaderModal');
  const readerModalTitle = document.getElementById('readerModalTitle');
  const readerModalBody = document.getElementById('readerModalBody');
  const closeReaderModal = document.getElementById('closeReaderModal');
  const closeReaderModalFooter = document.getElementById('closeReaderModalFooter');

  function bindArticleButtons() {
    document.querySelectorAll('.blog-read-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const blogId = btn.getAttribute('data-blog-id');
        const article = blogArticlesData[blogId];
        if (!article || !articleReaderModal) return;

        if (readerModalTitle) readerModalTitle.textContent = article.title;
        if (readerModalBody) {
          readerModalBody.innerHTML = `
            <img src="${article.image}" alt="${article.title}" class="article-reader-img" />
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem;">
              <span style="font-size: 0.8rem; font-weight: 700; color: #2563eb; text-transform: uppercase; background: #eff6ff; padding: 0.35rem 0.85rem; border-radius: 9999px;">${article.category}</span>
              <span style="font-size: 0.88rem; color: #64748b; font-weight: 500;">${article.date} &bull; ${article.readTime}</span>
            </div>
            <div class="article-reader-content">
              ${article.content}
            </div>
          `;
        }
        articleReaderModal.style.display = 'flex';
      });
    });
  }

  function closeReader() {
    if (articleReaderModal) articleReaderModal.style.display = 'none';
  }

  if (closeReaderModal) closeReaderModal.addEventListener('click', closeReader);
  if (closeReaderModalFooter) closeReaderModalFooter.addEventListener('click', closeReader);
  if (articleReaderModal) {
    articleReaderModal.addEventListener('click', (e) => {
      if (e.target === articleReaderModal) closeReader();
    });
  }

  // ==========================================
  // 7. Dedicated Store Page Renderer (store.html?id=...)
  // ==========================================
  const storeMainLayout = document.querySelector('.store-main-layout');
  if (storeMainLayout) {
    const params = new URLSearchParams(window.location.search);
    const storeId = params.get('id') || 'amazon';
    const store = stores.find(s => s.id === storeId) || stores[0];

    // Page Title & Breadcrumb
    document.title = `${store.name} Coupons & Promo Codes | TruePromo.com`;
    const breadcrumbName = document.getElementById('breadcrumbStoreName');
    if (breadcrumbName) breadcrumbName.textContent = store.name;

    // Hero Section
    const storeHeroLogoImg = document.getElementById('storeHeroLogoImg');
    const storeHeroTitle = document.getElementById('storeHeroTitle');
    const storeHeroCount = document.getElementById('storeHeroCount');
    const storeHeroUpdated = document.getElementById('storeHeroUpdated');

    if (storeHeroLogoImg) {
      storeHeroLogoImg.src = store.logo;
      storeHeroLogoImg.alt = `${store.name} Logo`;
    }
    if (storeHeroTitle) storeHeroTitle.textContent = `${store.name} Verified Coupons & Promo Codes`;
    const actualCount = store.deals ? store.deals.length : 0;
    if (storeHeroCount) storeHeroCount.textContent = `(${actualCount} Working Codes) Verified for November 2026`;
    if (storeHeroUpdated) storeHeroUpdated.textContent = `Last tested and updated: ${store.lastUpdated}`;

    // Sidebar
    const storeSidebarLink = document.getElementById('storeSidebarLink');
    if (storeSidebarLink) {
      storeSidebarLink.href = store.url;
      storeSidebarLink.textContent = `Visit ${store.name} Store →`;
    }

    // Render Store Deals
    const storeDealsContainer = document.getElementById('storeDealsContainer');
    if (storeDealsContainer && store.deals) {
      storeDealsContainer.innerHTML = store.deals.map(deal => `
        <div class="store-deal-row">
          <div class="store-deal-left">
            <span class="store-deal-badge">${deal.type === 'code' ? 'Promo Code' : 'Special Deal'}</span>
            <h3 class="store-deal-heading">${deal.title}</h3>
            <p class="store-deal-desc">${deal.terms}</p>
          </div>
          <div class="store-deal-right">
            ${deal.type === 'code' ? `
              <button type="button" class="coupon-trigger-btn" data-code="${deal.code}" data-title="${deal.title}" data-store="${store.name}" data-logo="${store.logo}" data-url="${store.url}">
                <span class="corner-tag"></span>
                <span>Show Code</span>
              </button>
            ` : `
              <a href="${deal.url}" target="_blank" rel="noopener noreferrer" class="deal-direct-btn">
                <span>Get Deal &rarr;</span>
              </a>
            `}
          </div>
        </div>
      `).join('');
      bindCouponButtons();
    }

    // Render Store FAQs
    const storeFaqContainer = document.getElementById('storeFaqContainer');
    if (storeFaqContainer && store.faqs) {
      storeFaqContainer.innerHTML = store.faqs.map(faq => `
        <div class="store-faq-item" style="margin-bottom: 1rem; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 1.25rem; background: #ffffff;">
          <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.5rem; color: #0f172a;">${faq.q}</h4>
          <p style="font-size: 0.92rem; color: #475569; line-height: 1.6;">${faq.a}</p>
        </div>
      `).join('');
    }
  }

  // ==========================================
  // 8. Coupon Reveal Modal & 1-Click Copy
  // ==========================================
  const couponModal = document.getElementById('couponSuccessModal');
  const modalLogo = document.getElementById('modalStoreLogoImg');
  const modalStoreTitle = document.getElementById('modalStoreTitle');
  const modalDealTitle = document.getElementById('modalDealTitle');
  const modalCodeText = document.getElementById('modalCodeText');
  const modalStoreNameText = document.getElementById('modalStoreNameText');
  const modalStoreUrlBtn = document.getElementById('modalStoreUrlBtn');
  const closeCouponModal = document.getElementById('closeCouponModal');
  const copyCodeBtn = document.getElementById('copyCodeBtn');
  const toastMessage = document.getElementById('toastMessage');

  function showToast(msg) {
    if (!toastMessage) return;
    toastMessage.textContent = msg;
    toastMessage.classList.add('show');
    setTimeout(() => {
      toastMessage.classList.remove('show');
    }, 3000);
  }

  function bindCouponButtons() {
    document.querySelectorAll('.coupon-trigger-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const code = btn.getAttribute('data-code');
        const title = btn.getAttribute('data-title');
        const storeName = btn.getAttribute('data-store');
        const logo = btn.getAttribute('data-logo');
        const url = btn.getAttribute('data-url');

        if (!couponModal) return;

        if (modalLogo) modalLogo.src = logo;
        if (modalStoreTitle) modalStoreTitle.textContent = `${storeName} Promo Code`;
        if (modalDealTitle) modalDealTitle.textContent = title;
        if (modalCodeText) modalCodeText.textContent = code;
        if (modalStoreNameText) modalStoreNameText.textContent = storeName;
        if (modalStoreUrlBtn) modalStoreUrlBtn.href = url;

        couponModal.style.display = 'flex';

        // Auto copy to clipboard
        if (navigator.clipboard && code) {
          navigator.clipboard.writeText(code).then(() => {
            showToast(`Code ${code} copied to clipboard!`);
            if (copyCodeBtn) copyCodeBtn.textContent = 'Copied!';
            setTimeout(() => {
              if (copyCodeBtn) copyCodeBtn.textContent = 'Copy Code';
            }, 3000);
          }).catch(() => {});
        }
      });
    });
  }

  if (copyCodeBtn && modalCodeText) {
    copyCodeBtn.addEventListener('click', () => {
      const code = modalCodeText.textContent;
      if (navigator.clipboard && code) {
        navigator.clipboard.writeText(code).then(() => {
          showToast(`Code ${code} copied to clipboard!`);
          copyCodeBtn.textContent = 'Copied!';
          setTimeout(() => {
            copyCodeBtn.textContent = 'Copy Code';
          }, 3000);
        });
      }
    });
  }

  if (closeCouponModal && couponModal) {
    closeCouponModal.addEventListener('click', () => {
      couponModal.style.display = 'none';
    });
    couponModal.addEventListener('click', (e) => {
      if (e.target === couponModal) couponModal.style.display = 'none';
    });
  }

  // ==========================================
  // 9. Affiliate Tooltip (Hover & Mobile Tap)
  // ==========================================
  const affiliateNavBtn = document.getElementById('affiliateNavBtn');
  const affiliateNavItem = document.querySelector('.nav-item-affiliate');
  if (affiliateNavBtn && affiliateNavItem) {
    affiliateNavBtn.addEventListener('click', (e) => {
      e.preventDefault();
      affiliateNavItem.classList.toggle('is-open');
    });

    document.addEventListener('click', (e) => {
      if (!affiliateNavItem.contains(e.target)) {
        affiliateNavItem.classList.remove('is-open');
      }
    });
  }

  // ==========================================
  // 10. First-Time Cookie Consent Banner
  // ==========================================
  function initCookieConsent() {
    const COOKIE_KEY = 'truepromo_cookie_consent';
    const consent = localStorage.getItem(COOKIE_KEY);

    // If already consented, don't show automatically
    if (consent) return;

    let banner = document.getElementById('cookieConsentBanner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'cookieConsentBanner';
      banner.className = 'cookie-consent-banner';
      banner.innerHTML = `
        <div class="cookie-consent-header">
          <span class="cookie-consent-icon">&#127850;</span>
          <h4 class="cookie-consent-title">We Value Your Privacy</h4>
        </div>
        <p class="cookie-consent-text">
          We use cookies and local storage to enhance your shopping experience, remember preferences, and analyze site traffic.
          Read our <a href="cookies-policy.html">Cookie Policy</a> and <a href="privacy-policy.html">Privacy Policy</a>.
        </p>
        <div class="cookie-consent-actions">
          <button type="button" class="cookie-btn-accept" id="cookieAcceptBtn">Accept All</button>
          <button type="button" class="cookie-btn-decline" id="cookieDeclineBtn">Essential Only</button>
        </div>
      `;
      document.body.appendChild(banner);
    }

    const acceptBtn = document.getElementById('cookieAcceptBtn');
    const declineBtn = document.getElementById('cookieDeclineBtn');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        localStorage.setItem(COOKIE_KEY, 'all');
        banner.remove();
        showToast('Cookie preferences saved: All cookies accepted.');
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', () => {
        localStorage.setItem(COOKIE_KEY, 'essential');
        banner.remove();
        showToast('Cookie preferences saved: Essential cookies only.');
      });
    }
  }

  // Trigger cookie consent banner
  initCookieConsent();

  // Re-open cookie preferences from footer links
  document.querySelectorAll('.cookie-pref-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('truepromo_cookie_consent');
      initCookieConsent();
    });
  });

  // ==========================================
  // 11. Categories Accordion Toggle
  // ==========================================
  const accordionTrigger = document.getElementById('accordionTrigger');
  const accordionWrapper = document.getElementById('accordionWrapper');
  if (accordionTrigger && accordionWrapper) {
    accordionTrigger.addEventListener('click', () => {
      accordionWrapper.classList.toggle('is-open');
    });
  }

  // ==========================================
  // 12. Mobile Menu Drawer & Backdrop
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileBackdrop = document.getElementById('mobileBackdrop');

  function openMobileNav() {
    if (mobileNav) mobileNav.classList.add('is-open');
    if (mobileBackdrop) mobileBackdrop.classList.add('is-open');
  }

  function closeMobileNav() {
    if (mobileNav) mobileNav.classList.remove('is-open');
    if (mobileBackdrop) mobileBackdrop.classList.remove('is-open');
  }

  if (menuToggle) menuToggle.addEventListener('click', openMobileNav);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileNav);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileNav);
  document.querySelectorAll('.site-header__menu--mobile a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // ==========================================
  // 13. Newsletter Form
  // ==========================================
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      if (emailInput && emailInput.value) {
        showToast(`Thank you! ${emailInput.value} subscribed for top deals.`);
        emailInput.value = '';
      }
    });
  }

  // ==========================================
  // 14. Customer Support Contact Form Validation
  // ==========================================
  const supportForm = document.getElementById('customerSupportForm');
  if (supportForm) {
    supportForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName');
      const email = document.getElementById('contactEmail');
      const msg = document.getElementById('contactMessage');
      const successAlert = document.getElementById('contactSuccessAlert');

      let isValid = true;
      if (!name || name.value.trim().length < 2) {
        isValid = false;
        const err = document.getElementById('nameError');
        if (err) err.style.display = 'block';
      } else {
        const err = document.getElementById('nameError');
        if (err) err.style.display = 'none';
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email.value.trim())) {
        isValid = false;
        const err = document.getElementById('emailError');
        if (err) err.style.display = 'block';
      } else {
        const err = document.getElementById('emailError');
        if (err) err.style.display = 'none';
      }

      if (!msg || msg.value.trim().length < 10) {
        isValid = false;
        const err = document.getElementById('messageError');
        if (err) err.style.display = 'block';
      } else {
        const err = document.getElementById('messageError');
        if (err) err.style.display = 'none';
      }

      if (isValid) {
        if (successAlert) {
          successAlert.style.display = 'block';
          successAlert.scrollIntoView({ behavior: 'smooth' });
        }
        supportForm.reset();
        showToast('Your message has been sent successfully.');
      }
    });
  }

  // ==========================================
  // 15. Header Live Search
  // ==========================================
  const searchKey = document.getElementById('searchKey');
  const searchBtn = document.getElementById('searchBtn');

  function handleSearch() {
    if (!searchKey) return;
    const query = searchKey.value.trim().toLowerCase();
    if (!query) return;

    // Check if matching a store directly
    const matchedStore = stores.find(s => s.name.toLowerCase().includes(query) || s.category.includes(query));
    if (matchedStore) {
      window.location.href = `store.html?id=${matchedStore.id}`;
      return;
    }

    // Otherwise scroll to deals or blogs
    const dealsSec = document.getElementById('deals');
    if (dealsSec) {
      dealsSec.scrollIntoView({ behavior: 'smooth' });
      // filter deals
      const filtered = allDeals.filter(d => 
        d.storeName.toLowerCase().includes(query) || 
        d.title.toLowerCase().includes(query) ||
        d.discount.toLowerCase().includes(query)
      );
      if (dealGrid && filtered.length > 0) {
        dealGrid.innerHTML = filtered.map(deal => `
          <div class="deal-card">
            <div>
              <div class="deal-card__header">
                <span class="deal-card__badge deal-card__badge--code">Found Code</span>
                <span class="deal-card__discount">${deal.discount}</span>
              </div>
              <h3 class="deal-card__title">${deal.title}</h3>
              <p class="deal-card__terms">${deal.terms}</p>
            </div>
            <div class="deal-card__footer">
              <a href="store.html?id=${deal.storeId}" class="deal-store-tag">
                <img src="${deal.logo}" alt="${deal.storeName}" />
                <span>${deal.storeName}</span>
              </a>
              <button type="button" class="coupon-trigger-btn" data-code="${deal.code || 'SAVE20'}" data-title="${deal.title}" data-store="${deal.storeName}" data-logo="${deal.logo}" data-url="${deal.url}">
                <span class="corner-tag"></span>
                <span>Show Code</span>
              </button>
            </div>
          </div>
        `).join('');
        bindCouponButtons();
      }
    } else {
      window.location.href = `index.html#deals`;
    }
  }

  if (searchBtn) searchBtn.addEventListener('click', handleSearch);
  if (searchKey) {
    searchKey.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSearch();
    });
  }

});
