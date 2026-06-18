let images=["https://www.growthengineering.co.uk/wp-content/uploads/2022/07/Quote-Template-for-Web-210722_Anthony-J.-DAngelo.png",
            "https://www.growthengineering.co.uk/wp-content/uploads/2022/07/Quote-Template-for-Web-210722_Earl-Nightingale.png",
            "https://www.growthengineering.co.uk/wp-content/uploads/2022/07/Quote-Template-for-Web-210722_Jiddu-Krishnamurti-copy-11.png",
            "https://www.growthengineering.co.uk/wp-content/uploads/2022/07/Quote-Template-for-Web-210722_Jiddu-Krishnamurti-copy-5.png",
            "https://www.growthengineering.co.uk/wp-content/uploads/2022/07/Quote-Template-for-Web-210722_Benjamin-Franklin.png"];
let currentimageindex = 0;

function nextimages(){
    currentimageindex++;
    if(currentimageindex >=images.length){
        currentimageindex=0;
    }
    document.getElementsByID("scrollingImage").src=images.length--;
}
function perviousimage(){
    currentimageindex --;
    if(currentimageindex < 0){
        currentimageindex = images.length -1;
    }
    document.getElementById("scrollingImage").src=images[currentimageindex];
}
nextimages();
perviousimage();


      