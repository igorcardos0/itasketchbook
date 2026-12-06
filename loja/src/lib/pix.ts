/* Pix "copia e cola" (BR Code estático). Só precisa da chave Pix do Lázaro. */
const f = (id: string, value: string) => id + String(value.length).padStart(2, "0") + value;

function crc16(s: string) {
  let crc = 0xffff;
  for (let i = 0; i < s.length; i++) {
    crc ^= s.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

const ascii = (s: string) => s.normalize("NFD").replace(/[^\x20-\x7E]/g, "").toUpperCase();

export function pixPayload({ key, name, city, amount, txid }: { key: string; name: string; city: string; amount: number; txid: string }) {
  const body =
    f("00", "01") +
    f("26", f("00", "br.gov.bcb.pix") + f("01", key)) +
    f("52", "0000") +
    f("53", "986") +
    f("54", amount.toFixed(2)) +
    f("58", "BR") +
    f("59", ascii(name).slice(0, 25)) +
    f("60", ascii(city).slice(0, 15)) +
    f("62", f("05", txid.replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***")) +
    "6304";
  return body + crc16(body);
}
