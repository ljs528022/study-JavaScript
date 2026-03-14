const banner = document.querySelector(".slide-wrapper");
const innerBanners = document.querySelectorAll("div.slide-content");
const firstBanner = innerBanners[0].cloneNode(true);
const lastBanner = innerBanners[6].cloneNode(true);
const autoToggleButton = document.querySelector("button.slide-ctls-btn-auto");
const arrows = document.querySelectorAll("button.slide-ctls-page-btn");
const progressbar = document.querySelector(
    "span[class=slide-ctls-progressbar-fill]"
);
const currentPage = document.querySelector("span.slide-page-current");
const totalPage = document.querySelector("span.slide-page-total");

let count = 1;
let progress = 15;
banner.append(firstBanner);
banner.prepend(lastBanner);

banner.style.marginRight = "4px";
banner.style.transform = `translate(-1280px)`;
progressbar.style.width = `${progress > 100 ? 100 : progress}%`;
currentPage.innerHTML = `${count} `;
totalPage.innerHTML = `7`;

const autoSlide = () => {
    count++;
    progress += 15;
    banner.style.transform = `translate(-${1280 * count}px)`;
    banner.style.transition = `transform 0.5s`;
    progressbar.style.width = `${progress > 100 ? 100 : progress}%`;
    banner.style.transition = `width 0.5s`;
    currentPage.innerHTML = `${count} `;

    if (count > 7) {
        setTimeout(() => {
            banner.style.transform = `translate(-1280px)`;
            banner.style.transition = `transform 0s`;
            progressbar.style.width = `15%`;
            progressbar.style.transition = `width 0.5s`;
            currentPage.innerHTML = `1`;
        }, 500);
        count = 1;
    }
};

let autoSlideInterval = setInterval(autoSlide, 4000);
let arrowCheck = false;

arrows.forEach((arrow) => {
    console.log(arrow);
    arrow.addEventListener("click", (e) => {
        if (arrowCheck) {
            return;
        }
        arrowCheck = true;
        clearInterval(autoSlideInterval);

        const arrowType = arrow.classList[1];
        if (arrowType === "prev") {
            count--;
            progress -= 15;
            banner.style.transform = `translate(-${1280 * count}px)`;
            banner.style.transition = `transform 0.5s`;
            progressbar.style.width = `${progress > 100 ? 100 : progress}%`;
            progressbar.style.transition = `width 0.5s`;

            if (count === 0) {
                setTimeout(() => {
                    banner.style.transform = `translate(-9000px)`;
                    banner.style.transition = `transform 0s`;
                    progressbar.style.width = `15%`;
                    progressbar.style.transition = `width 0.5s`;
                    currentPage.innerHTML = `7`;
                }, 500);
                count = 7;
                currentPage.innerHTML = `${count}`;
            }
            currentPage.innerHTML = `${count}`;
        } else {
            count++;
            progress += 15;
            banner.style.transform = `translate(-${1280 * count}px)`;
            banner.style.transition = `transform 0.5s`;
            progressbar.style.width = `${progress > 100 ? 100 : progress}%`;
            progressbar.style.transition = `width 0.5s`;
            currentPage.innerHTML = `${count}`;

            if (count > 7) {
                setTimeout(() => {
                    banner.style.transform = `translate(-1280px)`;
                    banner.style.transition = `transform 0s`;
                    progressbar.style.width = `15%`;
                    progressbar.style.transition = `width 0.5s`;
                }, 500);
                count = 1;
                currentPage.innerHTML = `${count}`;
            }
        }

        autoSlideInterval = setInterval(autoSlide, 4000);
        setTimeout(() => {
            arrowCheck = false;
        }, 500);
    });
});

// autoToggleButton.addEventListener("click", (e) => {
//     clearInterval(autoSlideInterval);
// });
