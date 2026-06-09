// Slide Management
const slides = document.querySelectorAll(".slide");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const progressBar = document.getElementById("progressBar");

let currentSlide = 0;
const totalSlides = slides.length;
const userData = {};

// Initialize
initialize();

function initialize() {
    updateProgress();
}

function updateProgress() {
    const progress = ((currentSlide + 1) / totalSlides) * 100;
    progressBar.style.width = progress + "%";
}

function goToSlide(n) {
    // Validate current slide before moving
    if (n > currentSlide && !isSlideValid(currentSlide)) {
        alert("Please fill in the required fields");
        return;
    }

    // Hide current slide
    slides[currentSlide].classList.remove("active");

    // Update position
    currentSlide = n;

    // Show new slide
    slides[currentSlide].classList.add("active");

    // Update UI
    updateProgress();
    updateButtons();
    window.scrollTo(0, 0);
}

function updateButtons() {
    // Update previous button
    prevBtn.disabled = currentSlide === 0;

    // Update next button
    if (currentSlide === totalSlides - 1) {
        nextBtn.textContent = "Complete";
        nextBtn.classList.remove("btn-primary");
        nextBtn.classList.add("btn-success");
    } else {
        nextBtn.textContent = "Next";
        nextBtn.classList.remove("btn-success");
        nextBtn.classList.add("btn-primary");
    }
}

function isSlideValid(slideIndex) {
    if (slideIndex === 0) return true; // Welcome slide

    if (slideIndex === 1) {
        // Profile slide validation
        const name = document.getElementById("name").value.trim();
        const age = document.getElementById("age").value.trim();
        const email = document.getElementById("email").value.trim();
        return name && age && email;
    }

    if (slideIndex === 2) {
        // Fitness level validation
        return document.getElementById("fitnessLevel").value !== "";
    }

    if (slideIndex === 3) {
        // Goals validation (optional, at least one)
        const checkboxes = document.querySelectorAll('input[name="goals"]:checked');
        return checkboxes.length > 0;
    }

    if (slideIndex === 4) {
        // Preferences validation
        const frequency = document.getElementById("frequency").value;
        const time = document.getElementById("time").value;
        return frequency && time;
    }

    return true;
}

function collectUserData() {
    // Profile data
    userData.name = document.getElementById("name").value;
    userData.age = document.getElementById("age").value;
    userData.email = document.getElementById("email").value;

    // Fitness level
    userData.fitnessLevel = document.getElementById("fitnessLevel").value;

    // Goals
    const selectedGoals = Array.from(
        document.querySelectorAll('input[name="goals"]:checked')
    ).map(checkbox => checkbox.value);
    userData.goals = selectedGoals;

    // Preferences
    userData.frequency = document.getElementById("frequency").value;
    userData.time = document.getElementById("time").value;

    // Notifications
    userData.pushNotif = document.getElementById("pushNotif").checked;
    userData.emailNotif = document.getElementById("emailNotif").checked;

    console.log("User Data:", userData);
    return userData;
}

function completeOnboarding() {
    collectUserData();
    // Here you would typically send data to backend
    setTimeout(() => {
        alert(`Welcome, ${userData.name}! Your profile is set up. 🎉`);
        // In a real app, redirect to dashboard or main app
    }, 500);
}

// Event Listeners
nextBtn.addEventListener("click", () => {
    if (currentSlide === totalSlides - 1) {
        completeOnboarding();
    } else {
        goToSlide(currentSlide + 1);
    }
});

prevBtn.addEventListener("click", () => {
    if (currentSlide > 0) {
        goToSlide(currentSlide - 1);
    }
});

// Fitness level selection
document.querySelectorAll(".option-card").forEach(card => {
    card.addEventListener("click", () => {
        // Remove previous selection
        document.querySelectorAll(".option-card").forEach(c => c.classList.remove("selected"));
        // Select clicked card
        card.classList.add("selected");
        document.getElementById("fitnessLevel").value = card.dataset.level;
    });
});

// Add custom CSS for success button
const style = document.createElement("style");
style.textContent = `
.btn-success {
    background: linear-gradient(135deg, #10b981, #059669) !important;
}

.btn-success:hover {
    box-shadow: 0 10px 20px rgba(16, 185, 129, 0.3) !important;
}
`;
document.head.appendChild(style);

// Initialize first view
updateButtons();