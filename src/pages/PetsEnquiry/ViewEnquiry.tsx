import ViewModel from "@/components/Model/ViewModel";

const ViewEnquiry = () => {
  return (
    <>
      <ViewModel
        title="View Pet Enquiry"
        description="Review the enquiry details"
        elements={[
          {
            label: "Enquiry ID",
            value: "1",
            disabled: true,
          },
          {
            label: "Enquirer Name",
            value: "Biraj Shrestha",
            disabled: true,
          },
          {
            label: "Email",
            value: "biraj@gmail.com",
            disabled: true,
          },
          {
            label: "Pet of Interest",
            value: "Dog",
            disabled: true,
          },
          {
            label: "Submitted At",
            value: "2023-04-25",
            disabled: true,
          },
          {
            label: "Message",
            value: "xkcbxv,HJvcjaBCkjsabvchvasbcasbvc,javckjsablc",
            type: "textarea",
            disabled: true,
          },
          {
            label: "Status",
            value: "approved",
            type: "select",
            options: [
              { label: "Approved", value: "approved" },
              { label: "Pending", value: "pending" },
              { label: "Rejected", value: "rejected" },
            ],
            disabled: false,
          },
        ]}
      />
    </>
  );
};

export default ViewEnquiry;
