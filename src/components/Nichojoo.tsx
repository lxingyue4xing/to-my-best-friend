import { useState } from "react";


interface Props{

onClose:()=>void;

}



function Nichojoo({

onClose

}:Props){



const videos=[

"/nichojoo/video1.mp4",

"/nichojoo/video2.mp4",

"/nichojoo/video3.mp4",

];



const [current,setCurrent]=useState(0);



return(

<div className="memory-page">



<button

className="close-button"

onClick={onClose}

>

×

</button>




<div className="album-window">


<h1>

🩷 Nichojoo

</h1>





<video

className="video-player"

controls

src={videos[current]}

/>




<p>

Video {current+1} / {videos.length}

</p>





<div className="photo-buttons">



<button

onClick={()=>{

setCurrent(

(current-1+videos.length)%videos.length

)

}}

>

← Previous

</button>





<button

onClick={()=>{

setCurrent(

(current+1)%videos.length

)

}}

>

Next →

</button>



</div>




</div>



</div>

)

}


export default Nichojoo;