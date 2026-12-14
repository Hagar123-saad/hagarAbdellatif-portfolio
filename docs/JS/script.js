
const experience = document.getElementById("experience");
const lens = document.getElementById("lens");
const scene = document.querySelector(".scene");

const aboutLink = document.getElementById("about-link");
const homeLink = document.getElementById("home-link");
const contactLink = document.getElementById("contact-link");
const scrollDown = document.getElementById("scroll-down");

const header = document.querySelector(".top");
const nav = document.querySelector(".top nav");

let contactMode = false;
let contactTransitioning = false;


/* Move Navigation Underline */
function updateNavIndicator() {

    if (!nav) return;

    const activeLink = nav.querySelector("a.active");

    if (!activeLink) return;

    const left = activeLink.offsetLeft;
    const width = activeLink.offsetWidth;

    nav.style.setProperty("--underline-left", left + "px");
    nav.style.setProperty("--underline-width", width + "px");

}


/* Update Scene Based on Scroll */
function updateScene() {

    if (!experience || !lens || contactMode || contactTransitioning) return;

    const sectionHeight = experience.offsetHeight;

    const scrollDistance =
        sectionHeight - window.innerHeight;

    const sectionTop =
        experience.getBoundingClientRect().top;

    let progress = -sectionTop / scrollDistance;

    progress = Math.max(0, Math.min(progress, 1));


    /* Responsive Circle Center */
    let centerY;

    if (window.innerWidth <= 480) {
        centerY = 0.46;
    } else if (window.innerWidth <= 768) {
        centerY = 0.48;
    } else {
        centerY = 0.55;
    }


    /* Get Actual Scene Dimensions */
    const sceneRect = lens.getBoundingClientRect();

    const centerX = sceneRect.width / 2;
    const centerPixelY = sceneRect.height * centerY;


    /* Calculate Distance to Farthest Corner */
    const horizontalDistance = Math.max(
        centerX,
        sceneRect.width - centerX
    );

    const verticalDistance = Math.max(
        centerPixelY,
        sceneRect.height - centerPixelY
    );

    const finalRadius = Math.sqrt(
        horizontalDistance ** 2 +
        verticalDistance ** 2
    ) + 5;


    /* Initial Circle Radius */
    const isMobile = window.innerWidth <= 768;

    const initialRadius = isMobile
        ? Math.min(
            23 * 16,
            window.innerWidth * 0.48,
            window.innerHeight * 0.38
        )
        : 23 * 16;


    /* Calculate Current Radius */
    const currentRadius =
        initialRadius +
        (finalRadius - initialRadius) * progress;


    /* Apply Circle Reveal */
    experience.style.setProperty(
        "--reveal-radius",
        currentRadius + "px"
    );

    experience.style.setProperty(
        "--reveal-center-y",
        (centerY * 100) + "%"
    );


    /* Hide Background Circles */
    const circlesOpacity = Math.max(
        0,
        1 - progress * 2
    );

    experience.style.setProperty(
        "--circles-opacity",
        circlesOpacity
    );


    /* Hide Home Content */
    const homeOpacity = Math.max(
        0,
        1 - progress * 3
    );

    experience.style.setProperty(
        "--home-opacity",
        homeOpacity
    );


    /* Show About Content */
    const aboutOpacity = Math.max(
        0,
        Math.min(1, (progress - 0.78) / 0.2)
    );

    experience.style.setProperty(
        "--about-opacity",
        aboutOpacity
    );


    /* Move About Content Up */
    const aboutY = 35 * (1 - aboutOpacity);

    experience.style.setProperty(
        "--about-y",
        aboutY + "px"
    );


    /* Update Active Navigation */
    if (aboutLink && homeLink) {

        if (aboutOpacity >= 0.5) {

            aboutLink.classList.add("active");
            homeLink.classList.remove("active");

        } else {

            homeLink.classList.add("active");
            aboutLink.classList.remove("active");

        }

    }


    updateNavIndicator();


    /* Change Header Colors */
    if (header) {

        if (progress >= 0.95) {
            header.classList.add("about-mode");
        } else {
            header.classList.remove("about-mode");
        }

    }

}


