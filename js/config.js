/* ==========================================================
   CONFIG.JS
   Global Configuration
   ========================================================== */

export const CONFIG = {

    /* -------------------------------------------------------
       AUTHOR
    ------------------------------------------------------- */

    author: {

        name: "Pallavi",

        title: "Author",

        tagline: "Every poem is a piece of the soul.",

        birthday: "2026-07-09",

        profileImage: "images/pallavi.png"

    },

    /* -------------------------------------------------------
       BOOK
    ------------------------------------------------------- */

    book: {

        title: "Pallavi's Poetic Pallet",

        subtitle: "A Journey Through Thoughts & Emotions",

        cover: "images/cover.png",

        coverImage: "images/cover.png",

        backCoverImage: "images/cover.png",
        letter:"images/letter.jpg",
        pdf: "assets/book.pdf",

        edition: "First Edition",

        publishDate: "2026",

        pages: 50,

        spreads: [
            {
                left: {
                    image: "images/1.jpeg",
                    caption: "A Quiet Beginning"
                },
                right: {
                    image: "images/2.jpeg",
                    caption: "A Gentle Whisper"
                }
            },
            {
                left: {
                    image: "images/2.jpeg",
                    caption: "Echoes of Laughter"
                },
                right: {
                    image: "images/3.jpeg",
                    caption: "Threads of Friendship"
                }
            },
            {
                left: {
                    image: "images/3.jpeg",
                    caption: "Dreams Awake"
                },
                right: {
                    image: "images/1.jpeg",
                    caption: "Forever Yours"
                }
            }
        ]

    },

    /* -------------------------------------------------------
       INTRO STORY
    ------------------------------------------------------- */

    intro: [

    "Every birthday is a celebration of love, laughter, and beautiful memories.",

    "Today is all about someone who makes our lives brighter every single day.",

    "May this year bring endless happiness, dreams, and unforgettable moments.",

    "So let the celebrations begin...",

],

    /* -------------------------------------------------------
       MEMORIES
    ------------------------------------------------------- */

 memories: [

    {
        image: "images/1.jpeg",
        title: "Partners Forever ❤️",
        text: "Every smile, every laugh, every memory is more special because we shared it together."
    },

    {
        image: "images/2.jpeg",
        title: "Our Rakhi Bond 🪢",
        text: "A bond of love, trust, and endless support that grows stronger with every passing year."
    },

    {
        image: "images/3.jpeg",
        title: "The Lakshmi of Our Home 🪔",
        text: "Your warmth, kindness, and smile fill our home with happiness every single day."
    }

],

    /* -------------------------------------------------------
       COUNTDOWN
    ------------------------------------------------------- */

    countdown: {

        start: 5,

        endText: "💥 BOOM!"

    },

    /* -------------------------------------------------------
       MUSIC
    ------------------------------------------------------- */

    music: {

        background: "audio/piano.mp3",

        birthday: "audio/birthday.mp3",

        reveal: "audio/reveal.mp3",

        volume: 0.45

    },

    /* -------------------------------------------------------
       SCENE DURATIONS
    ------------------------------------------------------- */

    timing: {

        loader: 4000,

        introText: 2500,

        fade: 900,

        reveal: 3500

    },

    /* -------------------------------------------------------
       COLORS
    ------------------------------------------------------- */

    theme: {

        primary: "#D4AF37",

        background: "#050816",

        secondary: "#7F5AF0"

    },

    /* -------------------------------------------------------
       PARTICLES
    ------------------------------------------------------- */

    particles: {

        stars: 200,

        fireflies: 25,

        sparkle: true

    },

    /* -------------------------------------------------------
       WEBSITE
    ------------------------------------------------------- */

    website: {

        title: "Pallavi's Poetic Pallet",

        copyright:
            "© 2026 Pallavi. All Rights Reserved."

    }

};

export default CONFIG;
