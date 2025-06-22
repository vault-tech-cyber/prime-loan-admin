const parseDate = (dateString: string) => {
  const [day, month, year] = dateString.split("/");
  return new Date(`${year}-${month}-${day}`);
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