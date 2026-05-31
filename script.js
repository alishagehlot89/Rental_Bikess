let slideIndex = 0;
let slides = [];

document.addEventListener('DOMContentLoaded', function() {
    slides = document.getElementsByClassName("slide");
    
    // Initialize first slide as active
    if (slides.length > 0) {
        slides[0].classList.add("active");
    }
    
    // Start slideshow
    startSlideshow();
});

function startSlideshow() {
    setTimeout(showNextSlide, 3000);
}

function showNextSlide() {
    // Remove active class from current slide
    if (slides[slideIndex]) {
        slides[slideIndex].classList.remove("active");
    }
    
    // Move to next slide
    slideIndex++;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }
    
    // Add active class to next slide
    if (slides[slideIndex]) {
        slides[slideIndex].classList.add("active");
    }
    
    // Continue loop
    setTimeout(showNextSlide, 3000);
}

function calculateDuration() {
    const pickup = new Date(document.getElementById("pickupDate").value);
    const drop = new Date(document.getElementById("dropDate").value);
    const durationText = document.getElementById("duration");

    if (pickup && drop && drop > pickup) {
        const diff = drop - pickup;
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

        // Store search data in sessionStorage
        const searchData = {
            pickupDate: pickup.toISOString(),
            dropDate: drop.toISOString(),
            duration: days
        };
        sessionStorage.setItem('searchData', JSON.stringify(searchData));

        // Redirect to results page
        window.location.href = 'results.html';
    } else {
        durationText.textContent = "Please select valid dates!";
    }
}

function showAvailability(days) {
    const availabilitySection = document.getElementById("availability");
    const vehicleList = document.getElementById("vehicleList");
    
    // Assume vehicles are always available for simplicity
    const vehicles = [
        { name: "Bike", price: 800 },
        { name: "Scooter", price: 500 },
        { name: "Electric Scooter", price: 700 },
        { name: "Activa", price: 500 }
    ];
    
    vehicleList.innerHTML = "";
    vehicles.forEach(vehicle => {
        const totalPrice = vehicle.price * days;
        vehicleList.innerHTML += `
            <div class="vehicle-item">
                <h3>${vehicle.name}</h3>
                <p>₹${totalPrice}</p>
                <p>Petrol will be filled by customer only.</p>
            </div>
        `;
    });
    
    availabilitySection.style.display = "block";
}

function showBookingForm() {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const nameInput = document.getElementById("name");
    const contactInput = document.getElementById("contact");
    const emailInput = document.getElementById("email");
    const ageInput = document.getElementById("age");
    
    if (loggedInUser) {
        // Pre-fill form with user data
        nameInput.value = loggedInUser.name;
        contactInput.value = loggedInUser.contact;
        emailInput.value = loggedInUser.email;
        ageInput.value = loggedInUser.age;
        
        // Make inputs readonly
        nameInput.readOnly = true;
        contactInput.readOnly = true;
        emailInput.readOnly = true;
        ageInput.readOnly = true;
    } else {
        // Clear and make editable
        nameInput.value = "";
        contactInput.value = "";
        emailInput.value = "";
        ageInput.value = "";
        
        nameInput.readOnly = false;
        contactInput.readOnly = false;
        emailInput.readOnly = false;
        ageInput.readOnly = false;
    }
    document.getElementById("bookingModal").style.display = "block";
}

function closeBookingForm() {
    document.getElementById("bookingModal").style.display = "none";
}

function proceedToPayment() {
    // Validate form
    const name = document.getElementById("name").value;
    const contact = document.getElementById("contact").value;
    const email = document.getElementById("email").value;
    const age = document.getElementById("age").value;
    
    if (name && contact && email && age) {
        closeBookingForm();
        document.getElementById("paymentModal").style.display = "block";
    } else {
        alert("Please fill all fields");
    }
}

function closePaymentModal() {
    document.getElementById("paymentModal").style.display = "none";
}

function processPayment(method) {
    alert(`Payment via ${method} processed successfully! Booking confirmed.`);
    closePaymentModal();
}

function loadSearchResults() {
    const searchData = JSON.parse(sessionStorage.getItem('searchData'));
    if (!searchData) {
        window.location.href = 'index.html';
        return;
    }

    const pickupDate = new Date(searchData.pickupDate);
    const dropDate = new Date(searchData.dropDate);
    const days = searchData.duration;

    // Update search info
    document.getElementById('searchInfo').textContent =
        `Pickup: ${pickupDate.toLocaleDateString()} | Drop: ${dropDate.toLocaleDateString()} | Duration: ${days} day(s)`;

    // Show available vehicles
    showAvailableVehicles(days);
}

