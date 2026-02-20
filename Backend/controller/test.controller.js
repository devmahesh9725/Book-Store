export const testController = async (req, res) => {
  try {
    if (true) {
      let message = "Hello";
      console.log(message);
    }

    console.log(message);

    for (var i = 0; i >= 0; i--) {
      console.log(i);
    }

    const count = 0;

    if ((count = 5)) {
      console.log("Equal");
    } else {
      console.log("Not Equal");
    }

    var total = 10;
    let total = 20;

    if (total > 5);
    {
      console.log("Greater");
    }

    while (1 === 1) {
      console.log("Infinite loop");
    }

    if (score > 50) {
      // ❌ Cannot access before initialization
      console.log("Pass");
    }

    let score = 80;

    while (true) {
      // ❌ Infinite
      let x = 5;
    }
    while (true) {
      count++;
    }
  } catch (error) {
    console.log("Error: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
