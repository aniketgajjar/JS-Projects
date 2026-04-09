
  const toggle = document.getElementById("togglePassword");
  const passwordInput = document.querySelector('input[type="password"]');

  toggle.addEventListener("change", () => {
    if (toggle.checked) {
      passwordInput.type = "text";
    } else {
      passwordInput.type = "password";
    }
  });



  const form = document.getElementById("loginForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // page reload na ho

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Email format check using regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "" || password === "") {
      alert("Please fill all fields!");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Invalid email format!");
      return;
    }

    // Agar sab sahi hai:
    alert("✅ Login Successful!");
  });

  
  // Smooth Scroll
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      document.querySelector(targetId).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Active link change on scroll
  const sections = document.querySelectorAll('.page-section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 60) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
