const parseDate = (dateString: string) => {
  const date = dateString.split("T");
  return new Date(date[0]);
};

const loanStatusHandler = (loan: any) => ({
  complete: () =>
    loan.status === "accepted" && loan.loan_payment_status === "complete",

  overdue: () => {
    const repaymentDate = parseDate(loan.repayment_date).setHours(0, 0, 0, 0);
    const today = new Date().setHours(0, 0, 0, 0);
    return (
      repaymentDate < today &&
      loan.status === "accepted" &&
      loan.loan_payment_status !== "complete" &&
      Number(loan.outstanding) > 0
    );
  },

  due: () => {
    const repaymentDate = parseDate(loan.repayment_date).setHours(0, 0, 0, 0);
    const today = new Date().setHours(0, 0, 0, 0);
    return (
      repaymentDate === today &&
      loan.status === "accepted" &&
      loan.loan_payment_status !== "complete"
    );
  },

  active: () => {
    const repaymentDate = parseDate(loan.repayment_date).setHours(0, 0, 0, 0);
    const today = new Date().setHours(0, 0, 0, 0);
    return (
      repaymentDate > today &&
      loan.status === "accepted" &&
      loan.loan_payment_status !== "complete"
    );
  },

  accepted: () => {
    const repaymentDate = parseDate(loan.repayment_date).setHours(0, 0, 0, 0);
    const today = new Date().setHours(0, 0, 0, 0);
    return (
      loan.status === "accepted" &&
      loan.loan_payment_status === "not-started" &&
      repaymentDate >= today
    );
  },

  rejected: () => loan.status === "rejected",
  pending: () => loan.status === "pending",
});

export default loanStatusHandler;