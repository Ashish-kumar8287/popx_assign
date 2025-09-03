export const registerFormData = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    placeholder: "Marry Doe",
    required: true,
  },
  {
    label: "Phone Number",
    name: "phoneNumber",
    type: "tel", // number ki jagah tel use karna best hai
    placeholder: "9876543210",
    required: true,
    pattern: "[0-9]{10}", // exactly 10 digits
  },
  {
    label: "Email Address",
    name: "emailAddress",
    type: "email",
    placeholder: "example@mail.com",
    required: true,
  },
  {
    label: "Password",
    name: "password",
    type: "password",
    placeholder: "********",
    required: true,
  },
  {
    label: "Company Name",
    name: "companyName",
    type: "text",
    placeholder: "XYZ Pvt Ltd",
    required: false,
  },
];
