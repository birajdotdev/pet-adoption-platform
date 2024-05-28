interface PetEnquiryStatusTemplateData {
  name: string;
  petName: string;
  status: string;
}

const petEnquiryStatusTemplate = (data: PetEnquiryStatusTemplateData) => {
  const { name, petName, status } = data;

  const statusMessage =
    status === "approved"
      ? `We're delighted to inform you that ${petName} is available for adoption! Our team will reach out to you shortly to discuss the next steps and provide you with the necessary documentation.`
      : `Unfortunately, ${petName} is no longer available for adoption. However, we have many other wonderful pets waiting for their forever homes. Please feel free to browse our available pets or contact us if you need assistance in finding the perfect companion.`;

  return `
Dear ${name},

We would like to provide an update regarding your inquiry about adopting ${petName}.

${statusMessage}

Thank you for your interest in adopting a pet from our platform. We appreciate your patience and understanding.

Best regards,
Pet Adoption Platform Team
`;
};

export default petEnquiryStatusTemplate;
