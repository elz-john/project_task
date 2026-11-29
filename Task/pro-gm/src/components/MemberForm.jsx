import {
  useState
} from "react";


function MemberForm({
  initialData,
  onSubmit
}) {

  const [formData, setFormData] =
    useState(

      initialData || {

        name: "",
        phone: "",
        email: "",
        age: "",
        gender: "",
        plan: "Monthly",
        joinDate: "",
        expiryDate: "",
        status: "Active"

      }

    );


  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };


  const handleSubmit = (e) => {

    e.preventDefault();

    onSubmit(formData);

  };


  return (

    <form
      onSubmit={handleSubmit}
    >

      <div className="mb-3">

        <label className="form-label">
          Full Name
        </label>

        <input
          type="text"
          name="name"
          className="form-control"
          value={formData.name}
          onChange={handleChange}
          required
        />

      </div>


      <div className="row">

        <div className="col-md-6 mb-3">

          <label className="form-label">
            Phone
          </label>

          <input
            type="text"
            name="phone"
            className="form-control"
            value={formData.phone}
            onChange={handleChange}
            required
          />

        </div>


        <div className="col-md-6 mb-3">

          <label className="form-label">
            Email
          </label>

          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
          />

        </div>

      </div>


      <div className="row">

        <div className="col-md-6 mb-3">

          <label className="form-label">
            Age
          </label>

          <input
            type="number"
            name="age"
            className="form-control"
            value={formData.age}
            onChange={handleChange}
          />

        </div>


        <div className="col-md-6 mb-3">

          <label className="form-label">
            Gender
          </label>

          <select
            name="gender"
            className="form-select"
            value={formData.gender}
            onChange={handleChange}
          >

            <option value="">
              Select Gender
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>

          </select>

        </div>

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


      <div className="row">

        <div className="col-md-6 mb-3">

          <label className="form-label">
            Join Date
          </label>

          <input
            type="date"
            name="joinDate"
            className="form-control"
            value={formData.joinDate}
            onChange={handleChange}
            required
          />

        </div>


        <div className="col-md-6 mb-3">

          <label className="form-label">
            Expiry Date
          </label>

          <input
            type="date"
            name="expiryDate"
            className="form-control"
            value={formData.expiryDate}
            onChange={handleChange}
            required
          />

        </div>

      </div>


      <button
        type="submit"
        className="btn btn-dark"
      >
        Save Member
      </button>

    </form>

  );

}

export default MemberForm;