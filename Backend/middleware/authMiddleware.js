import User from "../models/userModel.js";
import jwt from "jsonwebtoken"

//define the role
export const Role={
    Admin :"admin",
    User : "user"
}

//
export const isAuthenticated = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "Authorization header not found" });
        }

        let token;
        // Check if token has Bearer prefix
        if (authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        } else {
            token = authHeader; // For backward compatibility
        }

        if (!token) {
            return res.status(401).json({ message: "Token not found" });
        }

        // Verify token
        jwt.verify(token, process.env.JWT_SECRETE, async (err, decoded) => {
            if (err) {
                return res.status(403).json({ message: "Invalid token", error: err.message });
            }
            
            try {
                const userData = await User.findById(decoded.id);
                if (!userData) {
                    return res.status(404).json({ message: "No user found with that token" });
                }
                req.user = userData;  //use it in other places
                next();
            } catch (err) {
                res.status(500).json({ message: "Internal server error", error: err.message })
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Authentication error", error: error.message });
    }
}


//restrction based on the user/admin
export const restrictTo = (...roles) => {
    return (req, res, next) => {
      const userRole = req.user.role;
      if (!roles.includes(userRole)) {
        return res.status(403).json({
          message: "You don't have permission"
        });
      } else {
        next();
      }
    };
};

 