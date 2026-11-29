function Home() {

  return (

    <div>

      <section className="home-section">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-md-6">

              <h1 className="display-4 fw-bold">
                Welcome to FitZone Gym
              </h1>

              <p className="lead mt-3">
                Build your strength. Improve your fitness.
                Become a better version of yourself.
              </p>

              <p>
                FitZone Gym provides a comfortable and
                friendly environment for people who want
                to stay healthy and achieve their fitness
                goals.
              </p>

            </div>

            <div className="col-md-6">

              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80"
                className="img-fluid rounded"
                alt="Gym"
              />

            </div>

          </div>

        </div>

      </section>


      <section className="container my-5">

        <div className="row align-items-center">

          <div className="col-md-5">

            <img
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80"
              className="img-fluid rounded"
              alt="Workout"
            />

          </div>

          <div className="col-md-7">

            <h2>
              About Our Gym
            </h2>

            <p>
              Our gym provides modern equipment and
              a friendly atmosphere where members can
              work towards their fitness goals.
            </p>

            <p>
              This system helps gym staff manage
              member information and payment records
              easily.
            </p>

          </div>

        </div>

      </section>

    </div>

  );

}

export default Home;