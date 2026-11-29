const API_URL = "https://task-onam-x9es.onrender.com";


export const getMembers = async () => {

  const response =
    await fetch(`${API_URL}/members`);

  return response.json();

};


export const addMember = async (member) => {

  const response =
    await fetch(`${API_URL}/members`, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(member)

    });

  return response.json();

};


export const updateMember =
  async (id, member) => {

    const response =
      await fetch(
        `${API_URL}/members/${id}`,
        {

          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(member)

        }
      );

    return response.json();

  };


export const deleteMember =
  async (id) => {

    await fetch(
      `${API_URL}/members/${id}`,
      {
        method: "DELETE"
      }
    );

  };


export const getPayments =
  async () => {

    const response =
      await fetch(`${API_URL}/payments`);

    return response.json();

  };


export const addPayment =
  async (payment) => {

    const response =
      await fetch(
        `${API_URL}/payments`,
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(payment)

        }
      );

    return response.json();

  };


export const updatePayment =
  async (id, payment) => {

    const response =
      await fetch(
        `${API_URL}/payments/${id}`,
        {

          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(payment)

        }
      );

    return response.json();

  };


export const deletePayment =
  async (id) => {

    await fetch(
      `${API_URL}/payments/${id}`,
      {
        method: "DELETE"
      }
    );

  };