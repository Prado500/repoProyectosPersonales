document.addEventListener("DOMContentLoaded", function () {

    //  Image hover effect (zoom in/out)
    document.querySelectorAll(".service img, .clinic img, .testimonial img").forEach(img => {
        img.addEventListener("mouseover", function () {
            this.style.transform = "scale(1.1)";
        });
        img.addEventListener("mouseleave", function () {
            this.style.transform = "scale(1)";
        });
    });

    // Tooltip interactivity for info icons
    document.querySelectorAll(".info-icon").forEach(icon => {
        icon.addEventListener("mouseover", function () {
            const tooltip = this.nextElementSibling;
            tooltip.style.opacity = "1";
            tooltip.style.visibility = "visible";
        });
        icon.addEventListener("mouseleave", function () {
            const tooltip = this.nextElementSibling;
            tooltip.style.opacity = "0";
            tooltip.style.visibility = "hidden";
        });
    });

    //  Modal functionality
    const modalOverlay = document.getElementById("modal-overlay");
    const closeModalButton = document.getElementById("close-modal");

    // Open modal when service image is clicked
    document.querySelectorAll(".service img").forEach(img => {
        img.addEventListener("click", function () {
            modalOverlay.style.display = "flex";
            modalOverlay.setAttribute("aria-hidden", "false");
            document.getElementById("user-name").focus(); // Accessibility focus
        });
    });

    // Close modal when X button is clicked
    closeModalButton.addEventListener("click", function () {
        closeModal();
    });

    // Close modal when clicking outside the modal content
    modalOverlay.addEventListener("click", function (event) {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });

    // Close modal when pressing the Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    function closeModal() {
        modalOverlay.style.display = "none";
        modalOverlay.setAttribute("aria-hidden", "true");
    }

    // Form validation accessibility feedback
    const submitButton = document.querySelector("#modal-content button[type='submit']");
    submitButton.addEventListener("click", function (event) {
        const requiredFields = document.querySelectorAll("#modal-content input[required]");
        let valid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                valid = false;
                field.setAttribute("aria-invalid", "true");
                field.focus();
            } else {
                field.removeAttribute("aria-invalid");
            }
        });

        if (!valid) {
            event.preventDefault();
            alert("Please complete all required fields before submitting.");
        } else {
            alert("Form submitted successfully! We will contact you soon.");
        }
    });

    // 🌟 Real-time validation for name fields (only letters allowed)
  const nameFields = [document.getElementById("user-name"), document.getElementById("user-lastname")];

  nameFields.forEach((field) => {
    // Create error message element
    const errorMessage = document.createElement("div");
    errorMessage.className = "input-error-message";
    errorMessage.textContent = "❗ Only names consisting of letters from (A-Z, a-z) are valid.";
    field.parentNode.insertBefore(errorMessage, field.nextSibling);

    // Add input event listener for real-time validation
    field.addEventListener("input", function () {
        const validNamePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\\s]+$/;
        if (!validNamePattern.test(field.value) && field.value.trim() !== "") {
            errorMessage.style.display = "block";
            field.style.borderColor = "red";
        } else {
            errorMessage.style.display = "none";
            field.style.borderColor = "#ccc";
        }
    });
});

const fontSizeSelector = document.getElementById("font-size-selector");
    const root = document.documentElement;

    if (fontSizeSelector) {
        //  Load stored font size (if available)
        const savedFontSize = localStorage.getItem("fontSize");
        if (savedFontSize) {
            root.style.fontSize = `${savedFontSize}%`;
            fontSizeSelector.value = savedFontSize;
        }

        //  Change font size dynamically
        fontSizeSelector.addEventListener("change", function () {
            const selectedSize = this.value;
            root.style.fontSize = `${selectedSize}%`;
            localStorage.setItem("fontSize", selectedSize); // Save the preference
        });
    }

    

});


