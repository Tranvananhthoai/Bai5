let soTienVay;
const laiSuat = 0.05;
do {
    soTienVay = parseFloat(prompt("Nhập số tiền vay (USD) từ 100 đến 1000:"));
}while (isNaN(soTienVay)|| soTienVay <=100 || soTienVay >=1000);
let soDu = soTienVay;
let nam= 1;
while (nam <=10) {
    soDu = soDu * (1 + laiSuat);
    console.log("Năm " + nam + ": Số dư = " + soDu.toFixed(2) + " USD");
    if (soDu >= 2 * soTienVay) {
        console.log("Số dư vượt gấp đôi số tiền vay. Dừng tính lãi.");
        break;
    }
    nam++; 
}
