// 30 Real Car Products Database
const carsData = [
  { id: 1, name: "Lamborghini Huracán EVO", brand: "Lamborghini", price: 248295, year: 2024, mileage: 1200, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Yellow", condition: "New", hp: 631, image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800", category: "Supercar", featured: true },
  { id: 2, name: "Ferrari 488 GTB", brand: "Ferrari", price: 280000, year: 2023, mileage: 3500, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Red", condition: "Used", hp: 661, image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800", category: "Supercar", featured: true },
  { id: 3, name: "Porsche 911 Turbo S", brand: "Porsche", price: 207000, year: 2024, mileage: 500, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Black", condition: "New", hp: 640, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800", category: "Sports", featured: true },
  { id: 4, name: "BMW M8 Competition", brand: "BMW", price: 130000, year: 2024, mileage: 1500, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Blue", condition: "New", hp: 617, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800", category: "Sports", featured: true },
  { id: 5, name: "Mercedes-AMG GT", brand: "Mercedes", price: 118000, year: 2023, mileage: 8000, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Silver", condition: "Used", hp: 523, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800", category: "Sports", featured: false },
  { id: 6, name: "Audi R8 V10 Plus", brand: "Audi", price: 195000, year: 2024, mileage: 2000, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "White", condition: "New", hp: 602, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800", category: "Supercar", featured: true },
  { id: 7, name: "Tesla Model S Plaid", brand: "Tesla", price: 108490, year: 2024, mileage: 800, fuel: "Electric", transmission: "Auto", body: "Sedan", color: "Red", condition: "New", hp: 1020, image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800", category: "Electric", featured: true },
  { id: 8, name: "Range Rover Sport SVR", brand: "Land Rover", price: 115000, year: 2023, mileage: 12000, fuel: "Petrol", transmission: "Auto", body: "SUV", color: "Black", condition: "Used", hp: 575, image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800", category: "SUV", featured: false },
  { id: 9, name: "Bentley Continental GT", brand: "Bentley", price: 235000, year: 2024, mileage: 3000, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Green", condition: "New", hp: 626, image: "https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=800", category: "Luxury", featured: true },
  { id: 10, name: "Rolls-Royce Phantom", brand: "Rolls-Royce", price: 460000, year: 2024, mileage: 1000, fuel: "Petrol", transmission: "Auto", body: "Sedan", color: "White", condition: "New", hp: 563, image: "https://images.unsplash.com/photo-1631295868781-0e0c4c0e5b7d?w=800", category: "Luxury", featured: true },
  { id: 11, name: "Aston Martin DB11", brand: "Aston Martin", price: 205000, year: 2023, mileage: 5500, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Blue", condition: "Used", hp: 503, image: "https://images.unsplash.com/photo-1611016186353-9af58c69a533?w=800", category: "Luxury", featured: false },
  { id: 12, name: "McLaren 720S", brand: "McLaren", price: 315000, year: 2024, mileage: 1800, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Orange", condition: "New", hp: 710, image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=800", category: "Supercar", featured: true },
  { id: 13, name: "Bugatti Chiron", brand: "Bugatti", price: 3000000, year: 2023, mileage: 200, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Black", condition: "New", hp: 1479, image: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=800", category: "Hypercar", featured: true },
  { id: 14, name: "Lexus LC 500", brand: "Lexus", price: 95000, year: 2023, mileage: 7800, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Red", condition: "Used", hp: 471, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800", category: "Sports", featured: false },
  { id: 15, name: "Maserati MC20", brand: "Maserati", price: 215000, year: 2024, mileage: 1500, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Blue", condition: "New", hp: 621, image: "https://images.unsplash.com/photo-1617814065893-00757125efab?w=800", category: "Supercar", featured: true },
  { id: 16, name: "Jaguar F-Type R", brand: "Jaguar", price: 105000, year: 2023, mileage: 9500, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Grey", condition: "Used", hp: 575, image: "https://images.unsplash.com/photo-1551830820-330a71b99659?w=800", category: "Sports", featured: false },
  { id: 17, name: "Nissan GT-R Nismo", brand: "Nissan", price: 215000, year: 2024, mileage: 2500, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "White", condition: "New", hp: 600, image: "https://images.unsplash.com/photo-1626668893632-6f3a4466d109?w=800", category: "Sports", featured: false },
  { id: 18, name: "Chevrolet Corvette Z06", brand: "Chevrolet", price: 110000, year: 2024, mileage: 3200, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Yellow", condition: "New", hp: 670, image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800", category: "Sports", featured: true },
  { id: 19, name: "Ford Mustang Shelby GT500", brand: "Ford", price: 80000, year: 2023, mileage: 11000, fuel: "Petrol", transmission: "Manual", body: "Coupe", color: "Blue", condition: "Used", hp: 760, image: "https://images.unsplash.com/photo-1547245324-d777c6f05e80?w=800", category: "Muscle", featured: false },
  { id: 20, name: "Dodge Challenger SRT Hellcat", brand: "Dodge", price: 75000, year: 2023, mileage: 14000, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Red", condition: "Used", hp: 717, image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800", category: "Muscle", featured: false },
  { id: 21, name: "Porsche Taycan Turbo S", brand: "Porsche", price: 188000, year: 2024, mileage: 1200, fuel: "Electric", transmission: "Auto", body: "Sedan", color: "Silver", condition: "New", hp: 750, image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800", category: "Electric", featured: true },
  { id: 22, name: "BMW iX M60", brand: "BMW", price: 108000, year: 2024, mileage: 2800, fuel: "Electric", transmission: "Auto", body: "SUV", color: "Black", condition: "New", hp: 610, image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800", category: "Electric", featured: false },
  { id: 23, name: "Mercedes-Benz S-Class", brand: "Mercedes", price: 115000, year: 2024, mileage: 4500, fuel: "Petrol", transmission: "Auto", body: "Sedan", color: "Black", condition: "New", hp: 429, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800", category: "Luxury", featured: false },
  { id: 24, name: "Audi RS e-tron GT", brand: "Audi", price: 145000, year: 2024, mileage: 1800, fuel: "Electric", transmission: "Auto", body: "Sedan", color: "Grey", condition: "New", hp: 637, image: "https://images.unsplash.com/photo-1614026480418-bd11fde7f0fc?w=800", category: "Electric", featured: true },
  { id: 25, name: "Lamborghini Urus", brand: "Lamborghini", price: 230000, year: 2024, mileage: 2200, fuel: "Petrol", transmission: "Auto", body: "SUV", color: "Yellow", condition: "New", hp: 641, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800", category: "SUV", featured: true },
  { id: 26, name: "Ferrari Roma", brand: "Ferrari", price: 247000, year: 2024, mileage: 1500, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Silver", condition: "New", hp: 612, image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800", category: "Luxury", featured: false },
  { id: 27, name: "Porsche Cayenne Turbo GT", brand: "Porsche", price: 195000, year: 2024, mileage: 3500, fuel: "Petrol", transmission: "Auto", body: "SUV", color: "White", condition: "New", hp: 631, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800", category: "SUV", featured: false },
  { id: 28, name: "Mercedes-AMG G63", brand: "Mercedes", price: 165000, year: 2024, mileage: 2500, fuel: "Petrol", transmission: "Auto", body: "SUV", color: "Black", condition: "New", hp: 577, image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=800", category: "SUV", featured: true },
  { id: 29, name: "Tesla Model X Plaid", brand: "Tesla", price: 110000, year: 2024, mileage: 2000, fuel: "Electric", transmission: "Auto", body: "SUV", color: "Red", condition: "New", hp: 1020, image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800", category: "Electric", featured: false },
  { id: 30, name: "Pagani Huayra", brand: "Pagani", price: 2800000, year: 2023, mileage: 150, fuel: "Petrol", transmission: "Auto", body: "Coupe", color: "Carbon", condition: "New", hp: 720, image: "https://images.unsplash.com/photo-1612825173281-9a193378527e?w=800", category: "Hypercar", featured: true }
];

// Reusable navigation HTML
const navHTML = `
<nav class="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-amber-500/20">
  <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
    <a href="index.html" class="flex items-center gap-2 group">
      <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-amber-500/30">
        <svg class="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M5 11l1.5-4.5h11L19 11m-1.5 5a1.5 1.5 0 01-1.5-1.5 1.5 1.5 0 011.5-1.5 1.5 1.5 0 011.5 1.5 1.5 1.5 0 01-1.5 1.5m-11 0A1.5 1.5 0 015 14.5 1.5 1.5 0 016.5 13 1.5 1.5 0 018 14.5 1.5 1.5 0 016.5 16M18.92 6c-.2-.58-.76-1-1.42-1h-11c-.66 0-1.21.42-1.42 1L3 12v8a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-8l-2.08-6z"/></svg>
      </div>
      <span class="text-2xl font-bold tracking-tight text-white">VELOCITÉ<span class="text-amber-400">.</span></span>
    </a>
    <div class="hidden lg:flex items-center gap-8">
      <a href="index.html" class="nav-link text-white/80 hover:text-amber-400 transition-colors font-medium">Home</a>
      <a href="inventory.html" class="nav-link text-white/80 hover:text-amber-400 transition-colors font-medium">Inventory</a>
      <a href="services.html" class="nav-link text-white/80 hover:text-amber-400 transition-colors font-medium">Services</a>
      <a href="about.html" class="nav-link text-white/80 hover:text-amber-400 transition-colors font-medium">About</a>
      <a href="blog.html" class="nav-link text-white/80 hover:text-amber-400 transition-colors font-medium">Blog</a>
      <a href="contact.html" class="nav-link text-white/80 hover:text-amber-400 transition-colors font-medium">Contact</a>
    </div>
    <div class="flex items-center gap-3">
      <a href="login.html" class="hidden md:inline-flex px-5 py-2.5 text-white/80 hover:text-amber-400 font-medium transition-colors">Login</a>
      <a href="register.html" class="px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-600 text-black font-semibold hover:shadow-lg hover:shadow-amber-500/40 transition-all transform hover:-translate-y-0.5">Get Started</a>
      <button id="mobileMenuBtn" class="lg:hidden text-white p-2"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg></button>
    </div>
  </div>
  <div id="mobileMenu" class="lg:hidden hidden bg-black/95 border-t border-amber-500/20">
    <div class="px-6 py-4 flex flex-col gap-3">
      <a href="index.html" class="text-white/80 hover:text-amber-400 py-2">Home</a>
      <a href="inventory.html" class="text-white/80 hover:text-amber-400 py-2">Inventory</a>
      <a href="services.html" class="text-white/80 hover:text-amber-400 py-2">Services</a>
      <a href="about.html" class="text-white/80 hover:text-amber-400 py-2">About</a>
      <a href="blog.html" class="text-white/80 hover:text-amber-400 py-2">Blog</a>
      <a href="contact.html" class="text-white/80 hover:text-amber-400 py-2">Contact</a>
      <a href="login.html" class="text-white/80 hover:text-amber-400 py-2">Login</a>
    </div>
  </div>
</nav>`;

// Reusable footer HTML
const footerHTML = `
<footer class="bg-zinc-950 border-t border-amber-500/10 pt-20 pb-8">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12">
      <div>
        <div class="flex items-center gap-2 mb-4">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
            <svg class="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M5 11l1.5-4.5h11L19 11M18.92 6c-.2-.58-.76-1-1.42-1h-11c-.66 0-1.21.42-1.42 1L3 12v8a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-8l-2.08-6z"/></svg>
          </div>
          <span class="text-2xl font-bold text-white">VELOCITÉ<span class="text-amber-400">.</span></span>
        </div>
        <p class="text-white/60 leading-relaxed mb-4">Premium luxury automobiles for the discerning enthusiast. Drive your dreams home today.</p>
        <div class="flex gap-3">
          <a href="#" class="w-10 h-10 rounded-lg bg-white/5 hover:bg-amber-400 hover:text-black flex items-center justify-center text-white/60 transition-all"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7c4.7-.8 8.4-4.9 8.4-9.9z"/></svg></a>
          <a href="#" class="w-10 h-10 rounded-lg bg-white/5 hover:bg-amber-400 hover:text-black flex items-center justify-center text-white/60 transition-all"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.9.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.9.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.9-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.9-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2M12 0C8.7 0 8.3 0 7.1.1 5.8.1 5 .3 4.2.6c-.8.3-1.5.7-2.2 1.4C1.3 2.7.9 3.4.6 4.2.3 5 .1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.1.6 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.1-.3 2.9-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.1-.6-2.9-.3-.8-.7-1.5-1.4-2.2C21.3 1.3 20.6.9 19.8.6c-.8-.3-1.6-.5-2.9-.6C15.7 0 15.3 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2-2.8-6.2-6.2-6.2zm0 10.2c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm6.4-11.8c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4 1.4-.6 1.4-1.4-.6-1.4-1.4-1.4z"/></svg></a>
          <a href="#" class="w-10 h-10 rounded-lg bg-white/5 hover:bg-amber-400 hover:text-black flex items-center justify-center text-white/60 transition-all"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 01-1.93.07 4.28 4.28 0 004 2.98 8.521 8.521 0 01-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg></a>
        </div>
      </div>
      <div>
        <h4 class="text-white font-semibold mb-4">Quick Links</h4>
        <ul class="space-y-2">
          <li><a href="index.html" class="text-white/60 hover:text-amber-400 transition-colors">Home</a></li>
          <li><a href="inventory.html" class="text-white/60 hover:text-amber-400 transition-colors">Inventory</a></li>
          <li><a href="services.html" class="text-white/60 hover:text-amber-400 transition-colors">Services</a></li>
          <li><a href="about.html" class="text-white/60 hover:text-amber-400 transition-colors">About Us</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-white font-semibold mb-4">Categories</h4>
        <ul class="space-y-2">
          <li><a href="inventory.html" class="text-white/60 hover:text-amber-400 transition-colors">Supercars</a></li>
          <li><a href="inventory.html" class="text-white/60 hover:text-amber-400 transition-colors">Luxury Sedans</a></li>
          <li><a href="inventory.html" class="text-white/60 hover:text-amber-400 transition-colors">Electric Vehicles</a></li>
          <li><a href="inventory.html" class="text-white/60 hover:text-amber-400 transition-colors">SUVs</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-white font-semibold mb-4">Contact</h4>
        <ul class="space-y-3 text-white/60">
          <li class="flex items-start gap-2"><svg class="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg><span>Karachi, Pakistan</span></li>
          <li class="flex items-start gap-2"><svg class="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg><span>+92 347 7286878</span></li>
          <li class="flex items-start gap-2"><svg class="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg><span>info@velocite.com</span></li>
        </ul>
      </div>
    </div>
    <div class="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="text-white/40 text-sm">© 2026 Velocité. All rights reserved.</p>
      <div class="flex gap-6 text-sm">
        <a href="#" class="text-white/40 hover:text-amber-400">Privacy</a>
        <a href="#" class="text-white/40 hover:text-amber-400">Terms</a>
        <a href="#" class="text-white/40 hover:text-amber-400">Cookies</a>
      </div>
    </div>
  </div>
</footer>`;

// Inject nav and footer
document.addEventListener('DOMContentLoaded', () => {
  const navContainer = document.getElementById('nav-container');
  const footerContainer = document.getElementById('footer-container');
  if (navContainer) navContainer.innerHTML = navHTML;
  if (footerContainer) footerContainer.innerHTML = footerHTML;

  // Mobile menu toggle
  setTimeout(() => {
    const btn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileMenu');
    if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('hidden'));
  }, 100);
});

// Format price helper
const fmt = (n) => '$' + n.toLocaleString();
