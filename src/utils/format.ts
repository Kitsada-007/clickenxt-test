export const MIN_AMOUNT = 1;
export const MAX_AMOUNT = 100000;

export function formatMoney(value: number | string | null | undefined): string {
  let num: number;

  if (value === null || value === undefined || value === "") {
    num = 0;
  } else {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      num = parsed;
    } else {
      num = 0;
    }
  }

  return new Intl.NumberFormat("th-TH").format(num);
}

/** 06/06/2022 10:19:53 */
export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  let result: string;

  if (Number.isNaN(date.getTime())) {
    result = "-";
  } else {
    const day = pad(date.getDate());
    const month = pad(date.getMonth() + 1);
    const year = date.getFullYear();
    const hour = pad(date.getHours());
    const minute = pad(date.getMinutes());
    const second = pad(date.getSeconds());
    result = `${day}/${month}/${year} ${hour}:${minute}:${second}`;
  }

  return result;
}

function pad(value: number): string {
  let result: string;

  if (value < 10) {
    result = "0" + String(value);
  } else {
    result = String(value);
  }

  return result;
}

/** เก็บเฉพาะตัวเลข และตัดค่าที่เกิน 100,000 ออก */
export function sanitizeAmountInput(
  raw: string | number | null | undefined,
): string {
  let result: string;

  if (raw === null || raw === undefined) {
    result = "";
  } else {
    const digits = String(raw)
      .replace(/\D/g, "")
      .replace(/^0+(?=\d)/, "");

    if (digits === "") {
      result = "";
    } else {
      const num = Number(digits);
      if (num > MAX_AMOUNT) {
        result = String(MAX_AMOUNT);
      } else {
        result = String(num);
      }
    }
  }

  return result;
}

export function validateAmount(
  amount: string | number | null | undefined,
): string {
  let result: string;

  if (amount === null || amount === undefined) {
    result = "กรุณากรอกจำนวนเงิน";
  } else if (typeof amount === "string" && amount.trim() === "") {
    result = "กรุณากรอกจำนวนเงิน";
  } else {
    const num = Number(amount);

    if (!Number.isFinite(num) || !Number.isInteger(num)) {
      result = "กรอกได้เฉพาะตัวเลขเท่านั้น";
    } else if (num < MIN_AMOUNT) {
      result = "จำนวนเงินต้องมากกว่า 0 บาท";
    } else if (num > MAX_AMOUNT) {
      result = `จำนวนเงินต้องไม่เกิน ${formatMoney(MAX_AMOUNT)} บาท`;
    } else {
      result = "";
    }
  }

  return result;
}