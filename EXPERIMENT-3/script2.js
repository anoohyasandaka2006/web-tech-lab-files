const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

// Load data after 2.5 seconds
setTimeout(getData, 2500);

function getData() {

    header.innerHTML =
        '<img src="https://burst.shopifycdn.com/photos/coding-on-laptop.jpg?width=1200&format=pjpg&exif=0&iptc=0" alt="Laptop">';

    title.innerHTML = 'Software Developer';

    excerpt.innerHTML =
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore perferendis';

    profile_img.innerHTML =
        '<img src="https://t3.ftcdn.net/jpg/19/43/61/78/360_F_1943617882_OtI32xAnfk7LmKkX6I24Rltm54eYJIKs.jpg" alt="Author">';

    name.innerHTML = 'John';

    date.innerHTML = 'Apr 25,2005';

    // Remove animation classes
    animated_bgs.forEach((bg) => {
        bg.classList.remove('animated-bg');
    });

    animated_bg_texts.forEach((bg) => {
        bg.classList.remove('animated-bg-text');
    });
}