const WelcomeCard = () => {

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 18) greeting = "Good Afternoon";

  return (

    <div className="rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 p-8 mb-8">

      <h1 className="text-4xl font-bold">

        {greeting} 👋

      </h1>

      <p className="mt-3 text-lg">

        Stay consistent. Every workout counts!

      </p>

    </div>

  );
};

export default WelcomeCard;