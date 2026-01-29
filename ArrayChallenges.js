//!1. declare an array 'teaflavors' that contains string 'green tea','black tea' and 'oolong tea'
//access first element of array and store it in a variable named 'ftea'
let teaflavors = ['green tea', 'black tea', 'oolong tea']
const ftea = teaflavors[0]


//! 3. declare an array 'teatype' containing 'herbal tea','white tea', and 'masala chai',
//change second element of 'jasmine tea'
let teatype = ['herbal tea', 'white tea', 'masala chai']

teatype[2] = 'jasmine tea'
console.log(teatype);


//!4 declare an array named 'citiesVisited' containing 'mumbai'& 'sydney'
//add 'berlin' to the array using 'push' method.
let citiesVisited = ['mumbai', 'sydney']
citiesVisited.push('berlin')
console.log(citiesVisited);


//!5 you have an array named 'teaOrdered' with 'chai' ,'ice tea','matcha','earl grey' remove the last element of array using pop and store it is variable 'lastOrder'
let teaOrdered = ['chai', 'ice tea', 'matcha', 'earl greay']
let lastOrder = teaOrdered.pop()
console.log(lastOrder);

//!6 you have an array named 'popularTeas' containing 'green tea' 'oolean tea' and 'chai' create a soft copy of this array named 'softCopytea'
let popularTeas = ['gtea', 'ooleantea', 'chai']
let softCopytea = popularTeas
popularTeas.pop()
console.log(softCopytea);
console.log(popularTeas);


//!6 you have an array named 'popularTeas' containing 'green tea' 'oolean tea' and 'chai' create a hard copy of this array named 'softCopytea'
let popularTeas1 = ['gtea', 'ooleantea', 'chai']
// let hardCopy = [...popularTeas1]
let hardCopy = popularTeas1.slice()

popularTeas1.pop()
console.log(hardCopy);

//! you have two array 'cities' containing 'paris' 'rome' and  citie2 containing  'tokyo' 'bangkok'
let cities = ['paris', 'rome']
let citie2 = ['tokyo', 'bankok']
let c2 = cities.concat(citie2)
console.log(c2.length);



//!
let c = ['goa', 'pune', 'nashik']
let c3 = c.includes('goa') // incluedes working on true or false
console.log(c3);
