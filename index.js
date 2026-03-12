
let table=  document.querySelector('#dataphone tbody');
let nameInput=document.querySelector('#nameInput');
let priceInput=document.querySelector('#priceInput');
let qtyInput=document.querySelector('#qtyInput');



let phones =[
    {name:'iphone12', price:500, qty:4},
    {name:'iphone13', price:500, qty:4},
    {name:'iphone14', price:500, qty:4},
];

showphone = () =>{
      table.innerHTML =``;
    phones.forEach((el , index) =>{
        table.innerHTML +=`
      
        <tr>
            <td> ${index+1} </td>
            <td> ${el.name} </td>
            <td> ${el.price} </td>
            <td> ${el.qty} </td>
            <td>
             <button class="btn btn-warning">Edit</button>
            <button class="btn btn-danger">deleted</button>
           </td>
        </tr>
          `;
    });
    

}
addnewphone =() =>{
let newphone={
    name: nameInput.value,
    price: +priceInput.value,
    qty: +qtyInput.value, 
};
phones.push(newphone);
showphone();
 nameInput.value= '';
 priceInput.value= '';
   qtyInput.value= '';
//    exampleModalLabel.close();
};