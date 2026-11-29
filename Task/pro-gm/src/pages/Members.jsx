import {
    useEffect,
    useState
} from "react";

import {
    Link
} from "react-router-dom";

import {
    getMembers,
    deleteMember,
    updateMember
} from "../services/api";

import MemberForm from "../components/MemberForm";

import {
    toast
} from "react-toastify";


function Members() {

    const [members, setMembers] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [planFilter, setPlanFilter] =
        useState("All");

    const [editingMember, setEditingMember] =
        useState(null);

    const [statusFilter, setStatusFilter] = useState("All");

    useEffect(() => {

        loadMembers();

    }, []);


    const loadMembers = async () => {

        const data =
            await getMembers();

        setMembers(data);

    };


    const handleDelete =
        async (id) => {

            const confirmDelete =
                window.confirm(
                    "Are you sure you want to delete this member?"
                );

            if (!confirmDelete) {
                return;
            }

            await deleteMember(id);

            loadMembers();

            toast.success(
                "Member deleted successfully!"
            );

        };


    const handleUpdate =
        async (member) => {

            await updateMember(
                member.id,
                member
            );

            setEditingMember(null);

            loadMembers();

            toast.success(
                "Member updated successfully!"
            );

        };


  const filteredMembers = members.filter((member) => {

  const matchesSearch =
    member.name
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesPlan =
    planFilter === "All" ||
    member.plan === planFilter;

  const matchesStatus =
    statusFilter === "All" ||
    member.status === statusFilter;

  return (
    matchesSearch &&
    matchesPlan &&
    matchesStatus
  );
});

    return (

        <div className="container py-5">


            {/* Heading */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Members
                </h2>

                <Link
                    to="/add-member"
                    className="btn btn-dark"
                >
                    + Add Member
                </Link>

            </div>


            {/* Search + Filter */}
<div className="row g-2 mb-4">

  {/* Search */}
  <div className="col-md-6">
    <input
      type="text"
      className="form-control"
      placeholder="Search member by name..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  {/* Plan Filter */}
  <div className="col-md-3">
    <select
      className="form-select"
      value={planFilter}
      onChange={(e) => setPlanFilter(e.target.value)}
    >
      <option value="All">All Plans</option>
      <option value="Monthly">Monthly</option>
      <option value="Quarterly">Quarterly</option>
      <option value="Yearly">Yearly</option>
    </select>
  </div>

  {/* Status Filter */}
  <div className="col-md-3">
    <select
      className="form-select"
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
    >
      <option value="All">All Status</option>
      <option value="Active">Active</option>
      <option value="Expired">Expired</option>
    </select>
  </div>

</div>

            {/* Edit Form */}

            {editingMember && (

                <div className="card shadow-sm p-4 mb-4">

                    <h4 className="mb-3">
                        Edit Member
                    </h4>

                    <MemberForm
                        initialData={
                            editingMember
                        }
                        onSubmit={
                            handleUpdate
                        }
                    />

                    <button
                        className="btn btn-secondary mt-2"
                        onClick={() =>
                            setEditingMember(null)
                        }
                    >
                        Cancel
                    </button>

                </div>

            )}


            {/* Members Table */}

            <div className="table-responsive">

                <table className="table table-bordered table-hover bg-white">

                    <thead className="table-dark">

                        <tr>

                            <th>
                                #
                            </th>

                            <th>
                                Name
                            </th>

                            <th>
                                Phone
                            </th>

                            <th>
                                Email
                            </th>

                            <th>
                                Plan
                            </th>

                            <th>
                                Join Date
                            </th>

                            <th>
                                Expiry Date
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

                        {filteredMembers.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="9"
                                    className="text-center"
                                >
                                    No members found
                                </td>

                            </tr>

                        ) : (

                            filteredMembers.map(
                                (member, index) => (

                                    <tr
                                        key={member.id}
                                    >

                                        <td>
                                            {index + 1}
                                        </td>

                                        <td>
                                            {member.name}
                                        </td>

                                        <td>
                                            {member.phone}
                                        </td>

                                        <td>
                                            {member.email}
                                        </td>

                                        <td>
                                            {member.plan}
                                        </td>

                                        <td>
                                            {member.joinDate}
                                        </td>

                                        <td>
                                            {member.expiryDate}
                                        </td>

                                        <td>

                                            <span className="badge bg-success">
                                                {member.status}
                                            </span>

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-sm btn-warning me-2"
                                                onClick={() =>
                                                    setEditingMember(
                                                        member
                                                    )
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() =>
                                                    handleDelete(
                                                        member.id
                                                    )
                                                }
                                            >
                                                Delete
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

export default Members;