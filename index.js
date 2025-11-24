// import chalk from "chalk";

// console.log(chalk.blue("Hello World"));

import { log } from "console";
import fs from "fs";

const data = fs.readFileSync("./hello.json", "utf-8");
const parsed = JSON.parse(data);

// 1. Buh hereglegchiig consoldono

// console.log(parsed);

// 2. Emailee params bologood oruulhad ter email taarch bga hereglegchiig ol bhgui bvl tiim hereglegch hun bhgui ee

// const findByMail = (email) => {
//   const user = parsed.find((u) => u.email === email);
//   if (user) {
//     return user;
//   } else {
//     return "tiim email tei hereglegch baihgui!!!";
//   }
// };

// console.log(findByMail("delger.erkhem@example.com"));

// 3. jobTitle aar filterdene

// const filterByJobTitle = (a) => {
//   return parsed.filter((b) => b.jobTitle === a);
// };

// console.log(filterByJobTitle("Software Engineer"));

// 4. department aar filterdene

// const filterByDepartment = (a) => {
//   return parsed.filter((b) => b.department === a);
// };

// console.log(filterByDepartment("Business"));

// 5. Emaileer hereglech ustgaad users.json update

// const findAndDelete = (email) => {
//   const user = parsed.filter((mail) => mail.email !== email);
//   fs.writeFileSync("./hello.json", JSON.stringify(user));
//   return user;
// };
// console.log(findAndDelete("solongo.kh@example.com"));

// 6.  Emaileer hereglech olood jobtitle, department 2iig oorchlono tegeed users.json update
// const findAndChange = ({ email, jobTitle, department }) => {

//   const user = parsed.find((user) => user.email === email);

//   if (!user) return "user not found";

//   const updated = parsed.map((user) => {

//     if (user.email === email) {
//       user.jobTitle = jobTitle;
//       user.department = department;
//       return user;
//     } else {
//       return user;
//     }
//   });

//   fs.writeFileSync("./hello.json", JSON.stringify(updated));

// };

// console.log(
//   findAndChange({
//     email: "amaraa.bold@example.com",
//     jobTitle: "UX/Ui Designer",
//     department: "Business",
//   })
// );
