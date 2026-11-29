import {
  useEffect,
  useState
} from "react";

import {
  getMembers,
  getPayments
} from "../services/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";


function Dashboard() {

  const [members, setMembers] =
    useState([]);

  const [payments, setPayments] =
    useState([]);


  useEffect(() => {

    loadData();

  }, []);


  const loadData = async () => {

    const memberData =
      await getMembers();

    const paymentData =
      await getPayments();

    setMembers(memberData);

    setPayments(paymentData);

  };


  const today = new Date();

  const currentMonth =
    today.getMonth();

  const currentYear =
    today.getFullYear();


  const currentMonthPayments =
    payments.filter(
      (payment) => {

        const paymentDate =
          new Date(payment.date);

        return (

          paymentDate.getMonth() ===
            currentMonth &&

          paymentDate.getFullYear() ===
            currentYear &&

          payment.status === "Paid"

        );

      }
    );


  const currentRevenue =
    currentMonthPayments.reduce(
      (total, payment) =>
        total + Number(payment.amount),
      0
    );


  const activeMembers =
    members.filter(
      (member) =>
        member.status === "Active"
    ).length;


  const getRevenueData = () => {

    const data = [];

    for (let i = 3; i >= 0; i--) {

      const date = new Date();

      date.setMonth(
        date.getMonth() - i
      );

      const month =
        date.getMonth();

      const year =
        date.getFullYear();


      const revenue =
        payments
          .filter((payment) => {

            const paymentDate =
              new Date(payment.date);

            return (

              paymentDate.getMonth() ===
                month &&

              paymentDate.getFullYear() ===
                year &&

              payment.status === "Paid"

            );

          })
          .reduce(
            (total, payment) =>
              total + Number(payment.amount),
            0
          );


      data.push({

        month:
          date.toLocaleString(
            "default",
            {
              month: "short"
            }
          ),

        revenue

      });

    }

    return data;

  };


  const recentMembers =
    [...members]
      .sort(
        (a, b) =>
          new Date(b.joinDate) -
          new Date(a.joinDate)
      )
      .slice(0, 5);


  return (

    <div className="container py-5">

      <h2 className="mb-4">
        Dashboard
      </h2>


      {/* Cards */}

      <div className="row g-4">

        <div className="col-md-6">

          <div className="card shadow-sm p-4">

            <h6>
              This Month's Revenue
            </h6>

            <h2>
              ₹
              {currentRevenue.toLocaleString()}
            </h2>

          </div>

        </div>


        <div className="col-md-6">

          <div className="card shadow-sm p-4">

            <h6>
              Active Members
            </h6>

            <h2>
              {activeMembers}
            </h2>

          </div>

        </div>

      </div>


      {/* Chart + Recent Members */}

      <div className="row mt-4">

        <div className="col-md-8">

          <div className="card shadow-sm p-4">

            <h5>
              Revenue - Last 4 Months
            </h5>

            <div
              style={{
                width: "100%",
                height: 300
              }}
            >

              <ResponsiveContainer>

                <LineChart
                  data={getRevenueData()}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="month"
                  />

                  <YAxis />

                  <Tooltip
                    formatter={(value) =>
                      `₹${value}`
                    }
                  />

                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#0d6efd"
                    strokeWidth={3}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>


        <div className="col-md-4">

          <div className="card shadow-sm p-4">

            <h5>
              Last 5 Joiners
            </h5>

            {recentMembers.map(
              (member) => (

                <div
                  key={member.id}
                  className="border-bottom py-2"
                >
                  {member.name}
                </div>

              )
            )}

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;