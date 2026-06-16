import jwt from "jsonwebtoken"

export function middleware(req, res, next) {
  try {
    const token = req.headers.token;
    console.log(token);

    if (!token) {
      return res.status(401).send({ message: "Not authorized user" });
    }

    const decodedid = jwt.verify(token,process.env.JWT_SECRET);
    req.id = decodedid.id;
    console.log(req.id);
    
    next();
  } catch (exception) {
    console.log(exception);
    return res.status(401).send({ message: "Invalid token" });
  }
}

