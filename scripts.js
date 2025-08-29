/* scripts.js - populates property data, handles filters, mortgage calc, contact form basics and mobile menu.
   No external libs required.
*/

document.addEventListener('DOMContentLoaded', () => {
  // year insert
  document.querySelectorAll('#year,#year2,#year3,#year4').forEach(el => el.textContent = new Date().getFullYear());

  // sample property data (6 listings)
  const properties = [
    {
      id:1, title:"Modern 3BR House, Lavington", price:9500000, location:"Nairobi", type:"House",
      desc:"Spacious 3-bedroom family house near schools and shopping.",
      img:"https://images.unsplash.com/photo-1560185127-6b0a7f8b43f6?w=1200&q=80&auto=format&fit=crop"
    },
    {
      id:2, title:"2BR Apartment, Westlands", price:5200000, location:"Nairobi", type:"Apartment",
      desc:"High-rise apartment with city views and balcony.",
      img:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80&auto=format&fit=crop"
    },
    {
      id:3, title:"Sea-side 4BR, Mombasa", price:12000000, location:"Mombasa", type:"House",
      desc:"Beachfront villa with modern finish and private garden.",
      img:"https://images.unsplash.com/photo-1505691723518-36a3f791e1d8?w=1200&q=80&auto=format&fit=crop"
    },
    {
      id:4, title:"Plot 0.5 acre, Nyeri", price:2500000, location:"Nyeri", type:"Plot",
      desc:"Scenic plot ideal for weekend home, near main road.",
      img:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80&auto=format&fit=crop"
    },
    {
      id:5, title:"Studio Apartment, Kisumu", price:1800000, location:"Kisumu", type:"Apartment",
      desc:"Compact studio, great for first-time buyers or rentals.",
      img:"https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=80&auto=format&fit=crop"
    },
    {
      id:6, title:"Luxury 5BR, Karen", price:22000000, location:"Nairobi", type:"House",
      desc:"Exclusive estate with pool, high-end finishes and security.",
      img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop"
    }
  ];

  // Render featured cards on homepage
  const featuredGrid = document.getElementById('featuredGrid');
  if(featuredGrid){
    // show first 6 (we have 6)
    properties.slice(0,6).forEach(p => {
      const card = createPropertyCard(p);
      featuredGrid.appendChild(card);
    });
  }

  // Properties page listing + filters
  const propertiesGrid = document.getElementById('propertiesGrid');
  if(propertiesGrid){
    function renderList(list){
      propertiesGrid.innerHTML = '';
      list.forEach(p => propertiesGrid.appendChild(createPropertyCard(p,true)));
    }
    renderList(properties);

    // filter logic
    const loc = document.getElementById('filter-location');
    const type = document.getElementById('filter-type');
    const price = document.getElementById('filter-price');
    const clearBtn = document.getElementById('filter-clear');

    function applyFilters(){
      let results = properties.slice();
      if(loc && loc.value) results = results.filter(r => r.location === loc.value);
      if(type && type.value) results = results.filter(r => r.type === type.value);
      if(price && price.value){
        const [min,max] = price.value.split('-').map(Number);
        results = results.filter(r => r.price >= min && r.price <= max);
      }
      renderList(results);
    }

    [loc,type,price].forEach(el => el && el.addEventListener('change', applyFilters));
    clearBtn && clearBtn.addEventListener('click', () => {
      if(loc) loc.value = '';
      if(type) type.value = '';
      if(price) price.value = '';
      renderList(properties);
    });
  }

  // create property card
  function createPropertyCard(p, showDetails = false){
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <div>
        <div class="price">KES ${numberWithCommas(p.price)}</div>
        <div class="meta">${p.location} • ${p.type}</div>
        <h3 style="margin:6px 0 8px">${p.title}</h3>
        <p style="margin:0 0 10px;color:var(--muted)">${p.desc}</p>
        <div>
          <a class="btn outline" href="contact.html">Contact Agent</a>
          <a class="btn primary" href="contact.html">Book Visit</a>
        </div>
      </div>
    `;
    return card;
  }

  // number helper
  function numberWithCommas(x){
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // Mortgage calculator
  const mcPrice = document.getElementById('mc-price');
  const mcDown = document.getElementById('mc-down');
  const mcYears = document.getElementById('mc-years');
  const mcRate = document.getElementById('mc-rate');
  const mcCalc = document.getElementById('mc-calc');

  function calcMortgage(){
    const P = Number(mcPrice.value) || 0;
    const downPct = Number(mcDown.value) || 0;
    const years = Number(mcYears.value) || 1;
    const r = (Number(mcRate.value) || 0) / 100 / 12;
    const loanAmount = P * (1 - downPct / 100);
    const n = years * 12;
    let monthly = 0;
    if (r === 0) monthly = loanAmount / n;
    else monthly = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthly * n;
    const totalInterest = total - loanAmount;

    document.getElementById('mc-month').textContent = 'KES ' + numberWithCommas(Math.round(monthly));
    document.getElementById('mc-total').textContent = 'KES ' + numberWithCommas(Math.round(total));
    document.getElementById('mc-interest').textContent = 'KES ' + numberWithCommas(Math.round(totalInterest));
  }

  if(mcCalc) mcCalc.addEventListener('click', calcMortgage);

  // contact form basic handler (demo: prevents real submission)
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // collect data (could be sent to API)
      const data = {
        name: document.getElementById('c-name').value,
        email: document.getElementById('c-email').value,
        phone: document.getElementById('c-phone').value,
        message: document.getElementById('c-message').value
      };
      alert('Thanks ' + data.name + '! Your message has been recorded. We will contact you at ' + data.phone);
      contactForm.reset();
    });
  }

  // Mobile menu toggles
  const t1 = document.getElementById('menuToggle');
  if(t1) t1.addEventListener('click', () => toggleNav(t1));
  const t2 = document.getElementById('menuToggle2');
  if(t2) t2.addEventListener('click', () => toggleNav(t2));
  const t3 = document.getElementById('menuToggle3');
  if(t3) t3.addEventListener('click', () => toggleNav(t3));
  const t4 = document.getElementById('menuToggle4');
  if(t4) t4.addEventListener('click', () => toggleNav(t4));

  function toggleNav(button){
    const nav = button.parentElement.querySelector('.nav');
    if(nav){
      if(nav.style.display === 'flex') nav.style.display = 'none';
      else nav.style.display = 'flex';
    }
  }

  // optional: auto-run a mortgage calc on load if fields exist
  if(document.getElementById('mc-month')) calcMortgage();
});
