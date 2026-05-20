const now = new Date();
const tahun = now.getFullYear();
const bulan = now.getMonth() + 1;
const tanggal = now.getDate();

console.log(`${bulan}-${tanggal}-${tahun}`);
console.log(`${bulan}/${tanggal}/${tahun}`);
console.log(`${tanggal}-${bulan}-${tahun}`);
console.log(`${tanggal}/${bulan}/${tahun}`);

document.write(`${bulan}-${tanggal}-${tahun}`);
document.write(`${bulan}/${tanggal}/${tahun}`);
document.write(`${tanggal}-${bulan}-${tahun}`);
document.write(`${tanggal}/${bulan}/${tahun}`);