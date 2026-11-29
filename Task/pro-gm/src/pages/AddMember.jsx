import {
  useNavigate
} from "react-router-dom";

import {
  toast
} from "react-toastify";

import MemberForm from "../components/MemberForm";

import {
  addMember
} from "../services/api";


function AddMember() {

  const navigate =
    useNavigate();


  const handleSubmit =
    async (member) => {

      await addMember(member);

      toast.success(
        "Member added successfully!"
      );

      setTimeout(() => {

        navigate("/members");

      }, 1000);

    };


  return (

    <div className="container py-5">

      <h2 className="mb-4">
        Add New Member
      </h2>


      <div className="card shadow-sm p-4">

        <MemberForm
          onSubmit={handleSubmit}
        />

      </div>

    </div>

  );

}

export default AddMember;