function showAvailableVehicles(days) {
    const vehiclesGrid = document.getElementById('vehiclesGrid');
    const vehicles = [
        { name: "Bike", price: 800, icon: "fas fa-motorcycle" },
        { name: "Scooter", price: 500, icon: "fas fa-motorcycle" },
        { name: "Electric Scooter", price: 700, icon: "fas fa-bolt" },
        { name: "Activa", price: 500, icon: "fas fa-motorcycle" }
    ];

    vehiclesGrid.innerHTML = '';
    vehicles.forEach(vehicle => {
        const totalPrice = vehicle.price * days;
        vehiclesGrid.innerHTML += `
            <div class="vehicle-card">
                <div class="vehicle-image">
                    <i class="${vehicle.icon}"></i>
                </div>
                <div class="vehicle-info">
                    <h3>${vehicle.name}</h3>
                    <p class="price">₹${totalPrice} for ${days} day(s)</p>
                    <p class="note">Petrol will be filled by customer only.</p>
                    <button onclick="bookVehicle('${vehicle.name}', ${totalPrice})" class="book-btn">Book Now</button>
                </div>
            </div>
        `;
    });
}

function bookVehicle(vehicleName, totalPrice) {
    // Store booking data
    const searchData = JSON.parse(sessionStorage.getItem('searchData'));
    const bookingData = {
        ...searchData,
        vehicleName,
        totalPrice
    };
    sessionStorage.setItem('bookingData', JSON.stringify(bookingData));

    // Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
        // Pre-fill booking form
        document.getElementById('bookName').value = loggedInUser.name;
        document.getElementById('bookContact').value = loggedInUser.contact;
        document.getElementById('bookEmail').value = loggedInUser.email;
        document.getElementById('bookAge').value = loggedInUser.age;
    }

    document.getElementById('bookingModal').style.display = 'block';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

function proceedToPayment() {
    const name = document.getElementById('bookName').value;
    const contact = document.getElementById('bookContact').value;
    const email = document.getElementById('bookEmail').value;
    const age = document.getElementById('bookAge').value;

    if (name && contact && email && age) {
        // Store user data if not logged in
        const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
        if (!loggedInUser) {
            const userData = { name, contact, email, age };
            localStorage.setItem("lastBookingUser", JSON.stringify(userData));
        }

        closeBookingModal();
        document.getElementById('paymentModal').style.display = 'block';
    } else {
        alert("Please fill all fields");
    }
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

function processPayment(method) {
    alert(`Payment via ${method} processed successfully! Booking confirmed.`);
    closePaymentModal();

    // Save booking to user's history if logged in
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const bookingData = JSON.parse(sessionStorage.getItem('bookingData'));

    if (loggedInUser && bookingData) {
        const bookings = JSON.parse(localStorage.getItem(`bookings_${loggedInUser.email}`) || '[]');
        const payment = {
            id: Date.now(),
            ...bookingData,
            paymentMethod: method,
            status: 'completed',
            date: new Date().toISOString()
        };
        bookings.push(payment);
        localStorage.setItem(`bookings_${loggedInUser.email}`, JSON.stringify(bookings));
    }

    // Redirect to home or dashboard
    setTimeout(() => {
        if (loggedInUser) {
            window.location.href = 'login.html';
        } else {
            window.location.href = 'index.html';
        }
    }, 2000);
}

function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    
    // Simple login check (in real app, this would be server-side)
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        alert("Login successful!");
        // Store logged in user
        localStorage.setItem("loggedInUser", JSON.stringify(user));
    } else {
        alert("Invalid credentials");
    }
}

function showRegisterForm() {
    document.getElementById("registerModal").style.display = "block";
}

function showRegister() {
    showRegisterForm();
}

function closeRegisterModal() {
    document.getElementById("registerModal").style.display = "none";
}

