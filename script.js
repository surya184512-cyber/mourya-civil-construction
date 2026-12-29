
/* ==================================
   MOURYA CONSTRUCTION WEBSITE
   COMPLETE GALLERY + SERVICES JS
================================== */




/* ==================================
   1. GALLERY PHOTO DATA
================================== */

const projectPhotos = {

   
residential: {
    title: "Residential Construction",
    photos: [
        "./house.jpg",
        "./house1.jpg.webp",
        "./house2.jpg.webp",
        "./house3.jpg.webp"
    ]
},


    commercial: {
        title: "Commercial Construction",
        photos: [
            "./building.jpg",
            "./building1.jpg",
            "./building2.jpg",
            "./building3.jpg"
        ]
    },

   
interior: {
    title: "Interior Work",
    photos: [
        "./interior.jpg",
        "./interior1.jpg.webp",
        "./interior2.jpg.webp",
        "./interior3.jpg.webp"
    ]
},

    renovation: {
        title: "Renovation Work",
        photos: [
            "./renovation.jpg",
            "./reno1.jpg.jpeg",
            "./reno2.jpg.jpeg",
            "./reno3.jpg.jpeg"
        ]
    }

};




/* ==================================
   2. OPEN GALLERY
================================== */

function openGallery(category) {

    const data = projectPhotos[category];

    if (!data) return;

    const gallery = document.getElementById("gallery");
    const related = document.getElementById("relatedGallery");
    const title = document.getElementById("galleryTitle");
    const container = document.getElementById("galleryPhotos");

    if (!gallery || !related || !title || !container) {
        console.error("Gallery HTML elements not found!");
        return;
    }

    gallery.style.display = "none";
    related.style.display = "block";

    title.innerText = data.title;
    container.innerHTML = "";

    data.photos.forEach(photo => {

        const img = document.createElement("img");

        img.src = photo;
        img.alt = data.title;

        img.onerror = function() {
            console.error("Photo not found: " + photo);
            this.alt = "Photo not found: " + photo;
        };

        img.onclick = function() {
            openImage(this.src);
        };

        container.appendChild(img);

    });

    related.scrollIntoView({ behavior: "smooth" });
}


/* ==================================
   3. BACK TO MAIN GALLERY
================================== */

function closeGallery() {

    document.getElementById("relatedGallery").style.display = "none";

    document.getElementById("gallery").style.display = "block";

    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth"
    });

}


/* ==================================
   4. OPEN FULL IMAGE
================================== */

function openImage(photo) {

    const modal = document.getElementById("imageModal");
    const image = document.getElementById("modalImage");

    if (!modal || !image) {
        console.error("Image modal not found!");
        return;
    }

    image.src = photo;
    modal.style.display = "flex";

}


/* ==================================
   5. CLOSE FULL IMAGE
================================== */

function closeImage() {

    const modal = document.getElementById("imageModal");
    const image = document.getElementById("modalImage");

    modal.style.display = "none";
    image.src = "";

}


/* ==================================
   6. SERVICES DATA
================================== */

const serviceData = {

    residential: {
        title: "Residential Construction",
        description:
        "Complete residential construction services from foundation to finishing.",

        items: [
            "House planning and layout",
            "Foundation and excavation work",
            "RCC column, beam and slab work",
            "Brickwork and plastering",
            "Flooring and tiles installation",
            "Electrical and plumbing work",
            "Painting and finishing"
        ]
    },

    commercial: {
        title: "Commercial Construction",
        description:
        "Professional commercial building construction services.",

        items: [
            "Office and showroom construction",
            "Commercial building planning",
            "Foundation and structural work",
            "RCC and steel structure work",
            "Flooring and finishing",
            "Electrical installation",
            "Plumbing and drainage work"
        ]
    },

    renovation: {
        title: "Renovation Work",
        description:
        "Complete home and building renovation services.",

        items: [
            "Old house renovation",
            "Wall repair and plastering",
            "Kitchen remodeling",
            "Bathroom remodeling",
            "Painting and waterproofing",
            "Flooring replacement",
            "Interior modification"
        ]
    },

    civil: {
        title: "Civil Contracting",
        description:
        "All types of civil construction and contracting work.",

        items: [
            "Civil construction execution",
            "Labour management",
            "Material management",
            "RCC and masonry work",
            "Site supervision",
            "Quality checking",
            "Project coordination"
        ]
    }

};


/* ==================================
   7. OPEN SERVICE DETAILS
================================== */

function showService(service) {

    const data = serviceData[service];

    if (!data) return;

    const cards = document.querySelector(".service-container");
    const details = document.getElementById("serviceDetails");

    if (!cards || !details) {
        console.error("Service HTML elements not found!");
        return;
    }

    document.getElementById("serviceTitle").innerText =
        data.title;

    document.getElementById("serviceDescription").innerText =
        data.description;

    const list = document.getElementById("serviceList");

    list.innerHTML = "";

    data.items.forEach(item => {

        const li = document.createElement("li");

        li.innerText = item;

        list.appendChild(li);

    });

    cards.style.display = "none";
    details.style.display = "block";

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

}


/* ==================================
   8. CLOSE SERVICE DETAILS
================================== */

function closeService() {

    const cards = document.querySelector(".service-container");
    const details = document.getElementById("serviceDetails");

    if (!cards || !details) return;

    details.style.display = "none";
    cards.style.display = "grid";

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

}


/* ==================================
   9. CLOSE IMAGE BY CLICKING OUTSIDE
================================== */

document.addEventListener("DOMContentLoaded", function() {

    const modal = document.getElementById("imageModal");

    if (modal) {

        modal.addEventListener("click", function(event) {

            if (event.target === modal) {
                closeImage();
            }

        });

    }

});

/* ==================================
   CONTACT FORM - WHATSAPP
================================== */

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const service = document.getElementById("serviceType").value;
        const details = document.getElementById("projectDetails").value.trim();

        if (!name || !phone || !service || !details) {
            alert("Please fill all the details.");
            return;
        }

        const message =
            "Hello Mourya Civil Construction!\n\n" +
            "Customer Name: " + name + "\n" +
            "Phone Number: " + phone + "\n" +
            "Service: " + service + "\n" +
            "Project Details: " + details;

        const whatsappURL =
            "https://wa.me/919324560510?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

    });

});
