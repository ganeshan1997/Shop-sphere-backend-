const products = [
  // 📱 ELECTRONICS
  { id: 1, name: "Samsung Galaxy Smartphone", price: 19800, originalPrice: 22000,offer:10, rating: 4.5, category: "Electronics", image: "https://media.tatacroma.com/Croma%20Assets/Feature%20Callout%202025/313337_2_kDjFbl6skn.png?updatedAt=1755876764760" },
  { id: 2, name: "iPhone 14", price: 64800, originalPrice: 72000,offer:10, rating: 4.8, category: "Electronics", image: "https://www.apple.com/newsroom/images/product/iphone/geo/Apple-iPhone-14-iPhone-14-Plus-hero-220907-geo.jpg.news_app_ed.jpg" },
  { id: 3, name: "Redmi Smart TV 43 inch", price: 34200, originalPrice: 38000,offer:10, rating: 4.4, category: "Electronics", image: "https://i03.appmifile.com/856_item_in/15/05/2023/fbf446c136bbd3e298bfaff451f13ce2!600x600!85.jpg" },
  { id: 4, name: "Bluetooth Headphones", price: 3600, originalPrice: 4000,offer:10, rating: 4.2, category: "Electronics", image: "https://www.shutterstock.com/image-photo/black-wireless-bluetooth-headphones-on-600nw-1861139224.jpg" },
  { id: 5, name: "Wireless Mouse", price: 700, rating: 4.1, category: "Electronics", image: "https://costtocost.ae/wp-content/uploads/2022/12/Your-paragraph-text-4.png" },
  { id: 6, name: "Mechanical Keyboard", price: 3500, originalPrice: 5200, rating: 4.6, category: "Electronics", image: "https://wallpapers.com/images/hd/r-g-b-mechanical-gaming-keyboard-8kivwy77v4lekqlm.jpg" },
  { id: 7, name: "Laptop Backpack", price: 1500, rating: 4.3, category: "Accessories", image: "https://urbantribe.in/cdn/shop/files/4_with_props_06d8e13d-fcea-436c-94d2-d3e9d04738fa.jpg?v=1764848343&width=1080" },
  { id: 8, name: "HP Laptop i5", price: 54000, originalPrice: 60000,offer:10, rating: 4.5, category: "Electronics", image: "https://5.imimg.com/data5/SELLER/Default/2023/10/351426564/KC/JF/TO/5878940/71zf5xrmidl-sl1500-500x500.jpg" },
  { id: 9, name: "Power Bank 20000mAh", price: 2200, rating: 4.2, category: "Electronics", image: "https://images.naptol.com/usr/local/csp/staticContent/product_images/horizontal/750x750/12616620_PB34-1.jpg" },
  { id: 10, name: "Smart Watch", price: 3500, originalPrice: 5500, rating: 4.0, category: "Electronics", image: "https://rukminim2.flixcart.com/image/480/640/xif0q/smartwatch/c/r/z/39-h9-grey-69-a-android-ios-gamesir-yes-original-imahg4ras4w3ngmu.jpeg?q=90" },

  // 🍳 HOME APPLIANCES
  { id: 11, name: "Mixer Grinder", price: 4200, originalPrice: 6000, rating: 4.3, category: "Home", image: "https://longwayindia.com/cdn/shop/files/LW-Super-Dlx-Black-3J-Iron-P1_53af1432-b44e-456e-9b38-407735412727.jpg?v=1756816463" },
  { id: 12, name: "Pressure Cooker", price: 2800, rating: 4.4, category: "Home", image: "https://images.pexels.com/photos/35041642/pexels-photo-35041642.jpeg" },
  { id: 13, name: "Gas Stove", price: 3900, originalPrice: 5200, rating: 4.2, category: "Home", image: "https://m.media-amazon.com/images/I/61xW59GvDxL._AC_UF350,350_QL80_.jpg" },
  { id: 14, name: "Electric Kettle", price: 1200, rating: 4.1, category: "Home", image: "https://impexstore.com/cdn/shop/products/impex-electric-steel-kettles-steamer-1801-side-2.webp" },
  { id: 15, name: "Rice Cooker", price: 2600, originalPrice: 3400, rating: 4.3, category: "Home", image: "https://rukminim2.flixcart.com/image/480/480/xif0q/electric-cooker/j/g/l/polris-5l-multifunctional-electric-rice-cooker-with-food-steamer-original-imah4hnczzxqgvrf.jpeg?q=90" },
  { id: 16, name: "Induction Stove", price: 3000, rating: 4.2, category: "Home", image: "https://m.media-amazon.com/images/I/71JMKPV7ehL._AC_UF350,350_QL80_.jpg" },
  { id: 17, name: "Water Purifier", price: 9500, originalPrice: 12000, rating: 4.5, category: "Home", image: "https://cdn.statically.io/bb/drinkprimetechnology/dp-frontend-cdn/8aeb40efa6913317300da0312028e32ad5040aed/popup-million-react/src/assets/organic-popup.webp" },
  { id: 18, name: "Ceiling Fan", price: 2200, rating: 4.0, category: "Home", image: "https://elitehues.com/wp-content/uploads/2025/09/PDP_02_2.webp" },
  { id: 19, name: "Iron Box", price: 1800, rating: 4.1, category: "Home", image: "https://longwayindia.com/cdn/shop/files/LW-Steamy-Blue-1400W-LW-P1_5.jpg" },
  { id: 20, name: "Vacuum Cleaner", price: 6500, originalPrice: 9000, rating: 4.4, category: "Home", image: "https://s1.kaercher-media.com/media/image/selection/99167/m3/vc-3.webp" },

  // 👕 FASHION & DAILY USE
  { id: 21, name: "Men Casual Shirt", price: 1200, rating: 4.0, category: "Fashion", image: "https://plus.unsplash.com/premium_photo-1725075088969-73798c9b422c" },
  { id: 22, name: "Women Kurti", price: 1500, rating: 4.2, category: "Fashion", image: "https://images.herzindagi.info/image/2024/May/embroidery-kurti-for-women.jpg" },
  { id: 23, name: "Jeans Pant", price: 1800, rating: 4.1, category: "Fashion", image: "https://5.imimg.com/data5/ANDROID/Default/2022/1/SY/US/MO/107973193/product-jpeg-500x500.jpg" },
  { id: 24, name: "Sports Shoes", price: 3200, originalPrice: 4500, rating: 4.5, category: "Fashion", image: "https://5.imimg.com/data5/SELLER/Default/2023/4/303783700/LJ/HA/TR/39191267/mens-sports-shoes-500x500.png" },
  { id: 25, name: "Leather Wallet", price: 900, rating: 4.0, category: "Fashion", image: "https://cpimg.tistatic.com/7259745/b/4/mens-wallet-pu-leather-tan-bi-fold-gents-purse.jpg" },
  { id: 26, name: "Hand Bag", price: 2500, rating:4.3, category:"Fashion",image: "https://i.ytimg.com/vi/B7xf5CCHn1E/sddefault.jpg" },
  { id: 27, name: "Sunglasses", price: 1300,rating:4.6, category:"Fashion", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083" },
  { id: 28, name: "Wrist Watch", price: 4200,rating:3.9, category:"Fashion", image: "https://img.freepik.com/free-vector/watch-male-female-kid-set-3d-realistic-vector_529539-281.jpg?semt=ais_wordcount_boost&w=740&q=80" },
  { id: 29, name: "Cap", price: 500,rating:4.8, category:"Fashion", image: "https://images-magento.shoppersstop.com/pub/media/catalog/product/A24USPUSCAP1039/A24USPUSCAP1039_RED/A24USPUSCAP1039_RED.jpg_2000Wx3000H" },
  { id: 30, name: "Cotton T-Shirt", price: 800,rating:4.1, category:"Fashion", image: "https://threadlogic.com/cdn/shop/articles/K600_52338af6-3a73-4a56-be06-aa2b63931eb8.jpg?v=1746716984" },

   // 🍽️ KITCHEN & HOME ITEMS
  { id: 31, name: "Dinner Set", price: 2500, rating: 4.8, category: "Fashion",image: "https://ii1.pepperfry.com/media/catalog/product/c/d/1100x1210/cdi-round-floral-printed-double-coating-melamine-41-pcs-dinner-set-cdi-round-floral-printed-double-c-owl9yv.jpg" },
  { id: 32, name: "Non-Stick Pan", price: 900,rating: 4.2, category: "Fashion", image: "https://www.premierkitchen.in/wp-content/uploads/2024/04/image-4-3.jpg" },
  
  { id: 34, name: "Lunch Box", price: 650,rating: 4.6, category: "Fashion", image: "https://thumbs.dreamstime.com/b/indian-vegetarian-lunch-box-tiffin-made-up-stainless-steel-office-workplace-includes-dal-fry-chole-masala-rice-190420002.jpg" },
  { id: 35, name: "Coffee Mug", price: 350,rating: 4.5, category: "Fashion", image: "https://4.imimg.com/data4/PP/HY/MY-25343348/mug-printing.png" },

  // 🧼 GROCERY & DAILY ESSENTIALS
  { id: 36, name: "Washing Powder 5kg", price: 850,rating: 3.9, category: "Fashion", image: "https://m.media-amazon.com/images/I/61s5orKgmwL._AC_UF1000,1000_QL80_.jpg" },
  { id: 37, name: "Bath Soap Pack", price: 240,rating: 3.8, category: "Fashion", image: "https://images.jdmagicbox.com/quickquotes/images_main/himalaya-soaps-30-12-2020-150-219961423-iy5qn.png" },
  { id: 38, name: "Shampoo 1L", price: 480,rating: 4.2, category: "Fashion", image: "https://www.jiomart.com/images/product/original/491694652/dove-nutritive-solutions-daily-shine-shampoo-1-l-product-images-o491694652-p590122542-0-202211161811.jpg?im=Resize=(420,420)" },
  { id: 39, name: "Toothpaste Pack", price: 180,rating: 4.1, category: "Fashion", image: "https://www.dealsmagnet.com/images/colgate-visible-white-teeth-whitening-toothpaste-p-o-1a76TmMr.jpg" },
  { id: 40, name: "Hand Wash", price: 220,rating: 4.5, category: "Fashion", image: "https://ik.imagekit.io/wlfr/wellness/images/products/367016-1.jpg/tr:w-3840,c-at_max,cm-pad_resize,f-auto,q-70,l-image,i-Wellness_logo_BDwqbQao9.png,lfo-bottom_right,w-200,h-90,c-at_least,cm-pad_resize,l-end" },

  // 🏠 EXTRA DAILY USE
  { id: 41, name: "Bedsheet Double", price: 1800, rating: 4.6, category: "Fashion",image: "https://www.jaipurfabric.com/cdn/shop/files/si0401-copy-177469_l.jpg?v=1721999619" },
  { id: 42, name: "Pillow Set", price: 1200,rating: 4.9, category: "Fashion", image: "https://images.meesho.com/images/products/468550107/zvjnm_512.webp?width=512" },
  { id: 43, name: "Curtains", price: 2300,rating: 5.2, category: "Fashion", image: "https://www.sonuhomefurnishings.com/wp-content/uploads/2020/12/hf027-213-decor-hd-eyelet-floral-print-original-imaekrkbz8sffny4.webp" },
  { id: 44, name: "Floor Mat", price: 900,rating: 5.0, category: "Fashion", image: "https://tiimg.tistatic.com/fp/1/004/576/floor-carpet-943.jpg" },
  { id: 45, name: "Wall Clock", price: 1500, rating: 5.3, category: "Fashion",image: "https://www.zatpatbazar.com/cdn/shop/products/WoodenClockwith8Hearts1_1200x1200.jpg?v=1648642966" },

  // 🎒 OFFICE & STUDY
  { id: 46, name: "School Bag", price: 2000, rating: 5.1, category: "Fashion",image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/bag/w/b/e/45-school-bags-for-boys-and-girls-coaching-bag-tuition-bag-original-imah7zhusprvseky.jpeg?q=70" },
  { id: 47, name: "Notebook Pack", price: 350,rating: 4.9, category: "Fashion", image: "https://m.media-amazon.com/images/I/414LMeRteOL._AC_UF1000,1000_QL80_.jpg" },
  { id: 48, name: "Pen Set", price: 150, rating: 4.4, category: "Fashion",image: "https://www.esterbrookpens.com/cdn/shop/collections/hrZhj_oY_03dc4b1c-aef9-4672-8b0e-27f093b76876.jpg?v=1751039240" },
  { id: 49, name: "Study Table", price: 7800, rating: 4.5, category: "Fashion",image: "https://5.imimg.com/data5/ANDROID/Default/2020/12/KX/PI/ZQ/12498322/screenshot-20201221-133548-jpg.jpg" },
  { id: 50, name: "Office Chair", price: 9500, rating: 4.4, category: "Fashion",image: "https://media.istockphoto.com/id/1284066336/photo/modern-gadgets-in-interior-of-coworking-office-during-covid-19-epidemic.jpg?s=612x612&w=0&k=20&c=Rl3eAbIDD7aCe63ibkA7Ng_-VJV-Npuc9Ey_eIE24U8=" }
];

export default products;
