import jwt from 'jsonwebtoken'

const secretKey = '$ecureSecretkeyOfAdmin'
export const verifyToken = (req, res, next) => {
  const authHeader = req.header.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No Token Provided" });
  }
  const token = authHeader.split(" ")[1];
  console.log("Token Get Successfully : ", token)

  if (!token) {
    return res.status(401).json({ message: "You have Passed an invalid token. Please check the Bearer token." })
  }

  try {
    jwt.verify(token, secretKey);
    console.log("Tken Verified Successfully...")
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized User ! ', error })
  }
}