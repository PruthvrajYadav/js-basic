const userName = {
    firstname: "sagar",
    isLogged: true,
}
    ;

userName.firstname = "Pruthviraj"
userName.lastname = "Yadav"
userName.age = "23"
userName.height = "5'8"
userName.address = "sangli"

console.log(typeof (userName))
console.log(userName.firstname);
console.log(userName.age);
console.log(userName.height);
console.log(userName.address);
console.log(userName);


//date
let today = new Date()
console.log(today.getDate());
console.log(today.getMonth())
console.log(today.getFullYear().toLocaleString())
console.log(today.getDay().toLocaleString())


