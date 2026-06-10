@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

* { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
html { scroll-behavior: smooth; }

:root {
  --kijani: #2e7d32;
  --kijani-giza: #1b5e20;
  --njano: #ffc107;
  --cream: #fff8e1;
  --nyeupe: #ffffff;
}

body { background: #f9f9f9; color: #333; line-height: 1.7; }

/* Navbar */
nav {
  display: flex; justify-content: space-between; align-items: center;
  padding: 20px 8%; background: var(--nyeupe);
  box-shadow: 0 2px 10px rgba(0,0,0,0.1); position: sticky; top: 0; z-index: 100;
}
.logo { color: var(--kijani); font-size: 1.5rem; }
nav ul { list-style: none; display: flex; gap: 30px; }
nav a { text-decoration: none; color: #333; font-weight: 600; transition: 0.3s; }
nav a:hover { color: var(--kijani); }

/* Hero */
.hero {
  display: grid; grid-template-columns: 1fr 1fr; gap: 40px;
  padding: 80px 8%; background: linear-gradient(135deg, var(--cream) 0%, var(--nyeupe) 100%);
  align-items: center;
}
.hero-content h1 { font-size: 3rem; color: var(--kijani-giza); margin-bottom: 20px; }
.hero-content p { font-size: 1.2rem; margin-bottom: 30px; }
.btn {
  padding: 15px 30px; border-radius: 50px; border: none;
  font-weight: 600; cursor: pointer; text-decoration: none;
  display: inline-block; margin-right: 10px; transition: 0.3s;
}
.btn-yellow { background: var(--njano); color: #000; }
.btn-yellow:hover { transform: translateY(-3px); box-shadow: 0 5px 15px rgba(255,193,7,0.4); }
.btn-outline { border: 2px solid var(--kijani); color: var(--kijani); background: transparent; }
.hero-img img { width: 100%; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); }

/* Section */
section { padding: 80px 8%; }
section h2 { text-align: center; color: var(--kijani-giza); font-size: 2.5rem; margin-bottom: 50px; }

/* Gallery */
.picha-kubwa {
  max-width: 900px; margin: 0 auto 40px;
  border-radius: 20px; overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.15);
}
.picha-kubwa img { width: 100%; height: 500px; object-fit: cover; }
.picha-kubwa p { padding: 25px; background: var(--kijani); color: white; font-size: 1.2rem; text-align: center; }
.picha-ndogo { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 900px; margin: auto; }
.thumb {
  border-radius: 15px; overflow: hidden; cursor: pointer;
  border: 4px solid transparent; transition: 0.3s; background: white;
}
.thumb img { width: 100%; height: 180px; object-fit: cover; }
.thumb span { display: block; padding: 12px; text-align: center; font-weight: 600; }
.thumb.active { border-color: var(--njano); transform: scale(1.05); }

/* Bei Cards */
.bei-section { background: var(--cream); }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; max-width: 1100px; margin: auto; }
.card {
  background: var(--nyeupe); padding: 40px 30px; border-radius: 20px;
  text-align: center; box-shadow: 0 5px 20px rgba(0,0,0,0.08);
  position: relative; transition: 0.3s;
}
.card:hover { transform: translateY(-10px); }
.card.featured { border: 3px solid var(--njano); }
.badge {
  position: absolute; top: -15px; left: 50%; transform: translateX(-50%);
  background: var(--njano); padding: 5px 20px; border-radius: 20px; font-weight: 700;
}
.card h3 { color: var(--kijani); font-size: 1.5rem; margin-bottom: 15px; }
.price { font-size: 2.5rem; color: var(--kijani-giza); font-weight: 700; margin: 20px 0; }
.card button {
  background: var(--kijani); color: white; padding: 12px 25px;
  border: none; border-radius: 50px; cursor: pointer; margin-top: 15px; width: 100%;
}

/* Elimu */
.elimu { background: var(--nyeupe); }
.articles { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; max-width: 1100px; margin: auto; }
article {
  background: var(--cream); padding: 30px; border-radius: 15px;
  cursor: pointer; border-left: 5px solid var(--kijani); transition: 0.3s;
}
article:hover { background: var(--njano); transform: translateX(10px); }

footer { background: var(--kijani-giza); color: white; text-align: center; padding: 40px 20px; }

@media(max-width: 900px) {
 .hero { grid-template-columns: 1fr; text-align: center; }
 .hero-content h1 { font-size: 2rem; }
  nav ul { display: none; }
 .picha-ndogo { grid-template-columns: 1fr; }
}