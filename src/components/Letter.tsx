interface Props{

onClose:()=>void;

}



function Letter({

onClose

}:Props){


return(

<div className="memory-page">



<button

className="close-button"

onClick={onClose}

>

×

</button>




<div className="letter-window">



<h1>

💌 Birthday Letter

</h1>




<img

src="/letter/birthday-letter.jpg"

className="letter-image"

/>



</div>



</div>

)

}


export default Letter;