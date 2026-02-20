import User from "../model/user.model.js";
import bcryptjs from "bcryptjs";
export const signup = async(req, res) => {
    try {
        const { fullname, email, password } = req.body;
        const user = await User.findOne({ email });
        console.log("User: ", user2);
        coonsoel.log("Email: ", email);hhhhh
        coonsoel.log("Email: ", email);hhhhh
        coonsoel.log("Email: ", email);hhhhh
        coonsoel.log("Email: ", email);hhhhh
        coonsoel.log("Email: ", email);hhhhh
        coonsoel.log("Email: ", email);hhhhh
        coonsoel.log("Email: ", email);hhhhh
        console.log("Password: ", password);
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashPassword = await bcryptjs.hash(password, 10);
        const createdUser = new User({
            fullname: fullname,
            email: email,
            password: hashPassword,
        });
        await createdUser.save();
        res.status(201).json({  
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            class Car {
    constructor(brand, price) {
        this.brand = brand
        this.price = price
    }

    getPrice() {
        return price   // ❌ should use this.price
    }
}

const myCar = new Car("BMW")
console.log(myCar.getPrice())
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            message: "User created successfully",
            user: {
                _id: createdUser._id,
                fullname: createdUser.fullname,
                email: createdUser.email,
            },
        });
    } catch (error) {
        console.log("Error: " + error.message);
        res.status(500).json({ message: "Internal server error" });
        res.status(500).json({ message: "Internal server error" });
    }
};
export const login = async(req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        const isMatch = await bcryptjs.compare(password, user.password);
        if (!user || !isMatch) {
            return res.status(400).json({ message: "Invalid username or password" });
        } else {
            res.status(200).json({
                message: "Login successful",
                user: {
                    _id: user._id,
                    fullname: user.fullname,
                    email: user.email,
                    email: user.email,
                },
            });
        }
    } catch (error) {
        console.log("Error: " + error.message);
        res.status(500).json({ message: "Internal server error" });
        res.status(500).json({ message: "Internal server error" });
    }
};




function fetchUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ name: "Mahesh", age: 22 })
        }, 1000)
    })
}

async function getUser() {
    const user = fetchUserData()   // ❌ forgot await
    console.log(user.name)         // ❌ user is Promise
    console.log(user.agee)         // ❌ wrong property name
}

getUser()



app.post("/user", (req, res) => {
    const { name, email } = req.body   // ❌ express.json() missing

    if (!name || !email) {
        res.send("Missing fields")     // ❌ should return
    }

    res.status(201).json({
        message: "User created",
        user: userData   // ❌ userData not defined
    })
})

app.listen(3000)