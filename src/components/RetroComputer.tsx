interface Props{

  onStart:()=>void;

}



function RetroComputer({

  onStart

}:Props){



return(

<div className="computer-room">



{/* 装饰 */}

<div className="decor star">
⭐
</div>


<div className="decor flower">
🌸
</div>


<div className="decor strawberry">
🍓
</div>


<div className="decor cat">
🐱
</div>


<div className="decor plant">
🌱
</div>




{/* 电脑 */}

<div className="retro-computer">


<div

className="screen"

onClick={onStart}

>


<h1>

To My Best Friend

</h1>


<p>

Click to start ✨

</p>


</div>



</div>



</div>

)


}


export default RetroComputer;