interface VisitBookStatusTemplate {
  name: string;
  status: string;
  visitTime: string;
  visitDate: string;
}

const visitBookStatusTemplate = (data: VisitBookStatusTemplate) => {
  const { name, status, visitTime, visitDate } = data;

  const statusMessage =
    status === "approved"
      ? `Your request to visit on ${visitDate} at ${visitTime} has been approved.`
      : `Unfortunately, your request to visit on ${visitDate} at ${visitTime} has been rejected.`;

  return `
Dear ${name},

${statusMessage}

Thank you for your understanding.

Best regards,
Visit Management Team
  `;
};

export default visitBookStatusTemplate;