function registerUser() {
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const contact = document.getElementById("regContact").value.trim();
    const age = document.getElementById("regAge").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;

    if (!name || !email || !contact || !age || !password || !confirmPassword) {
        alert("Please fill all registration fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const existingUser = users.find(u => u.email === email || u.contact === contact);
    if (existingUser) {
        alert("An account with this email or contact already exists.");
        return;
    }

    const newUser = {
        name,
        email,
        contact,
        age,
        password
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created successfully! Please sign in.");
    closeRegisterModal();
    document.getElementById("loginEmail").value = email;
    document.getElementById("loginPassword").value = "";
}

function recoverCredentials() {
    const searchValue = prompt("Enter your registered email or contact number:");
    if (!searchValue) return;

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === searchValue.trim() || u.contact === searchValue.trim());
    if (!user) {
        alert("No account found with that email or contact number.");
        return;
    }

    alert(
        `Account found!\nName: ${user.name}\nEmail: ${user.email}\nPassword: ${user.password}`
    );
}

function checkPasswordStrength() {
    const password = document.getElementById("regPassword").value;
    const strengthFill = document.getElementById("strengthFill");
    const strengthText = document.getElementById("strengthText");
    
    let strength = 0;
    let feedback = [];
    
    if (password.length >= 8) strength++;
    else feedback.push("At least 8 characters");
    
    if (/[a-z]/.test(password)) strength++;
    else feedback.push("Lowercase letter");
    
    if (/[A-Z]/.test(password)) strength++;
    else feedback.push("Uppercase letter");
    
    if (/[0-9]/.test(password)) strength++;
    else feedback.push("Number");
    
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    else feedback.push("Special character");
    
    const colors = ['#dc3545', '#ffc107', '#fd7e14', '#20c997', '#28a745'];
    const texts = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    
    strengthFill.style.width = (strength * 20) + '%';
    strengthFill.style.backgroundColor = colors[strength - 1] || colors[0];
    strengthText.textContent = strength === 0 ? 'Password strength' : texts[strength - 1];
}

function switchToLogin() {
    closeRegisterModal();
}

function showDashboard(user) {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('dashboardSection').style.display = 'block';
    document.getElementById('userName').textContent = user.name;

    loadUserBookings(user.email);
    loadUserPayments(user.email);
}

function loadUserBookings(email) {
    const bookings = JSON.parse(localStorage.getItem(`bookings_${email}`) || '[]');
    const bookingsList = document.getElementById('bookingsList');

    if (bookings.length === 0) {
        bookingsList.innerHTML = '<p class="no-data">No bookings found</p>';
        return;
    }

    bookingsList.innerHTML = '';
    bookings.forEach(booking => {
        const pickupDate = new Date(booking.pickupDate).toLocaleDateString();
        const dropDate = new Date(booking.dropDate).toLocaleDateString();

        bookingsList.innerHTML += `
            <div class="booking-item">
                <div class="booking-header">
                    <h4>${booking.vehicleName}</h4>
                    <span class="booking-status status-${booking.status}">${booking.status}</span>
                </div>
                <div class="booking-details">
                    <p><i class="fas fa-calendar"></i> ${pickupDate} - ${dropDate}</p>
                    <p><i class="fas fa-clock"></i> ${booking.duration} day(s)</p>
                    <p><i class="fas fa-rupee-sign"></i> ${booking.totalPrice}</p>
                </div>
            </div>
        `;
    });
}

function loadUserPayments(email) {
    const bookings = JSON.parse(localStorage.getItem(`bookings_${email}`) || '[]');
    const paymentsList = document.getElementById('paymentsList');

    if (bookings.length === 0) {
        paymentsList.innerHTML = '<p class="no-data">No payment history</p>';
        return;
    }

    paymentsList.innerHTML = '';
    bookings.forEach(booking => {
        const paymentDate = new Date(booking.date).toLocaleDateString();

        paymentsList.innerHTML += `
            <div class="payment-item">
                <div class="payment-header">
                    <h4>${booking.vehicleName}</h4>
                    <span class="payment-method">${booking.paymentMethod}</span>
                </div>
                <div class="payment-details">
                    <p><i class="fas fa-calendar"></i> ${paymentDate}</p>
                    <p><i class="fas fa-rupee-sign"></i> ${booking.totalPrice}</p>
                    <span class="payment-status status-completed">Completed</span>
                </div>
            </div>
        `;
    });
}

function logoutUser() {
    localStorage.removeItem('loggedInUser');
    location.reload();
}

// Chatbot Functions
function openChatbot() {
    if (window.watsonAssistantChatInstance) {
        if (typeof window.watsonAssistantChatInstance.open === 'function') {
            window.watsonAssistantChatInstance.open();
        } else if (typeof window.watsonAssistantChatInstance.show === 'function') {
            window.watsonAssistantChatInstance.show();
        }
        return;
    }

    if (window.WatsonAssistantChat) {
        window.watsonAssistantChatInstance = new window.WatsonAssistantChat(window.watsonAssistantChatOptions);
        if (typeof window.watsonAssistantChatInstance.open === 'function') {
            window.watsonAssistantChatInstance.open();
        } else if (typeof window.watsonAssistantChatInstance.show === 'function') {
            window.watsonAssistantChatInstance.show();
        }
        return;
    }

    const chatWindow = document.getElementById('localChatWindow');
    if (chatWindow) {
        chatWindow.style.display = 'flex';
        const input = document.getElementById('localChatInput');
        if (input) input.focus();
        return;
    }

    alert('Chat support is currently loading. Our support email is support@rentalbikes.com');
}

function closeLocalChat() {
    const chatWindow = document.getElementById('localChatWindow');
    if (chatWindow) {
        chatWindow.style.display = 'none';
    }
}

function addLocalChatMessage(message, type) {
    const chatBody = document.getElementById('localChatBody');
    if (!chatBody) return;
    const messageEl = document.createElement('div');
    messageEl.className = 'local-chat-message ' + type;
    messageEl.textContent = message;
    chatBody.appendChild(messageEl);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function sendLocalChatMessage() {
    const input = document.getElementById('localChatInput');
    if (!input || !input.value.trim()) return;

    const message = input.value.trim();
    addLocalChatMessage(message, 'user');
    input.value = '';

    setTimeout(function() {
        addLocalChatMessage('Thank you! Our team will get back to you shortly.', 'bot');
    }, 600);
}

function showProfile() {
    alert('Profile update feature coming soon!');
}

