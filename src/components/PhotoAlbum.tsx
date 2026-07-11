import { useState } from "react";


interface Props{

onClose:()=>void;

}



function PhotoAlbum({

onClose

}:Props){


const photos=[

"/photos/photo1.jpg",

"/photos/photo2.jpg",

"/photos/photo3.jpg",

"/photos/photo4.jpg",

"/photos/photo5.jpg",

"/photos/photo6.jpg",

"/photos/photo7.jpg",

];



const [current,setCurrent]=useState(0);



function nextPhoto(){


setCurrent(

(current+1)%photos.length

);


}



function prevPhoto(){


setCurrent(

(current-1+photos.length)%photos.length

);


}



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

📷 Our Memories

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

onClick={prevPhoto}

>

← Previous

</button>




<button

onClick={nextPhoto}

>

Next →

</button>



</div>



</div>


</div>

)

}


export default PhotoAlbum;