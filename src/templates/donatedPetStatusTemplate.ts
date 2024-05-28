interface DonatedPetEmailData {
  petName: string;
  donorName: string;
  donationDate: string;
  status: string;
}

const donatedPetStatusTemplate = (data: DonatedPetEmailData) => {
  const { petName, donorName, donationDate, status } = data;
  const formattedDonationDate = formatDate(donationDate);

  const statusMessage =
    status === "approved"
      ? `We are delighted to inform you that the donation of ${petName} on ${formattedDonationDate} has been approved.`
      : `Unfortunately, the donation of ${petName} on ${formattedDonationDate} has been rejected.`;

  return `
Dear ${donorName},

${statusMessage}

${
  status === "approved"
    ? `
${petName} is a wonderful companion, and we are confident that we will provide a loving home for this furry friend. Please find attached the necessary documentation regarding the donation.

Thank you for your continuous efforts in caring for and rehoming pets in need. If you have any further questions or require additional assistance, please do not hesitate to contact us.
`
    : ""
}

Best regards,
Pet Adoption Platform Team
  `;
};

// Helper function to format date string
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    month: "long",
    day: "numeric",
    year: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}

export default donatedPetStatusTemplate;
