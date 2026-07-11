import { useState, useRef } from "react";
import RetroComputer from "./components/RetroComputer";
import Desktop from "./components/Desktop";
import "./App.css";


function App(){


  const [desktop,setDesktop] = useState(false);


  const [musicOn,setMusicOn] = useState(true);


  const audioRef = useRef<HTMLAudioElement | null>(null);



  function startComputer(){


    setDesktop(true);



    if(audioRef.current){


      audioRef.current.volume = 0.35;


      audioRef.current.play()
      .catch(()=>{


        console.log("music waiting");


      });


    }


  }



  function toggleMusic(){


    if(!audioRef.current) return;



    if(musicOn){


      audioRef.current.pause();


      setMusicOn(false);



    }else{


      audioRef.current.play();


      setMusicOn(true);


    }


  }




  return (

    <div className="birthday-page">



      {/* 首页背景 */}

      <div className="page-background"></div>




      {/* 背景音乐 */}

      <audio

        ref={audioRef}

        src="/music/birthday.mp3"

        loop

      />




      {

        desktop ?


        <Desktop/>


        :


        <RetroComputer

          onStart={startComputer}

        />


      }




      {

        desktop &&

        <button

          className="music-button"

          onClick={toggleMusic}

        >


          {

            musicOn ?

            "🎵 Music"

            :

            "🔇 Off"

          }


        </button>

      }



    </div>

  )


}



export default App;