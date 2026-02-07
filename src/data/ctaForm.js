export const ctaFormData = {
  headline: "Let's Build the System Your Clinic Deserves",
  fields: [
    {
      name: "firstName",
      label: "First Name",
      type: "text",
      placeholder: "John",
      required: true,
      halfWidth: true,
    },
    {
      name: "lastName",
      label: "Last Name",
      type: "text",
      placeholder: "Doe",
      required: true,
      halfWidth: true,
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Your email",
      required: true,
      halfWidth: true,
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      placeholder: "+1 (xxx) xxx-xxx",
      required: false,
      halfWidth: true,
    },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      placeholder: "Type your message...",
      required: false,
      fullWidth: true,
    },
  ],
  submitButton: {
    text: "Start Growth",
  },
};
