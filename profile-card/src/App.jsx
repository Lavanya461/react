import React from "react";

const App = () => {

  const yourName = "Ravi";

  const yourAim = "Become a Full Stack Developer";

  const funFact = "I love solving coding challenges";

  return (
    <div className="card">

      <h1>Hi, iam {yourName}</h1>

      <h2>Aim : {yourAim}</h2>

      <p>
        This is my profile card built using React.
      </p>

      <p>
        Fun Fact: {funFact}
      </p>

    </div>
  );
};

export default App;