const About = () => {
  return (
    <main className="mt-5 pt-5 animate-fade-in">
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center text-center mb-5">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-4">Building the trust layer for the new web.</h1>
              <p className="lead text-muted-custom">
                Guy's Wallet was founded by a computer science student and a prompt engineer who believe self-custody shouldn't require a computer science degree but he was still doing computer science degree getting validation from the society.
              </p>
            </div>
          </div>

          <div className="row g-4 mt-4">
            <div className="col-md-6">
              <div className="surface-card p-5 h-100">
                <h3 className="fw-bold mb-3">Our Mission</h3>
                <p className="text-muted-custom">
                  To transition the world to decentralized finance by providing intuitive, unbreakable tools that bridge the gap between institutional security and everyday usability.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="surface-card p-5 h-100">
                <h3 className="fw-bold mb-3">Open Source Ethos</h3>
                <p className="text-muted-custom">
                  Trust is earned, not given. Our entire cryptographic architecture is open-source, allowing global security researchers to audit our codebase continuously.
                </p>
                <a href="#" className="btn btn-fintech btn-fintech-outline mt-3">View GitHub Repo</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
