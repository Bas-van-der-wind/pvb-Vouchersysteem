class QrGenerator {
    constructor(count) {
        this.count = count;
    }

    createCode() {
        return crypto.randomUUID();
    }

    createCodes() {
        const codes = [];
        for (let i = 0; i < this.count; i++) {
            codes.push(this.createCode());
        }
        return codes;
    }

    createQr(code) {
        const qr = qrcode(0, 'H');
        qr.addData(code);
        qr.make();
        return qr.createImgTag(4);
    }
}
const QR_CODE_COUNT = 4;
const generator = new QrGenerator(QR_CODE_COUNT);
const button = document.getElementById("createButton");
const qrCodesContainer = document.getElementById("qrCode");

button.addEventListener("click", () => {
    qrCodesContainer.innerHTML = "";

    for (const code of generator.createCodes()) {
        qrCodesContainer.innerHTML += `<div>${generator.createQr(code)}<p>${code}</p></div>`;
    }
});
