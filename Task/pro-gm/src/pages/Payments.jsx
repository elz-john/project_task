import {
  useEffect,
  useState
} from "react";

import {
  getPayments,
  getMembers,
  addPayment,
  updatePayment,
  deletePayment
} from "../services/api";

import PaymentForm from "../components/PaymentForm";

import jsPDF from "jspdf";

import {
  toast
} from "react-toastify";


function Payments() {

  const [payments, setPayments] =
    useState([]);

  const [members, setMembers] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [editingPayment, setEditingPayment] =
    useState(null);


  useEffect(() => {

    loadData();

  }, []);


  const loadData = async () => {

    const paymentData =
      await getPayments();

    const memberData =
      await getMembers();

    setPayments(paymentData);

    setMembers(memberData);

  };


  // ADD PAYMENT

  const handleAddPayment =
    async (payment) => {

      await addPayment(payment);

      setShowForm(false);

      loadData();

      toast.success(
        "Payment added successfully!"
      );

    };


  // UPDATE PAYMENT

  const handleUpdatePayment =
    async (payment) => {

      await updatePayment(
        payment.id,
        payment
      );

      setEditingPayment(null);

      loadData();

      toast.success(
        "Payment updated successfully!"
      );

    };


  // DELETE PAYMENT

  const handleDelete =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this payment?"
        );

      if (!confirmDelete) {
        return;
      }

      await deletePayment(id);

      loadData();

      toast.success(
        "Payment deleted successfully!"
      );

    };


  // DOWNLOAD RECEIPT

  const downloadReceipt =
    (payment) => {

      const pdf =
        new jsPDF();


      pdf.setFontSize(20);

      pdf.text(
        "FITZONE GYM",
        75,
        25
      );


      pdf.setFontSize(16);

      pdf.text(
        "Payment Receipt",
        70,
        40
      );


      pdf.setFontSize(12);

      pdf.text(
        `Receipt Number: ${payment.receiptNumber}`,
        20,
        60
      );

      pdf.text(
        `Member Name: ${payment.memberName}`,
        20,
        75
      );

      pdf.text(
        `Membership Plan: ${payment.plan}`,
        20,
        90
      );

      pdf.text(
        `Payment Date: ${payment.date}`,
        20,
        105
      );

      pdf.text(
        `Amount Paid: Rs. ${payment.amount}`,
        20,
        120
      );

      pdf.text(
        `Payment Status: ${payment.status}`,
        20,
        135
      );


      pdf.text(
        "Thank you for choosing FitZone Gym!",
        20,
        160
      );


      pdf.save(
        `${payment.receiptNumber}.pdf`
      );

    };


  const filteredPayments =
    payments.filter(
      (payment) =>
        payment.memberName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );


  return (

    <div className="container py-5">


      {/* Heading */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          Payments
        </h2>


        <button
          className="btn btn-dark"
          onClick={() =>
            setShowForm(!showForm)
          }
        >

          {showForm
            ? "Cancel"
            : "+ New Payment"}

        </button>

      </div>


      {/* New Payment Form */}

      {showForm && (

        <div className="card shadow-sm p-4 mb-4">

          <h4 className="mb-3">
            New Payment
          </h4>

          <PaymentForm
            members={members}
            onSubmit={
              handleAddPayment
            }
          />

        </div>

      )}


      {/* Edit Payment */}

      {editingPayment && (

        <div className="card shadow-sm p-4 mb-4">

          <h4 className="mb-3">
            Edit Payment
          </h4>

          <PaymentForm
            members={members}
            initialData={
              editingPayment
            }
            onSubmit={
              handleUpdatePayment
            }
          />

          <button
            className="btn btn-secondary mt-2"
            onClick={() =>
              setEditingPayment(null)
            }
          >
            Cancel
          </button>

        </div>

      )}


      {/* Search */}

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search payment by member name..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />


      {/* Payment Table */}

      <div className="table-responsive">

        <table className="table table-bordered table-hover bg-white">

          <thead className="table-dark">

            <tr>

              <th>
                #
              </th>

              <th>
                Receipt No.
              </th>

              <th>
                Member
              </th>

              <th>
                Plan
              </th>

              <th>
                Amount
              </th>

              <th>
                Date
              </th>

              <th>
                Status
              </th>

              <th>
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {filteredPayments.length === 0 ? (

              <tr>

                <td
                  colSpan="8"
                  className="text-center"
                >
                  No payments found
                </td>

              </tr>

            ) : (

              filteredPayments.map(
                (payment, index) => (

                  <tr
                    key={payment.id}
                  >

                    <td>
                      {index + 1}
                    </td>

                    <td>
                      {payment.receiptNumber}
                    </td>

                    <td>
                      {payment.memberName}
                    </td>

                    <td>
                      {payment.plan}
                    </td>

                    <td>
                      ₹{payment.amount}
                    </td>

                    <td>
                      {payment.date}
                    </td>

                    <td>

                      <span
                        className={
                          payment.status ===
                          "Paid"

                            ? "badge bg-success"

                            : "badge bg-warning text-dark"
                        }
                      >
                        {payment.status}
                      </span>

                    </td>

                    <td>

                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() =>
                          setEditingPayment(
                            payment
                          )
                        }
                      >
                        Edit
                      </button>


                      <button
                        className="btn btn-sm btn-danger me-2"
                        onClick={() =>
                          handleDelete(
                            payment.id
                          )
                        }
                      >
                        Delete
                      </button>


                      <button
                        className="btn btn-sm btn-success"
                        onClick={() =>
                          downloadReceipt(
                            payment
                          )
                        }
                      >
                        Receipt
                      </button>

                    </td>

                  </tr>

                )

              )

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Payments;