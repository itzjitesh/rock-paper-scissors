// const a = 2 + 2;

// switch (a) {
//     case 3:
//         console.log("Smaller");
//         break;
//     case 4:
//         console.log("Match");
//         break;
//     case 5:
//         console.log("Bigger");
//         break;
//     default:
//         console.log("Find the number");
// }

// let a = "1";
// let b = 0;

// switch (+a) {
//   case b + 1:
//     console.log("this runs, because +a is 1, exactly equals b+1");
//     break;

//   default:
//     console.log("this doesn't run");
// }


// switch (browser) {
//   case 'Edge':
//     alert( "You've got the Edge!" );
//     break;

//   case 'Chrome':
//   case 'Firefox':
//   case 'Safari':
//   case 'Opera':
//     alert( 'Okay we support these browsers too' );
//     break;

//   default:
//     alert( 'We hope that this page looks ok!' );
// }

// // Converted to if else 
// if (browser === "Edge") {
//         alert( "You've got the Edge!" );
// }else if (browser === "Chrome" || browser === "Firefox" || browser === "Safari" || browser === "Opera") {
//         alert( 'Okay we support these browsers too' );
// } else{
//         alert( 'We hope that this page looks ok!' );
// }

// // Q2: convert if-else to switch 

// let a = +prompt('a?', '');

// if (a == 0) {
//   alert( 0 );
// }
// if (a == 1) {
//   alert( 1 );
// }

// if (a == 2 || a == 3) {
//   alert( '2,3' );
// }

// // switch solution:

// switch (a) {
//     case 0:
//         alert(0);
//         break;
//     case 1:
//         alert( 1 );
//         break;
//     case 2:
//     case 3:
//         alert( "2,3" );
//         break;
//     default:
//         alert("No match");
// }