import {
  useState
} from "react";


function PaymentForm({
  members,
  initialData,
  onSubmit
}) {

  const [formData, setFormData] =
    useState(

      initialData || {

        memberId: "",
        memberName: "",
        plan: "Monthly",
        amount: "",
        date: "",
        status: "Paid",

        receiptNumber:
          "REC" +
          Date.now()
            .toString()
            .slice(-5)

      }

    );


  const handleChange =
    (e) => {

      const {
        name,
        value
      } = e.target;


      if (name === "memberId") {

        const selectedMember =
          members.find(
            (member) =>
              String(member.id) ===
              String(value)
          );


        setFormData({

          ...formData,

          memberId: value,

          memberName:
            selectedMember
              ? selectedMember.name
              : ""

        });

      } else {

        setFormData({

          ...formData,

          [name]: value

        });

      }

    };


  const handleSubmit =
    (e) => {

      e.preventDefault();

      onSubmit({

        ...formData,

        amount:
          Number(formData.amount)

      });

    };


  return (

    <form
      onSubmit={handleSubmit}
    >

      <div className="mb-3">

        <label className="form-label">
          Member
        </label>

        <select
          name="memberId"
          className="form-select"
          value={formData.memberId}
          onChange={handleChange}
          required
        >

          <option value="">
            Select Member
          </option>

          {members.map(
            (member) => (

              <option
                key={member.id}
                value={member.id}
              >
                {member.name}
              </option>

            )
          )}

        </select>

      </div>


      <div className="mb-3">

        <label className="form-label">
          Membership Plan
        </label>

        <select
          name="plan"
          className="form-select"
          value={formData.plan}
          onChange={handleChange}
        >

          <option value="Monthly">
            Monthly
          </option>

          <option value="Quarterly">
            Quarterly
          </option>

          <option value="Yearly">
            Yearly
          </option>

        </select>

      </div>


      <div className="mb-3">

        <label className="form-label">
          Amount
        </label>

        <input
          type="number"
          name="amount"
          className="form-control"
          value={formData.amount}
          onChange={handleChange}
          required
        />

      </div>


      <div className="mb-3">

        <label className="form-label">
          Payment Date
        </label>

        <input
          type="date"
          name="date"
          className="form-control"
          value={formData.date}
          onChange={handleChange}
          required
        />

      </div>


      <div className="mb-3">

        <label className="form-label">
          Status
        </label>

        <select
          name="status"
          className="form-select"
          value={formData.status}
          onChange={handleChange}
        >

          <option value="Paid">
            Paid
          </option>

          <option value="Pending">
            Pending
          </option>

        </select>

      </div>


      <button
        type="submit"
        className="btn btn-dark"
      >
        Save Payment
      </button>

    </form>

  );

}

export default PaymentForm;