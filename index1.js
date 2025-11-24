import fs from "fs";

// 1. index1.json файлыг үүсгэж хоосон массивыг бичнэ
fs.writeFileSync("./index1.json", JSON.stringify([]));

// 2. Файлыг уншина
const data = fs.readFileSync("./index1.json", "utf8");

// 3. JSON текстийг массив руу хөрвүүлнэ
const parsed = JSON.parse(data);

// 4. Файлын мөрийн тоог хэвлэнэ
console.log("Number of lines in file:", data.split("\n").length);

// // 5. Файлыг backup болгож хуулна
// const destinationPath = "./backup_index1.json";
// fs.copyFile("./index1.json", destinationPath, (err) => {
//   if (err) {
//     console.log("Couldn't copy file:", err);
//   } else {
//     console.log("Copied file successfully to", destinationPath);
//   }
// });

// console.log(parsed);
