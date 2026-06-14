const allLyrics = [
    { time: 0, text: "[Insert Instrumental Intro :P]" },
    { time: 18.0, text: "You think he'd realize" },
    { time: 22.2, text: "But he's infatuated with ideals" },                 
    { time: 26.5, text: "Of possessions and far-flung social policy" },       
    { time: 31.0, text: "His daddy works on the council" },                   
    { time: 34.5, text: "His missus loves the silver spoon" },                
    { time: 37.8, text: "Swore she'd never kiss a Tory" },                    
    { time: 41.0, text: "But this boy was too good to lose" },                
    { time: 45.0, text: "And I'll listen carefully" },                        
    { time: 48.0, text: "With ears pressed to the floor" },
    { time: 51.5, text: "As you make your way downstairs" },
    { time: 55.0, text: "You haven't got far to fall" },                      
    { time: 56.5, text: "Now it's red, now it's dead" },                      
    { time: 58.0, text: "Now it's everything she needed" },                 
    { time: 59.5, text: "Now it's four open doors" },
    { time: 61.5, text: "Pillows pressed under your knees" },                 
    { time: 63.0, text: "Now it's a sad, sappy sucker" },                     
    { time: 66.5, text: "To ensure happy ending" },                           
    { time: 69.5, text: "[Instrumental :P]" },
    { time: 82.0, text: "I've been scared of sleeping with the lights on" },  
    { time: 85.5, text: "Know she's not there, I know she's going to his flat" },
    { time: 89.6, text: "A Capricorn? Oh, f*ck that" },
    { time: 92.5, text: "They say sex sells, I know that" },
    { time: 96.0, text: "I've been scared of sleeping with the lights on" },
    { time: 99.5, text: "Know she's not there, I know she's going to his flat" },
    { time: 103.6, text: "A Capricorn? Oh, f*ck that" },
    { time: 106.5, text: "They say sex sells, I know that" },
    { time: 110.2, text: "You could buy my silence" },
    { time: 113.7, text: "If you've got none to lose" },
    { time: 116.2, text: "If he's still infatuated with the truth" },
    { time: 121.2, text: "So will you do what's easy?" },
    { time: 125.7, text: "Or will you do what's right?" },
    { time: 129.2, text: "Please, just could you let me know" },
    { time: 132.7, text: "Where will you sleep tonight?" },
    { time: 136.2, text: "Where you gonna sleep tonight?" },
    { time: 139.7, text: "Where will you sleep tonight?" },
    { time: 147.2, text: "Where you gonna sleep tonight?" },
    { time: 149.7, text: "Where will you sleep tonight?" },
    { time: 152.2, text: "Where will you sleep at night..." },
    { time: 159.7, text: "How do you sleep at night?" },
    { time: 161.7, text: "Cultured man" },
    { time: 164.4, text: "Venetian suntan" },
    { time: 167.7, text: "Red wine and club bands" },
    { time: 171.2, text: "Viagra pills on the nightstand" },
    { time: 175.5, text: "How's it feel?" },
    { time: 178.9, text: "How's it feel to be so loved?" },
    { time: 181.7, text: "How's it feel to be so loved, yet so alone?:)" },
    { time: 188.2, text: "I've been scared of sleeping with the lights on" },
    { time: 190.7, text: "Know she's not there, I know she's going to his flat" },
    { time: 195.8, text: "A Capricorn? Oh, f*ck that" },
    { time: 198.7, text: "They say sex sells, I know that" },
    { time: 201.2, text: "I've been scared of sleeping with the lights off" },
    { time: 203.7, text: "Know she's not there, I know she's going to his flat" },
    { time: 208.8, text: "A Capricorn? Oh, f*ck that" },
    { time: 211.7, text: "They say sex sells, I know that" },
    { time: 214.2, text: "I've been scared of sleeping with the lights off" },
    { time: 217.2, text: "Know she's not there, I know she's going to his flat" },
    { time: 221.8, text: "A Capricorn? Oh, f*ck that" },
    { time: 225.2, text: "They say sex sells, I know that" },
    { time: 228.2, text: "Sex sells, I know that" },
    { time: 231.7, text: "Sex sells, I know that x2" },
    { time: 234.7, text: "[insert Outro :P]" }
];

const audio = document.getElementById("songPlayer");
const lyrics = document.getElementById("lyrics");

let currentLyrics = "";


const LYRIC_OFFSET = 3.8; 


audio.addEventListener('timeupdate', () => {

    const currentTime = audio.currentTime + LYRIC_OFFSET; 
    let activeLine = allLyrics[0];

    for (let i = 0; i < allLyrics.length; i++) {
        if (currentTime >= allLyrics[i].time) {
            activeLine = allLyrics[i];
        } else {
            break;
        }
    }

    if (currentLyrics !== activeLine.text) {
        currentLyrics = activeLine.text;
        
        lyrics.style.opacity = 0;
        setTimeout(() => {
            lyrics.innerText = activeLine.text;
            lyrics.style.opacity = 1;
        }, 150);
    }
});