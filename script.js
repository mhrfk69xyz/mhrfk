// PREMIUM 3D TILT EFFECT

const premiumCard = document.querySelector(".container");

if (premiumCard) {
    premiumCard.addEventListener("mousemove", (e) => {
        const rect = premiumCard.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -2;
        const rotateY = ((x - centerX) / centerX) * 2;

        premiumCard.style.transform =
            `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    premiumCard.addEventListener("mouseleave", () => {
        premiumCard.style.transform =
            "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    });
}
