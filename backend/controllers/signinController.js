import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { basic_detailsModel } from "../config/db.js";
 

export const signin = async (req, res) => {
    const { gmail, password } = req.body;
    const user = await basic_detailsModel.findOne({ gmail });
    if (!user) {
      return res.status(401).send({
        message: "User not found"
      });
    }
    const match = await bcrypt.compare(
      password,
      user.hashedPassword
    );
    if (!match) {
      return res.status(401).send({
        message: "Invalid password"
      });
    }
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.status(200).send({
      message: "User login successful",
      token,
      role: user.role
    });

};