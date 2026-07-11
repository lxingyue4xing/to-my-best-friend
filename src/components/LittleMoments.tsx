import { useState } from "react";


interface Props{

onClose:()=>void;

}



function LittleMoments({

onClose

}:Props){


const photos=[

"/little/photo1.jpg",

"/little/photo2.jpg",

"/little/photo3.jpg",

"/little/photo4.jpg",

"/little/photo5.jpg",

"/little/photo6.jpg",

"/little/photo7.jpg",

"/little/photo8.jpg",

"/little/photo9.jpg",

"/little/photo10.jpg",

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

🐶 Little Moments

</h1>




<div className="single-photo">


<img

src={photos[current]}

/>


</div>




<p>

{current+1} / {photos.length}

</p>




<div className="photo-buttons">


<button

onClick={()=>{

setCurrent(

(current-1+photos.length)%photos.length

)

}}

>

← Previous

</button>





<button

onClick={()=>{

setCurrent(

(current+1)%photos.length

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


export default LittleMoments;