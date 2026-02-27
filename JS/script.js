// Navbar and move to top button
const body = document.querySelector("body");
const navbar = document.querySelector(".navbar");
const menu = document.querySelector(".menu-list");
const menuBtn = document.querySelector(".menu-btn");
const cancelBtn = document.querySelector(".cancel-btn");

menuBtn.onclick = () => {
  menu.classList.add("active");
  menuBtn.classList.add("hide");
  cancelBtn.classList.add("show");
  body.classList.add("disabledScroll");
}

cancelBtn.onclick = () => {
  menu.classList.remove("active");
  menuBtn.classList.remove("hide");
  cancelBtn.classList.remove("show");
  body.classList.remove("disabledScroll");
}

const siteLogo = document.querySelector('.logo a');

// Get all the menu items
const navLinks = document.querySelectorAll('.menu-list li');

const playSongBtn = document.querySelector('.play-song-btn');

// Add click event listener to each menu item
navLinks.forEach(item => {
  item.addEventListener('click', function () {
    // Remove the 'active' class from all menu items
    navLinks.forEach(menuItem => menuItem.classList.remove('active-menu-list'));

    // Add the 'active' class to the clicked menu item
    this.classList.add('active-menu-list');
  });
});

playSongBtn.onclick = () => {
  removeActiveClass();
}

siteLogo.onclick = () => {
  removeActiveClass();
};

function removeActiveClass() {
  navLinks.forEach(menuItem => menuItem.classList.remove('active-menu-list'));
}

window.onscroll = () => {
  this.scrollY > 20 ? navbar.classList.add("sticky") : navbar.classList.remove("sticky");

  // When the user scrolls down 75px from the top of the document, show the button
  if (document.body.scrollTop > 75 || document.documentElement.scrollTop > 75) {
    moveTopBtn.style.display = "block";
  } else {
    moveTopBtn.style.display = "none";
  }
}

// PLAY MUSIC 
const playSong = document.getElementById("song");
var icon = document.getElementById("icon");

icon.addEventListener("click", playMusic);

function playMusic() {
  if (playSong.paused) {
    playSong.play();
    icon.src = "./assets/Image/pause.png";
  } else {
    playSong.pause();
    icon.src = "./assets/Image/play.png";
  }
}

// Move to Top button
var moveTopBtn = document.getElementById("moveTopBtn");

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
  removeActiveClass();
}

// PreLoader
var loader = document.getElementById("loading");
function preLoader() {
  loader.style.display = "none";
}

// CHOOSE A SONG
const buttons = document.querySelectorAll(".btn");

const photo = document.getElementById("banner");
const song = document.getElementById("song");
const songName = document.getElementById("songName");
const songBy = document.getElementById("songBy");
const aboutSong = document.getElementById("aboutSong");
const title = document.getElementById("title");
const download = document.getElementById("download");

buttons[0].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/khoya.jpg";
  song.src = "./assets/Songs/khoya.mp3";
  songName.innerText = "Khoya Sa";
  songBy.innerText = "Kasyap";
  title.innerText = "Khoya Sa";
  download.href = "./assets/Songs/khoya.mp3";
  aboutSong.innerText = "Music has the power to uplift your mood and also makes you feel the warmth of emotions in the most memorable ways.Weaving magic once again, Label Day One announces the launch of 'khoya sa' by singer, songwriter & composer, KASYAP who is ready to twirl up emotions and make you feel the jitters of love at first sight. ";
});

buttons[1].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/ilikemebetter.png";
  song.src = "./assets/Songs/I Like Me Better - Lauv.mp3";
  songName.innerText = "I Like Me Better";
  songBy.innerText = "Lauv";
  title.innerText = " I Like Me Better";
  download.href = "./assets/Songs/I Like Me Better - Lauv.mp3";
  aboutSong.innerText = "“I Like Me Better” is a song recorded by American singer-songwriter Lauv. It was released on May 19, 2017, and is included on Lauv's compilation album I Met You When I Was 18, which was released on May 31, 2018. It has also been used in an Android Auto app commercial, in the trailer of Netflix's romantic comedy To All the Boys I've Loved Before, and in the fall ball episode of Netflix's comedy series The Expanding Universe of Ashley Garcia.";
});

buttons[2].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/mazaak.jpg";
  song.src = "./assets/Songs/mazaak.mp3";
  songName.innerText = "Mazaak";
  songBy.innerText = "Anuv Jain";
  title.innerText = "Mazaak";
  download.href = "./assets/Songs/mazaak.mp3";
  aboutSong.innerText = "I don't think that I needs to explain much about this song just close your eyes and try to feel it but for now I am just gonna tell ya' for the context that how absurd is it that when we least expect love, it still finds us? And when it does, we hope that it isn't a Mazaak, it isn't a joke…";
});

buttons[3].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/80.jpeg";
  song.src = "./assets/Songs/Koondukkulla.mp3";
  songName.innerText = " Koondukkulla";
  songBy.innerText = "Ilayaraja";
  title.innerText = "Koondukkulla";
  download.href = "./assets/Songs/Koondukulla.mp3";
  aboutSong.innerText = `"Koondukkulla" is a song by the Ilayaraja. 
  Overall, "Koondukulla" is a light-hearted and humorous track that showcases Ilayaraja's unique style and approach to melody.`;
});

