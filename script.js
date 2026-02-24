let arr=[];

async function getData(){
    let API="https://fakestoreapi.com/products";

    try {
        let response=await fetch(API)
        let data =await response.json();
        console.log(data);
        arr=data;
        display();
    } catch (error) {
        console.log(error);
    }
}

function display(){
    let products="";
    for(let ind in arr){
        products+=`
        <tr>
            <td> ${arr[ind].id}</td>
             <td>${arr[ind].title}</td>
              <td>${arr[ind].price}</td>
               <td><img src="${arr[ind].image}" width="50px"></td>
        </tr>
        
        `
    }

    let table=`<table border=1px; cellpadding=10px;>
    <tr>
        <th>ID</th>
        <th>Title</th>
        <th>Price</th>
        <th>Image</th>
        ${products}
    </table>`;

    let refElem=document.getElementById("ref");
    refElem.innerHTML=table;
}




getData();