
        function myfun(){
        document.getElementById("submit-btn").addEventListener("click",()=>{
          var name1=document.getElementById("name").value;
          var number=document.getElementById("number").value;
          var rating=document.getElementById("myselect").value;
          var comment=document.getElementById("comment").value;
        
         if (name1=="" ||number=="" || comment=="" || myselect==""){
          alert("field are mendatory");
          return true;
          }
          else if (number.length>10 || number.length<10){
            alert(" Moile Number should be a 10 digit ! please enter correct Number.");
            return false;
          }
          else if(isNaN(number)){
                alert("Only Number Allowed ! Please Enter a Valid Number");
                return false;
          }
           else {
            alert("Thank You "+ name1 +" For Your Suggestion or Opinion !");
           true;
          }
         });
        }
         myfun();
    