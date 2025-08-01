export interface PolicyDetails {
  paymentMode: string;
  doc: string;
  fup: string;
  prEndDate: string;
  agcode: string;
  policyType: string;
  policyStatus: string;
  maturityDate: string;
  maturityAmount: number;
  premiumPaidTill: number;
  serviceBranch: string;
  neftRegistered: string;
  nachRegistered: string;
  nomineeName: string;
  nomineeRelation: string;
  policyNumber: string;
  age: number;
  dob: string;
  planTermPPT: string;
  sumAssured: number;
  premium: {
    basic: number;
    gst: number;
    total: number;
  };
  totalPremiumPaid: number;
  revivalLateFee: string;
  riskCover: {
    normal: number;
    accidental: number;
  };
}

export interface PolicyHolder {
  name: string;
  family: string;
  person: string;
  phone: string;
  email: string;
  dob: string;
  age: number;
  address: string;
}