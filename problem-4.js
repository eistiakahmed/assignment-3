/** Problem 04 - (Delete / Store) */
var fileName = "exp.mp4";
//write your code here

if (fileName[0] === "#") {
  console.log("Store");
} else if (fileName.includes(".pdf")) {
  console.log("Store");
} else if (fileName.includes(".docx")) {
  console.log("Store");
} else {
  console.log("Delete");
}
