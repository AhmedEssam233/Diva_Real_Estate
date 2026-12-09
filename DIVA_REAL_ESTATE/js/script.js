
// =====================================
// 1. PROPERTY SEARCH AND FILTER
// =====================================

// Get property search elements
const filterButton = document.getElementById("filter-button");
const resetButton = document.getElementById("reset-button");
const compoundFilter = document.getElementById("compound-filter");
const bedroomFilter = document.getElementById("bedroom-filter");
const resultsMessage = document.getElementById("search-results");

// Run property search only on the Properties page
if (
    filterButton &&
    resetButton &&
    compoundFilter &&
    bedroomFilter &&
    resultsMessage
) {

    // Filter properties when the Search button is clicked
    filterButton.addEventListener("click", function () {

        resetButton.style.display = "inline-block";

        const selectedCompound = compoundFilter.value;
        const selectedBedrooms = bedroomFilter.value;

        const compounds = document.querySelectorAll(".compound-properties");

        let resultsCount = 0;

        compounds.forEach(function (compound) {

            const compoundName = compound.dataset.compound;
            const cards = compound.querySelectorAll(".property-card");

            let hasVisibleCard = false;

            cards.forEach(function (card) {

                const bedrooms = card.dataset.bedrooms;

                const compoundMatches =
                    selectedCompound === "all" ||
                    selectedCompound === compoundName;

                const bedroomsMatch =
                    selectedBedrooms === "all" ||
                    selectedBedrooms === bedrooms;

                if (compoundMatches && bedroomsMatch) {
                    card.style.display = "block";
                    hasVisibleCard = true;
                    resultsCount++;
                } else {
                    card.style.display = "none";
                }

            });

            compound.style.display =
                hasVisibleCard ? "block" : "none";

        });

        // Show the number of matching properties
        if (resultsCount > 0) {
            resultsMessage.textContent =
                resultsCount + " property options found.";
        } else {
            resultsMessage.textContent =
                "No property options found. Try different filters.";
        }

    });

    // Reset all filters
    resetButton.addEventListener("click", function () {

        compoundFilter.value = "all";
        bedroomFilter.value = "all";

        const compounds = document.querySelectorAll(".compound-properties");

        compounds.forEach(function (compound) {

            compound.style.display = "block";

            const cards = compound.querySelectorAll(".property-card");

            cards.forEach(function (card) {
                card.style.display = "block";
            });

        });

        resetButton.style.display = "none";
        resultsMessage.textContent = "";

    });

}


// =====================================
// 2. BOOKING FORM VALIDATION
// =====================================

// Get the booking form
const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    const checkInInput = document.getElementById("check-in");
    const checkOutInput = document.getElementById("check-out");

    // Get today's date using the local time
    function getLocalDate() {

        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    // Add one day to a date
    function getNextDay(dateString) {

        const date = new Date(dateString + "T00:00:00");

        date.setDate(date.getDate() + 1);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    // Prevent selecting a past check-in date
    checkInInput.min = getLocalDate();

    // Set the minimum check-out date
    checkOutInput.min = getNextDay(checkInInput.value || getLocalDate());

    // Update check-out date when check-in changes
    checkInInput.addEventListener("change", function () {

        if (checkInInput.value) {

            checkOutInput.min = getNextDay(checkInInput.value);

            // Clear check-out if it is no longer valid
            if (
                checkOutInput.value &&
                checkOutInput.value <= checkInInput.value
            ) {
                checkOutInput.value = "";
            }

        }

    });

    // Validate the booking form before submission
    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const checkIn = checkInInput.value;
        const checkOut = checkOutInput.value;

        // Check that check-in is not in the past
        if (checkIn < getLocalDate()) {
            alert("Check-in date cannot be in the past.");
            return;
        }

        // Check that check-out is after check-in
        if (checkOut <= checkIn) {
            alert("Check-out date must be after check-in date.");
            return;
        }

        // Show a demo confirmation message
        alert(
            "Your booking request has been validated successfully. " +
            "Please contact DIVA REAL ESTATE to confirm availability."
        );

        // Clear the form after validation
        bookingForm.reset();

        // Restore the minimum dates after resetting
        checkInInput.min = getLocalDate();
        checkOutInput.min = getNextDay(getLocalDate());

    });

}
