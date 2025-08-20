// Google Apps Script Web App URL - Replace with your actual deployed web app URL
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyOdqOZr4wjKleQv5KLsqemZUdED2oDCEgmGk1ltZxqQZCTtqsPT1BnVkJy0CHgCDsA/exec"

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar")
  const progressBar = document.getElementById("progressBar")

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  // Progress bar
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
  const scrolled = (winScroll / height) * 100
  progressBar.style.width = scrolled + "%"
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault()

  const button = this.querySelector('button[type="submit"]')
  const originalText = button.innerHTML

  // Show loading state
  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'
  button.disabled = true

  // Get form data
  const formData = new FormData(this)
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    projectType: formData.get("projectType"),
    description: formData.get("description"),
    timestamp: new Date().toISOString(),
  }

  // Send to Google Sheets
  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then(() => {
      // Success feedback
      button.innerHTML = '<i class="fas fa-check"></i> Message Sent!'
      button.style.background = "#10b981"

      // Reset form after success
      setTimeout(() => {
        button.innerHTML = originalText
        button.disabled = false
        button.style.background = ""
        this.reset()

        // Show success message
        showNotification("Thank you! Your message has been sent successfully.", "success")
      }, 2000)
    })
    .catch((error) => {
      console.error("Error:", error)

      // Error feedback
      button.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error - Try Again'
      button.style.background = "#ef4444"

      setTimeout(() => {
        button.innerHTML = originalText
        button.disabled = false
        button.style.background = ""

        // Show error message
        showNotification("Sorry, there was an error sending your message. Please try again.", "error")
      }, 3000)
    })
})

function showNotification(message, type) {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.innerHTML = `
        <i class="fas ${type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="close-notification">
            <i class="fas fa-times"></i>
        </button>
    `

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "#10b981" : "#ef4444"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10001;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `

  // Add to page
  document.body.appendChild(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove()
    }
  }, 5000)
}

// Add CSS for notification animation
const style = document.createElement("style")
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .close-notification {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        margin-left: 0.5rem;
        opacity: 0.8;
        transition: opacity 0.2s;
    }
    
    .close-notification:hover {
        opacity: 1;
    }
`
document.head.appendChild(style)

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document.querySelectorAll(".skill-card, .project-card").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "all 0.6s ease"
  observer.observe(el)
})

// Typing effect for hero text
function typeWriter(element, text, speed = 100) {
  let i = 0
  element.innerHTML = ""

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }
  type()
}

// Initialize typing effect when page loads
window.addEventListener("load", () => {
  const heroTitle = document.querySelector(".hero h1")
  const originalText = heroTitle.textContent
  typeWriter(heroTitle, originalText, 80)
})

// Add hover effects to project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-15px) scale(1.02)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
  })
})

// Parallax effect for floating elements
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallax = document.querySelectorAll(".floating-element")

  parallax.forEach((element, index) => {
    const speed = 0.5 + index * 0.1
    element.style.transform = `translateY(${scrolled * speed}px)`
  })
})

// Skill bars animation
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress")
  skillBars.forEach((bar) => {
    const width = bar.getAttribute("data-width")
    bar.style.width = width + "%"
  })
}

// Trigger skill bar animation when skills section is visible
const skillsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateSkillBars()
        skillsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const skillsContainer = document.querySelector(".skills-container")
if (skillsContainer) {
  skillsObserver.observe(skillsContainer)
}

// Image modal functionality
function openImageModal(imageSrc, caption) {
  const modal = document.getElementById("imageModal")
  const modalImg = document.getElementById("modalImage")
  const modalCaption = document.getElementById("modalCaption")

  modal.style.display = "block"
  modalImg.src = imageSrc
  modalCaption.textContent = caption
  document.body.style.overflow = "hidden" // Prevent background scrolling
}

function closeImageModal() {
  const modal = document.getElementById("imageModal")
  modal.style.display = "none"
  document.body.style.overflow = "auto" // Restore scrolling
}

// Close modal when pressing Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImageModal()
  }
})
