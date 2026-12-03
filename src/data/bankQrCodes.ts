export interface BankQrItem {
  id: string;
  codeLabel: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  qrPayload: string;
}

export const BANK_QR_CODES: BankQrItem[] = [
  {
    id: 'qr-1',
    codeLabel: 'QRCODE 1',
    bankName: 'Ngân hàng 1',
    accountNumber: '0123 4567 8901',
    accountHolder: 'NGUYEN VAN A',
    qrPayload: 'BANK:NGAN_HANG_1|STK:012345678901|TEN:NGUYEN VAN A',
  },
  {
    id: 'qr-2',
    codeLabel: 'QRCODE 2',
    bankName: 'Ngân hàng 2',
    accountNumber: '0987 6543 2109',
    accountHolder: 'NGUYEN VAN A',
    qrPayload: 'BANK:NGAN_HANG_2|STK:098765432109|TEN:NGUYEN VAN A',
  },
  {
    id: 'qr-3',
    codeLabel: 'QRCODE 3',
    bankName: 'Ngân hàng 3',
    accountNumber: '1029 3847 5610',
    accountHolder: 'NGUYEN VAN A',
    qrPayload: 'BANK:NGAN_HANG_3|STK:102938475610|TEN:NGUYEN VAN A',
  },
];
