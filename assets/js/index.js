// ^ Write your JavaScript code here    
var themeBtn = document.getElementById('theme-toggle-button');
var navLinks = document.querySelectorAll('.nav-links a');
var sections = document.querySelectorAll('section');
var navLinks = document.querySelectorAll('.nav-links a');
var sections = document.querySelectorAll('section');
var scrollTopBtn = document.getElementById('scroll-top');


if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark');
}else {
    document.documentElement.classList.remove('dark');
}

themeBtn.addEventListener('click', function() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');  
});


window.addEventListener('scroll', function() {

}
);



window.addEventListener('scroll', function() {
    var scrollPos = window.pageYOffset || document.documentElement.scrollTop;

    for (var i = 0; i < sections.length; i++) {
        var section = sections[i];
        var sectionTop = section.offsetTop - 150; // Navbar height offset
        var sectionHeight = section.offsetHeight;
        var sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            // remove active from all links
            for (var j = 0; j < navLinks.length; j++) {
                navLinks[j].classList.remove('active');
            }
            // active to the current link
            var activeLink = document.querySelector('.nav-links a[href="#' + sectionId + '"]');
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }
});



window.addEventListener('scroll', function() {
    if (window.pageYOffset > 500) {
     
        scrollTopBtn.classList.add('opacity-100', 'visible');
        scrollTopBtn.classList.remove('opacity-0', 'invisible');
    } else {
   
        scrollTopBtn.classList.add('opacity-0', 'invisible');
        scrollTopBtn.classList.remove('opacity-100', 'visible');
    }
});

scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});// --- 1. Projects Array ---
var projects = [
    {
        title: "ContactHub (Modern CRUD)",
        description: "Modern CRUD system for contact management with advanced UI/UX and seamless experience.",
        image: "assets/imgs/Contact_Hub.png",
        category: "web",
        categoryText: "CRUD App",
        tags: ["JavaScript", "Bootstrap"],
        github: "https://github.com/OmarSoliman07/Contact-Hub",
        live: "https://contact-hub-six.vercel.app/"
    },
    {
        title: "Route E-Commerce",
        description: "Comprehensive store built with React, Context API, and React Query for state management.",
        image: "assets/imgs/Fresh_Cart.png",
        category: "e-commerce",
        categoryText: "E-Commerce",
        tags: ["React.js", "Tailwind"],
        github: "https://github.com/OmarSoliman07/Route-E-Commerce-React",
        live: "https://route-e-commerce-react.vercel.app/"
    },
    {
        title: "Weather Dashboard",
        description: "Real-time weather tracking application using integration with external weather APIs.",
        image: "assets/imgs/Weather_Website.png",
        category: "weather Website",
        categoryText: "Web App",
        tags: ["API Handling", "JavaScript"],
        github: "https://github.com/OmarSoliman07/Weather-Website-Route-Assignment-",
        live: "https://omarsoliman07.github.io/Weather-Website-Route-Assignment-/"
    }
];

