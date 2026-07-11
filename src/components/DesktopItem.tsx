interface Props{

image:string;

name:string;

onClick:()=>void;

}



function DesktopItem({

image,

name,

onClick

}:Props){


return(

<div

className="desktop-item"

onClick={onClick}

>


<img

src={image}

className="desktop-photo"

/>


<span>

{name}

</span>


</div>

)

}


export default DesktopItem;