/* Scroll to About */
function goToAbout() {

    const sectionTop =
        experience.getBoundingClientRect().top +
        window.scrollY;

    const scrollDistance =
        experience.offsetHeight - window.innerHeight;

    window.scrollTo({
        top: sectionTop + scrollDistance,
        behavior: "smooth"
    });

}


/* Scroll to Home */
function goToHome() {

    const sectionTop =
        experience.getBoundingClientRect().top +
        window.scrollY;

    window.scrollTo({
        top: sectionTop,
        behavior: "smooth"
    });

}


/* Close Contact Mode */
function closeContactMode() {

    if (!contactMode && !contactTransitioning) return;

    contactMode = false;
    contactTransitioning = false;

    scene.classList.remove("contact-mode");
    header.classList.remove("contact-mode");

    lens.style.transition = "";

    contactLink.classList.remove("active");

    window.addEventListener("scroll", updateScene);

    updateScene();

}


/* About Navigation */
if (aboutLink) {

    aboutLink.addEventListener("click", function(event) {

        if (!experience) return;

        event.preventDefault();

        closeContactMode();

        goToAbout();

    });

}


/* Home Navigation */
if (homeLink) {

    homeLink.addEventListener("click", function(event) {

        if (!experience) return;

        event.preventDefault();

        closeContactMode();

        goToHome();

    });

}


/* Contact Navigation Animation */
if (contactLink && experience && lens && scene) {

    contactLink.addEventListener("click", function(event) {

        event.preventDefault();

        if (contactMode || contactTransitioning) return;

        contactTransitioning = true;


        /* Responsive Circle Center */
        let centerY;

        if (window.innerWidth <= 480) {
            centerY = 0.46;
        } else if (window.innerWidth <= 768) {
            centerY = 0.48;
        } else {
            centerY = 0.55;
        }


        /* Calculate Final Circle Radius */
        const sceneRect = lens.getBoundingClientRect();

        const centerX = sceneRect.width / 2;
        const centerPixelY = sceneRect.height * centerY;

        const horizontalDistance = Math.max(
            centerX,
            sceneRect.width - centerX
        );

        const verticalDistance = Math.max(
            centerPixelY,
            sceneRect.height - centerPixelY
        );

        const finalRadius = Math.sqrt(
            horizontalDistance ** 2 +
            verticalDistance ** 2
        ) + 5;


        /* Stop Scroll Updates */
        window.removeEventListener("scroll", updateScene);


        /* Set Circle Center */
        experience.style.setProperty(
            "--reveal-center-y",
            (centerY * 100) + "%"
        );


        /* Activate Contact Transition */
        lens.style.transition =
            "clip-path 1.2s cubic-bezier(0.65, 0, 0.35, 1)";


        /* Expand Existing GIF Circle */
        requestAnimationFrame(function() {

            experience.style.setProperty(
                "--reveal-radius",
                finalRadius + "px"
            );

        });


        /* Show Contact Content */
        setTimeout(function() {

            contactTransitioning = false;
            contactMode = true;

            scene.classList.add("contact-mode");

            header.classList.remove("about-mode");
            header.classList.add("contact-mode");

            homeLink.classList.remove("active");
            aboutLink.classList.remove("active");
            contactLink.classList.add("active");

            updateNavIndicator();

        }, 1200);

    });

}


/* Scroll Down */
if (scrollDown) {

    scrollDown.addEventListener("click", function() {

        goToAbout();

    });

}


/* Update When Scrolling */
window.addEventListener("scroll", updateScene);


/* Update When Resizing */
window.addEventListener("resize", function() {

    updateScene();
    updateNavIndicator();

});


/* Initial Update */
updateScene();
updateNavIndicator();
