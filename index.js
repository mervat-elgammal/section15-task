// var arr=[10, 200, 50,5,40 ];
// var num = prompt("enter the num");
// var greaternum=arr.find((ele)=>ele>num)
// if(greaternum=="undefined")
//     arr.push(greaternum);
// else
//     console.log(greaternum);

// var objarr=[
//     {
//         name:"mervat",
//         age: 20
//     },
//     { 
//         name:"amira",
//         age:30

//     }
// ]

// var num =prompt("enter age")
// var index=objarr.findIndex(ele=>(num==ele.age))
// console.log(index)

// if(index!=-1)
// {
//  objarr.splice(index,1)
// }
// console.log(objarr)

var arrobj=[];
// to find num of users
function numberOfUsers(num)
{
    var num=prompt("enter num of users")
return num;
}
// adduser 
function adduser(name,id,balance)
{
user={name,id,balance};
arrobj.push(user);
}
//edituserbalancebyid
function edituserbalancebyid(id,balance)
{
    var index=arrobj.findIndex(el=>(el.id==id));
    arrobj[index].balance=balance;

}

//delete
function deleteUsweById(id)
{
var index=arrobj.findIndex(el=>(el.id==id));
arrobj.splice(index,1);
}

//prompt

var num=numberOfUsers();
for(var i=0;i<num;i++)
{
    var name=prompt("enter name");
    var id=prompt("enter id");
    var balance=prompt("enter balance");
     adduser(name,id,balance);
}
console.log(JSON.parse(JSON.stringify(arrobj)));

//to edit
var id=prompt ("enter id of user you want to edit his balance");
var b=prompt("enter new balance");
edituserbalancebyid(id, b);
console.log(JSON.parse(JSON.stringify(arrobj)));




//to delete
var id=prompt("enter the id of user to delete it");
deleteUsweById(id);
console.log(JSON.parse(JSON.stringify(arrobj)));

