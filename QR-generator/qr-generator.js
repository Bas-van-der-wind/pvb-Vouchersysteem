class QRgenerator {
    constructor(aantal) {
        this.aantal = aantal;
    }

    maakQRcode() {
        return crypto.randomUUID();
    }

    maakQRcodes() {
        const codes = [];
        for (let i = 0; i < this.aantal; i++) {
            codes.push(this.maakQRcode());
        }
        return codes;
    }

    maakQR(code) {
        const qr = qrcode(0, 'H');
        qr.addData(code);
        qr.make();
        return qr.createImgTag(4);
    }
}
const Aantal_QR_Codes = 4;
const generator = new QRgenerator(Aantal_QR_Codes);
const knop = document.getElementById("maakbtn");
const QRcodesContainer = document.getElementById("qrCode");

knop.addEventListener("click", () => {
    QRcodesContainer.innerHTML = "";

    for (const code of generator.maakQRcodes()) {
        QRcodesContainer.innerHTML += `<div>${generator.maakQR(code)}<p>${code}</p></div>`;
    }
});