// --- 2. function to render portfolio items ---
function renderPortfolio(filter) {
    var grid = document.getElementById('portfolio-grid');
    var html = "";

    for (var i = 0; i < projects.length; i++) {
        var p = projects[i];
        if (filter !== 'all' && p.category !== filter) continue;

        // build tags HTML
        var tags = "";
        for (var j = 0; j < p.tags.length; j++) {
            tags +=
                '<span style="' +
                    'background:#0f172a;' +
                    'color:#94a3b8;' +
                    'border:1px solid rgba(148,163,184,0.15);' +
                    'padding:5px 12px;' +
                    'border-radius:8px;' +
                    'font-size:11px;' +
                    'font-weight:700;' +
                '">' + p.tags[j] + '</span>';
        }

        html +=
        '<div class="portfolio-item" style="' +
            'background:#1d293d;' +
            'border-radius:24px;' +
            'overflow:hidden;' +
            'border:1px solid rgba(148,163,184,0.15);' +
            'transition:transform 0.3s ease, box-shadow 0.3s ease;' +
        '" onmouseenter="this.style.transform=\'translateY(-10px)\';this.style.boxShadow=\'0 40px 70px -12px rgba(99,102,241,0.25)\'" ' +
           'onmouseleave="this.style.transform=\'translateY(0)\';this.style.boxShadow=\'0 25px 50px -12px rgba(0,0,0,0.5)\'">' +

            // img area
            '<div style="height:220px;overflow:hidden;position:relative;background:#0d1526;">' +
                '<img src="' + p.image + '" alt="' + p.title + '" ' +
                    'style="width:100%;height:100%;object-fit:cover;transition:transform 0.5s ease;" ' +
                    'onmouseenter="this.style.transform=\'scale(1.08)\'" ' +
                    'onmouseleave="this.style.transform=\'scale(1)\'" />' +
                '<div style="position:absolute;inset:0;background:linear-gradient(to top,#1d293d 0%,transparent 60%);pointer-events:none;"></div>' +
            '</div>' +

            // card content
            '<div style="padding:28px;display:flex;flex-direction:column;gap:14px;">' +

                // icons + category
                '<div style="display:flex;align-items:center;justify-content:space-between;">' +
                    '<div style="display:flex;gap:10px;">' +
                        '<a href="' + p.github + '" target="_blank" style="' +
                            'width:40px;height:40px;display:flex;align-items:center;justify-content:center;' +
                            'background:#0f172a;border-radius:12px;color:#cbd5e1;font-size:15px;' +
                            'border:1px solid rgba(148,163,184,0.2);text-decoration:none;' +
                            'transition:background 0.2s,color 0.2s;' +
                        '" onmouseenter="this.style.background=\'#6366f1\';this.style.color=\'#fff\'" ' +
                           'onmouseleave="this.style.background=\'#0f172a\';this.style.color=\'#cbd5e1\'">' +
                            '<i class="fa-brands fa-github"></i>' +
                        '</a>' +
                        '<a href="' + p.live + '" target="_blank" style="' +
                            'width:40px;height:40px;display:flex;align-items:center;justify-content:center;' +
                            'background:#0f172a;border-radius:12px;color:#cbd5e1;font-size:15px;' +
                            'border:1px solid rgba(148,163,184,0.2);text-decoration:none;' +
                            'transition:background 0.2s,color 0.2s;' +
                        '" onmouseenter="this.style.background=\'#6366f1\';this.style.color=\'#fff\'" ' +
                           'onmouseleave="this.style.background=\'#0f172a\';this.style.color=\'#cbd5e1\'">' +
                            '<i class="fa-solid fa-eye"></i>' +
                        '</a>' +
                    '</div>' +
                    '<span style="' +
                        'padding:5px 14px;border-radius:999px;font-size:11px;font-weight:700;' +
                        'letter-spacing:0.06em;text-transform:uppercase;' +
                        'background:rgba(99,102,241,0.12);color:#6366f1;' +
                        'border:1px solid rgba(99,102,241,0.25);' +
                    '">' + p.categoryText + '</span>' +
                '</div>' +

                // title
                '<h3 style="font-size:20px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;line-height:1.25;">' +
                    p.title +
                '</h3>' +

                // description
                '<p style="font-size:13.5px;color:#94a3b8;line-height:1.7;font-weight:400;">' +
                    p.description +
                '</p>' +

                // Tags
                '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;">' +
                    tags +
                '</div>' +

            '</div>' +
        '</div>';
    }

    grid.innerHTML = html;
}

// --- 5. Initial Call ---
document.addEventListener('DOMContentLoaded', function() {
    renderPortfolio('all');
    if (localStorage.getItem('theme') === 'light') document.documentElement.classList.remove('dark');
});

// Filter Buttons Click
var filterBtns = document.querySelectorAll('.portfolio-filter');
for (var k = 0; k < filterBtns.length; k++) {
    filterBtns[k].addEventListener('click', function() {
        for (var n = 0; n < filterBtns.length; n++) filterBtns[n].classList.remove('active', 'bg-primary', 'text-white');
        this.classList.add('active', 'bg-primary', 'text-white');
        renderPortfolio(this.getAttribute('data-filter'));
    });
}

scrollTop.addEventListener('click', function() { window.scrollTo({ top: 0, behavior: 'smooth' }); });