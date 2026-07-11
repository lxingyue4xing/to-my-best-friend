interface Props{

onClose:()=>void;

}


function Jake({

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



<div className="album-window">


<h1>

📇 Jake

</h1>



<div className="video-box">


<video

className="video-player"

controls

src="/jake/jake-video.mp4"

>

你的浏览器不支持视频播放

</video>


</div>



</div>


</div>

)

}


export default Jake;