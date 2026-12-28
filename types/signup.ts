export type SignupData = {
  email: string;
  name: string;
  /** YYYY-MM-DD */
  dateOfBirth: string;
  /** 10 digits, without the +91 prefix */
  phone: string;
  pronouns: string;
  bio: string;
  state: string;
  city: string;
};

export const emptySignupData: SignupData = {
  email: '',
  name: '',
  dateOfBirth: '',
  phone: '',
  pronouns: '',
  bio: '',
  state: '',
  city: '',
};
