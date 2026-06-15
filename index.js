let total=0;

let btn=document.getElementById("btn");
btn.addEventListener("click", function(){
let productValue=Number(document.getElementById("products").value);
let quantity=Number(document.getElementById("qty").value);



  if (productValue === 0 || quantity === 0)
    {

      document.getElementById("result").innerHTML="Please select a product and enter quantity.";
      return ;
 }
 let totalValue=productValue*quantity;
total+=totalValue;
  
    document.getElementById("result").innerText=` Total Bill Amount : ${total}
Thank you for your purchase! Visit us again.
`;
 
 

});

let resetBtn=document.getElementById("reset");
resetBtn.addEventListener("click", function(){
  total=0;
  document.getElementById("result").innerText="";
  document.getElementById("products").value=0;
  document.getElementById("qty").value=0;
});