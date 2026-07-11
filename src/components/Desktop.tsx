import { useState } from "react";
import DesktopItem from "./DesktopItem";
import PhotoAlbum from "./PhotoAlbum";
import Letter from "./Letter";
import LittleMoments from "./LittleMoments";
import Nichojoo from "./Nichojoo";
import Jake from "./Jake";


function Desktop(){


const [openAlbum,setOpenAlbum]=useState(false);

const [openLetter,setOpenLetter]=useState(false);

const [openLittle,setOpenLittle]=useState(false);

const [openNichojoo,setOpenNichojoo]=useState(false);

const [openJake,setOpenJake]=useState(false);



return(

<div className="desktop">


<DesktopItem

image="/images/camera.png"

name="Our Memories"

onClick={()=>setOpenAlbum(true)}

/>



<DesktopItem

image="/images/letter.png"

name="Birthday Letter"

onClick={()=>setOpenLetter(true)}

/>



<DesktopItem

image="/images/dog.png"

name="Little Moments"

onClick={()=>setOpenLittle(true)}

/>



<DesktopItem

image="/images/nichojoo.png"

name="Nichojoo"

onClick={()=>setOpenNichojoo(true)}

/>



<DesktopItem

image="/images/jake.png"

name="Jake"

onClick={()=>setOpenJake(true)}

/>




{
openAlbum &&

<PhotoAlbum

onClose={()=>setOpenAlbum(false)}

/>

}



{
openLetter &&

<Letter

onClose={()=>setOpenLetter(false)}

/>

}



{
openLittle &&

<LittleMoments

onClose={()=>setOpenLittle(false)}

/>

}



{
openNichojoo &&

<Nichojoo

onClose={()=>setOpenNichojoo(false)}

/>

}



{
openJake &&

<Jake

onClose={()=>setOpenJake(false)}

/>

}



</div>

)

}


export default Desktop;