buttons[4].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/ghost.jpg";
  song.src = "./assets/Songs/ghost.mp3";
  songName.innerText = "Mary On A Cross";
  songBy.innerText = "Ghost";
  title.innerText = "Mary On A Cross";
  download.href = "./assets/Songs/ghost.mp3";
  aboutSong.innerText = `"Mary on a Cross" is a song by the Swedish rock band Ghost. Ghost, also known as Ghost B.C. in the United States, is a heavy metal band known for their theatrical and occult-themed performances. They gained international recognition with their unique blend of metal, rock, and pop elements.

  "Mary on a Cross" is featured on Ghost's fourth studio album, "Prequelle," which was released in 2018. The song showcases the band's signature sound, characterized by catchy melodies, heavy guitar riffs, and melodic vocals.

  Lyrically, "Mary on a Cross" touches on themes of religion and the subversion of traditional religious imagery. The lyrics depict a reinterpretation of Mary, the mother of Jesus, as a powerful and rebellious figure. The song's lyrics are often cryptic and open to interpretation, which is a characteristic of many Ghost songs.

  Musically, "Mary on a Cross" combines elements of classic rock and heavy metal with a modern twist. The band's use of layered harmonies, memorable hooks, and a driving rhythm section creates a powerful and anthemic sound.

  Overall, "Mary on a Cross" is a dynamic and thought-provoking song that showcases Ghost's unique blend of heavy metal and rock with their characteristic theatrical and occult-inspired style.`;
});

buttons[5].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/baraat.jpeg";
  song.src = "./assets/Songs/baraat.mp3";
  songName.innerText = "Baaraat";
  songBy.innerText = "Ritviz";
  title.innerText = "Baaraat";
  download.href = "./assets/Songs/baraat.mp3";
  aboutSong.innerText = `Ritviz is an Indian electronic music producer, singer, and songwriter known for his fusion of electronic music with traditional Indian sounds. He gained popularity with his breakthrough track "Udd Gaye" in 2017 and has since released several successful songs, collaborating with various artists.
  
  "Baaraat" is a song from Ritviz's debut album, "Ved," which was released in 2018. The song showcases Ritviz's unique blend of electronic music with traditional Indian sounds, creating a dynamic and energetic track.

  Ritviz is an Indian electronic music producer, singer, and songwriter known for his fusion of electronic music with traditional Indian sounds. He gained popularity with his breakthrough track "Udd Gaye" in 2017 and has since released several successful songs, collaborating with various artists..
  `;
});

buttons[6].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/Retro-Kanima.png";
  song.src = "./assets/Songs/Kanimaa.mp3";
  songName.innerText = "Kanimaa";
  songBy.innerText = "Suriya & Pooja Hedge";
  title.innerText = "Kanimaa";
  download.href = "./assets/Songs/Kanimaa.mp3";
  aboutSong.innerText = "Music has the power to uplift your mood and also makes you feel  the warmth of emotions in the most memorable ways. Weaving magic once again, Label Day One announces the launch of 'Kanimaa' that is ready to twirl up emotions and make you feel the jitters of love at first sight.";
});

buttons[7].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/katputli.jpg";
  song.src = "./assets/Songs/katputli.mp3";
  songName.innerText = "Katputli Ke Dhaage";
  songBy.innerText = "Anumita Nadesan & Himonshu Parikh";
  title.innerText = "Katputli Ke Dhaage";
  download.href = "./assets/Songs/katputli.mp3";
  aboutSong.innerText = "Music has the power to uplift your mood and also makes you feel the warmth of emotions in the most memorable ways. 'Katputli Ke Dhaage' song was released in 2021.";
});

buttons[8].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/you.jpg";
  song.src = "./assets/Songs/you.mp3";
  songName.innerText = "Tu/You";
  songBy.innerText = "Armaan Malik";
  title.innerText = "Tu/You";
  download.href = "./assets/Songs/you.mp3";
  aboutSong.innerText = "Music has the power to uplift your mood and also makes you feel  the warmth of emotions in the most memorable ways. 'Tu/You' was released in 2022";
});

buttons[9].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/thug.jpeg";
  song.src = "./assets/Songs/Muththa Mazhai.mp3";
  songName.innerText = "Dhee";
  songBy.innerText = "Muththa Mazhai";
  title.innerText = "Muththa Mazhai";
  download.href = "./assets/Songs/Muththa Mazahi.mp3";
  aboutSong.innerText = "Music has the power to uplift your mood and also makes you feel  the warmth of emotions in the most memorable ways. 'Muththa Mazhai' was not yet released.";
});

buttons[10].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/chand.jpg";
  song.src = "./assets/Songs/chand.mp3";
  songName.innerText = "Chand Baliyan";
  songBy.innerText = "Aditya A";
  title.innerText = "Chand Baliyan";
  download.href = "./assets/Songs/chand.mp3";
  aboutSong.innerText = "Music has the power to uplift your mood and also makes you feel  the warmth of emotions in the most memorable ways. 'Chand Baliyan' was released in 2023.";
});

buttons[11].addEventListener("click", () => {
  icon.src = "./assets/Image/play.png";
  photo.src = "./assets/Image/sv.jpg";
  song.src = "./assets/Songs/Sirukki-Vaasam.mp3";
  songName.innerText = "Sirukki-Vaasam";
  songBy.innerText = "Dhanush & Trisha";
  title.innerText = "Sirukki-Vaasam";
  download.href = "./assets/Songs/Sirukki-Vaasam.mp3";
  aboutSong.innerText = "Music has the power to uplift your mood and also makes you feel  the warmth of emotions in the most memorable ways. 'Sirukki-Vaasam' was released in 2016.";
});






