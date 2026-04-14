import jwt from "jsonwebtoken";

export const auth = (...roles: string[]) => {
  return (req: any, res: any, next: any) => {
    let token = req.headers.authorization;

    // 👉 যদি header এ না থাকে → cookie থেকে নাও
    if (!token) {
      token = req.cookies?.accessToken;
    }

    if (!token) {
      throw new Error("No token provided");
    }

    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    try {
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);

      req.user = decoded;

      if (roles.length && !roles.includes(decoded.role)) {
        throw new Error("Access denied");
      }

      next();
    } catch (error) {
      throw new Error("Invalid token");
    }
  };
};
