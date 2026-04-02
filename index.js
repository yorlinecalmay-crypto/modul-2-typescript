"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let nama = "Budi";
let umur = 17;
let aktif = true;
console.log(nama, umur, aktif);
function login(username, password) {
    return username === "admin" && password === "admin";
}
console.log(login("admin", "admin"));
const user = {
    id: 1,
    nama: "Sinta",
    role: "admin"
};
console.log(user);
//# sourceMappingURL=index.js.map