const ads = [
  {
    title: "Data Science Intern",
    company: "TechNova AI",
    link: "#",
    image: "./image/DataScienceimg.jpg"
  },
  {
    title: "Financial Analyst",
    company: "FinCorp Solutions",
    link: "#",
    image: "./image/FinanceAnalystimg.jpg"
  },
  {
    title: "Digital Marketing Executive",
    company: "BrandBoost",
    link: "#",
    image: "./image/MarketingExecutiveimg.jpg"
  },
  {
    title: "Healthcare Data Officer",
    company: "MediLife Systems",
    link: "#",
    image: "./image/HealthCareimg.jpg"
  }
];

let index = 0;

function loadAd() {
  const adContainer = document.getElementById("adContainer");
  adContainer.innerHTML = `
    <div class="ad-card">
      <img src="${ads[index].image}" class="ad-img">
      <a href="${ads[index].link}">${ads[index].title}</a>
      <div class="ad-company">${ads[index].company}</div>
    </div>
  `;
  index = (index + 1) % ads.length;
}

loadAd();
setInterval(loadAd, 2000);


