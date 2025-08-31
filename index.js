var Name =document.getElementById('name');
var URL=document.getElementById('URL');
var data=document.getElementById('data')
var ProductList;
if(localStorage.getItem('product')!=null){
     ProductList=JSON.parse(localStorage.getItem('product'))
    displayProduct();
}else{
     ProductList=[]
}

function addP(){

  if(validata(Name) && validata(URL)){
      var Product={
        name:Name.value,
        URL:URL.value,
      }
      ProductList.push(Product);
      console.log(ProductList);
      localStorage.setItem('product',JSON.stringify(ProductList)) 
      clear();
      displayProduct();

    
  } 
else {
  document.getElementById("msg").innerHTML = `
    <div class="row">
      <div class="col-12 col-lg-6 col-md-8 mx-auto">
        <div class="alert alert-danger text-center shadow">
          <div class="d-flex justify-content-center mb-2">
            <span class="rounded-circle me-2 bg-danger"></span>
            <span class="rounded-circle me-2 bg-warning"></span>
            <span class="rounded-circle me-2 bg-danger"></span>
          </div>

          <h6 class="fw-bold">Site Name or Url is not valid, Please follow the rules below :</h6>
            
          <div class="d-flex gap-3 align-items-center">
            <i class="fa-regular fa-circle-right text-danger p-2"></i>
            <h6>Site name must contain at least 3 characters</h6>
          </div>

          <div class="d-flex gap-3 align-items-center">
            <i class="fa-regular fa-circle-right p-2 text-danger"></i>
            <h6>Site URL must be a valid one</h6>
          </div>
        </div>
      </div>
    </div>
  `;
}

}

    
function clear(){
Name.value=null;
URL.value=null;
}


function displayProduct(){
 var cartoona=``
 for(var i=0;i<ProductList.length;i++){
    
cartoona+=`    <div class="container bg-white pt-1 mt-1">
    <div class="row text-center">
       <div class="col-3">
        <h5>`+(i+1)+`</h5>
      </div>

           <div class="col-3">
        <h5>`+ProductList[i].name+`</h5>
      </div>
           <div class="col-3">
        <button type="button" class="btn btn-warning my-1 px-3"  onclick="window.location.href='`+ProductList[i].URL+`'">Visit</button>
      </div>

          <div class="col-3">
         <button onclick="Delete(${i})"  type="button" class="btn btn-danger my-1 px-3">Delete</button>
      </div>   

    </div>
  </div>`
 }
 data.innerHTML=cartoona;
}

function Delete(Delete){
    console.log(Delete)
    ProductList.splice(Delete,1)
     localStorage.setItem('product',JSON.stringify(ProductList)) 
    displayProduct();
}


function validata(element) {
  var regex = {
    name: /^\w{3,}(?:\s.*)?$/,
    URL: /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]{2,}\.[a-zA-Z]{2,}(\S*)?$/
  };

  console.log(regex[element.id]);

  if (regex[element.id].test(element.value)) {
    element.classList.add('is-valid');
    element.classList.remove('is-invalid')
    return true
  } else {
    element.classList.add('is-invalid');
    element.classList.remove('is-valid')
    return false
  }
}
